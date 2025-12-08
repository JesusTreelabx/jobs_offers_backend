// Este archivo es el que se conecta a DynamoDB

import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";

// Configuration of DynamoDB Client
const client = new DynamoDBClient({ region: "us-east-1" });
const ddbDocClient = DynamoDBDocumentClient.from(client);

// DynamoDB Table Name
const TABLE_NAME = "jobsOffersTable";



// GET Vacancy Applications (Postulaciones) by Employer ID and Vacancy ID
export const getVacancyApplicationsService = async (employerId, vacancyId) => {

    // scan parameters to filter by employerId, vacancyId and isTemplate flag set to false
    const params = {
        TableName: TABLE_NAME,
        FilterExpression: "employerId = :eId AND vacancyId = :vId AND isTemplate = :isTmpl",
        ExpressionAttributeValues: {
            ":eId": employerId,
            ":vId": vacancyId,
            ":isTmpl": false
        },
    };

    // Execute the scan operation
    try {
        const result = await ddbDocClient.send(new ScanCommand(params));
        return result.Items || [];
    } catch (error) {
        console.error("Error fetching vacancy applications:", error);
        throw error;
    }
};



// PUT Vacancy Application Status Update
export const updateVacancyApplicationStatusService = async (employerId, applicationId, updateFields) => {

    // update parameters to change the status of the application
    const params = {
        TableName: TABLE_NAME,
        Key: {
            ID: applicationId,
        },
        UpdateExpression: 'SET #st = :status',
        ExpressionAttributeNames: {
            '#st': 'status',
        },
        ExpressionAttributeValues: {
            ':status': updateFields.status,
            ':employerId': employerId
        },
        ConditionExpression: 'employerId = :employerId',
        ReturnValues: 'ALL_NEW',
    };

    try {
        const result = await ddbDocClient.send(new UpdateCommand(params));
        return result.Attributes;
    } catch (error) {
        console.error("Error updating vacancy application status:", error);

        if (error.name === 'ConditionalCheckFailedException') {
            throw new Error("Application not found or unauthorized to update.");
        }
        throw error;
    }
};