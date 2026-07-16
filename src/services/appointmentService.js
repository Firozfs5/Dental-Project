import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp, getDocs, query, where, onSnapshot, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';

export const getAppointments = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, 'appointments'));
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching appointments:", error);
        throw error;
    }
};

export const checkSlotAvailability = async (date, time) => {
    try {
        const q = query(
            collection(db, 'appointments'),
            where('appointmentDate', '==', date),
            where('appointmentTime', '==', time)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.empty; // Returns true if the slot is available
    } catch (error) {
        console.error("Error checking slot availability:", error);
        throw new Error('Could not verify slot availability. Please check your connection.');
    }
};

export const bookAppointment = async (appointmentData) => {
    try {
        const isAvailable = await checkSlotAvailability(appointmentData.appointmentDate, appointmentData.appointmentTime);
        
        if (!isAvailable) {
            const error = new Error('This time slot is already booked. Please choose another available time.');
            error.type = 'SLOT_UNAVAILABLE';
            throw error;
        }

        const docRef = await addDoc(collection(db, 'appointments'), {
            ...appointmentData,
            status: "Pending",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error booking appointment:", error);
        throw error;
    }
};

// --- Admin Services ---

export const subscribeToAppointments = (callback) => {
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (querySnapshot) => {
        const appointments = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(appointments);
    }, (error) => {
        console.error("Error listening to appointments:", error);
    });
};

export const updateAppointmentStatus = async (id, status) => {
    try {
        const docRef = doc(db, 'appointments', id);
        await updateDoc(docRef, {
            status,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error updating appointment status:", error);
        throw error;
    }
};

export const deleteAppointmentRecord = async (id) => {
    try {
        const docRef = doc(db, 'appointments', id);
        await deleteDoc(docRef);
    } catch (error) {
        console.error("Error deleting appointment:", error);
        throw error;
    }
};
