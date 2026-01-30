import api from '../api/axios';

export const getActiveWorkshops = async () => {
    try {
        const response = await api.get('/workshops/active');
        return response.data;
    } catch (error) {
        console.error("Fetch error:", error.response?.data || error.message);
        throw error;
    }
};

export const createWorkshop = async (workshopData) => {
    const payload = {
        title: workshopData.title,
        instructorName: workshopData.instructorName,
        // Convert '02.02.2026' to '2026-02-02' for the backend
        date: new Date(workshopData.date).toISOString().split('T')[0],
        description: "Automated workshop session" // Adding a default description
    };
    const response = await api.post('/workshops', payload);
    return response.data;
};