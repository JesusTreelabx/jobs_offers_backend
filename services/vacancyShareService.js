// 

// Generates a shareable link for a vacancy and returns a success message.
export const shareVacancyService = (employerId, vacancyId) => {

    const shareLin = `https://share.app/${vacancyId}`;

    return {
        message: `Vacancy ${vacancyId} from employer ${employerId} shared successfully.`,
        success: true,
        shareLink: shareLin
    };
};