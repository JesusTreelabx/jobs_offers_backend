//

import { shareVacancyService } from '../services/vacancyShareService.js';

export const shareVacancyController = async (req, res) => {

    const employerId = req.employerId;
    const { vacancyId } = req.body;

    if (!employerId) {
        return res.status(401).json({ message: 'Unauthorized: Employer is missing.' })
    }
    if (!vacancyId) {
        return res.status(400).json({ message: 'Bad Request: Vacancy ID is missing.' })
    }


    try {
        const result = await shareVacancyService(employerId, vacancyId);
        return res.status(200).json(result);

    } catch (error) {
        console.error('Error sharing vacancy:', error);

        return res.status(500).json({ 
            message: 'Internal Server Error.',
            error: error.message
        });
    }
}