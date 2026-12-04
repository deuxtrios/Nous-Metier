import Contact from '../models/contact.model.js';
import errorHandler from '../helpers/dbErrorHandler.js';

const create = async (req, res) => {
    const contact = new Contact(req.body);
    try {
        await contact.save();
        return res.status(200).json ({
            message: "Message received",
        });
    }
    catch (err) {
        return res.status(400).json ({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

export default { create };