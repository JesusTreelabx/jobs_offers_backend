//
import { getVacancyApplicationsService, updateVacancyApplicationStatusService } from '../services/vacancyApplicationsService.js';


// (GET) Controller to handle getting vacancy applications
export const getVacancyApplicationsController = async (req, res) => {

    // Extract Ids from request
    const employerId = req.employerId;
    const vacancyId = req.params.vacancyId;

    // Validate required parameters
    if (!employerId) {
        return res.status(401).json({ message: 'Unauthorized: Employer ID is missing.' });
    }
    if (!vacancyId) {
        return res.status(400).json({ message: 'Bad Request: Vacancy ID is missing.' });
    }

    // Call service to get vacancy applications
    try {
        const applications = await getVacancyApplicationsService(employerId, vacancyId);
        return res.status(200).json(applications);
        
    } catch (error) {
        console.error('Error fetching getVacancyApplicationsController:', error);

        return res.status(500).json({ message: 'Internal Server Error.',
        error: error.message
        });
    }
};



// (PUT) Controller to handle updating vacancy application status
export const updateApplicationStatusServiceController = async (req, res) => {

    const employerId = req.employerId;
    const applicationId = req.params.applicationId;
    const updatedFields = req.body;


    if (!employerId) {
        return res.status(401).json({ message: 'Bad Request: Employer ID is missing.' });
    }
    if (!applicationId) {
        return res.status(400).json({ message: 'Bad Request: Application ID is missing.' });
    }
    if (!updatedFields || !updatedFields.status) {
        return res.status(400).json({ message: 'Bad Request: Updated fields are missing or invalid.' });
    }

    try {
        const updatedApplication = await updateVacancyApplicationStatusService(employerId, applicationId, updatedFields);
        return res.status(200).json(updatedApplication);
    } catch (error) {
        console.error('Error updating vacancy application status:', error);

        if (error.message === 'Application not found or unauthorized to update.') {
            return res.status(404).json({ message: error.message });
        }
        return res.status(500).json({ 
            message: 'Internal Server Error.',
            error: error.message
        });
    }
}