import Job from "../models/job.model.js";
import User from "../models/user.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";
import formidable from "formidable";
import fs from "fs";
import path from "path";

const create = (req, res) => {
    let form = formidable({ keepExtensions: true });
    form.parse(req, async (err, fields, files) => {
        if (err) {
            return res.status(400).json({
                error: "Image could not be uploaded",
            });
        }
        Object.keys(fields).forEach((key) => (fields[key] = fields[key][0]));
        Object.keys(files).forEach((key) => (files[key] = files[key][0]));
        let job = new Job(fields);
        job.postedBy = req.auth._id;
        if (files.image) {
            job.image.data = fs.readFileSync(files.image.filepath);
            job.image.contentType = files.image.mimetype;
        }
        try {
            let result = await job.save();
            result.image = undefined;
            return res.status(200).json(result);
        }
        catch (err) {
            return res.status(400).json({
                error: errorHandler.getErrorMessage(err),
            });
        }
    });
};

const list = async (req, res) => {
    try {
        let jobs = await Job.find().select("-image").sort({ created: -1 });
        res.json(jobs);
    }
    catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const jobByID = async (req, res, next, id) => {
    try {
        let job = await Job.findById(id);
        if (!job) 
            return res.status(400).json({
                error: "Job not found",
            });
        req.job = job;
        next();
    }
    catch (err) {
        return res.status(400).json({
            error: "Could not retrieve job",
        });
    }
};

const read = (req, res) => {
    req.job.image = undefined;
    return res.json(req.job);
};

const photo = (req, res, next) => {
    if (req.job.image && req.job.image.data) {
        res.set("Content-Type", req.job.image.contentType);
        return res.send(req.job.image.data);
    }
    next();
};

const defaultPhoto = (req, res) => {
    return res.sendFile(path.join(process.cwd(), "client/public/nous-metier-icon.svg"));
};

const update = (req, res) => {
    let form = formidable({ keepExtensions: true });
    form.parse(req, async (err, fields, files) => {
        if (err) {
            return res.status(400).json({
                error: "Image could not be uploaded",
            });
        }
        Object.keys(fields).forEach((key) => (fields[key] = fields[key][0]));
        Object.keys(files).forEach((key) => (files[key] = files[key][0]));
        let job = req.job;
        job = extend(job, fields);
        job.updated = Date.now();
        if (files.image) {
            job.image.data = fs.readFileSync(files.image.filepath);
            job.image.contentType = files.image.mimetype;
        }
        try {
            let result = await job.save();
            result.image = undefined;
            res.json(result);
        }
        catch (err) {
            return res.status(400).json({
                error: errorHandler.getErrorMessage(err),
            });
        }
    });
};

const remove = async (req, res) => {
    try {
        let job = req.job;
        let deletedJob = await job.deleteOne();
        res.json(deletedJob);
    } 
    catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const isPoster = (req, res, next) => {
    const poster = req.job && req.auth && req.job.postedBy && req.job.postedBy.toString() === req.auth._id.toString();
    if (!poster) {
        return res.status(403).json({
            error: "User is not authorized"
        });
    }
    next();
};

const isEmployer = async (req, res, next) => {
    try {
        const user = await User.findById(req.auth._id).select("accountType");
        if (!user || user.accountType !== "Employer") {
            return res.status(403).json({
                error: "Only employer accounts can post jobs"
            });
        }
        next();
    } catch (err) {
        return res.status(400).json({
            error: "Could not check the user account"
        });
    }
};

export default { create, list, jobByID, read, photo, defaultPhoto, update, remove, isPoster, isEmployer };
