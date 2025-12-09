import { Router } from 'express';

import { publishVacancy, deleteVacancyController } from '../controllers/vacancyPublishController.js';
import { validateVacancy, vacancyValidationRules } from '../validators/vacancyValidation.js';
import { listTemplatesController, createTemplateController, deleteTemplateController } from '../controllers/vacancyTemplateController.js';
import { getVacancyApplicationsController, updateApplicationStatusServiceController } from '../controllers/vacancyApplicationsController.js';
import { shareVacancyController } from '../controllers/vacancyShareController.js'; 

const employerRouter = Router();


// Middleware to extract employer ID from headers
const authMiddleware = (req, res, next) => {
    req.employerId = req.header('x-employer-id');

    if (!req.employerId) {
        return res.status(401).json({ error: 'Unauthorized: Employer ID missing' });
    }

    next();
};



// Existing Routes

// Routes for vacancy/publish
employerRouter.post('/vacancy/publish',
    authMiddleware,
    vacancyValidationRules,
    validateVacancy, 
    publishVacancy,
);

employerRouter.delete('/vacancy/publish/:id',
    authMiddleware,
    deleteVacancyController,
);



// Routes for vacancy/templates
employerRouter.get('/vacancy/templates',
    authMiddleware,
    listTemplatesController,
);

employerRouter.post('/vacancy/templates',
    authMiddleware,
    createTemplateController,
);

employerRouter.delete('/vacancy/templates/:id',
    authMiddleware,
    deleteTemplateController,
);



// Routes for vacancy/applications
employerRouter.get('/vacancy/applications/:vacancyId',
    authMiddleware,
    getVacancyApplicationsController,
);

employerRouter.put('/vacancy/applications/:applicationId',
    authMiddleware,
    updateApplicationStatusServiceController,
);



// Routes for vacancy/share
employerRouter.post('/vacancy/share',
    authMiddleware,
    shareVacancyController,
);

export default employerRouter;