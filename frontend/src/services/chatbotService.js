import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api/chat';

export const sendMessage = async (message, userId) => {
    const res = await axios.post(`${BASE_URL}/message`, {
        message: message,
        user_id: userId,
        context: {
            medications: [
                "Metformin 500mg - twice daily after meals",
                "Amlodipine 5mg - once daily at night",
                "Atorvastatin 10mg - once daily at bedtime"
            ]
        }
    });
    return res.data.reply;
};