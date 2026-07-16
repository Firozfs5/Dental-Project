import { getCollection } from '../firebase/firestore';

export const getReviews = async () => {
    // Implement getting reviews
    return await getCollection('reviews');
};

export const submitReview = async (reviewData) => {
    // Implement review submission logic here
    // Mock submission to database
};
