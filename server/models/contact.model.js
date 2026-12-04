import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema ({
    firstName: {
        type: String,
        trim: true,
        required: 'First name is required'
    },

    lastName: {
        type: String,
        trim: true,
        required: 'Last name is required'
    },

    email: {
        type: String,
        trim: true,
        match: [/.+@.+\..+/, 'Please fill a valid email address'],
        required: 'Email is required'
    },

    company: {
        type: String,
        trim: true
    },

    message: {
        type: String,
        trim: true
    },

    created: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Contact', ContactSchema);