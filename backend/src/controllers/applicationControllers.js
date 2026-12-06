import Application from "../models/application.js";
import ApiError from "../Error/ApiError.js";

export const getApplications = async (req, res, next) => {

    try {

        const {
            status,
            search,
            page = 1,
            limit = 10
        } = req.query;

        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const pageLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

        // Only logged-in user's applications
        const filter = {
            owner: req.user.id
        };

        if (status) {
            filter.status = status;
        }

        if (search) {
            filter.company = {
                $regex: search,
                $options: "i"
            };
        }

        const total = await Application.countDocuments(filter);

        const applications = await Application.find(filter)
            .populate("owner", "name email")
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * pageLimit)
            .limit(pageLimit);

        res.status(200).json({
            success: true,
            total,
            page: currentPage,
            limit: pageLimit,
            totalPages: Math.ceil(total / pageLimit),
            data: applications
        });

    } catch (error) {
        next(error);
    }
};

export const getApplicationById = async (req, res, next) => {

    try {

        const application = await Application.findOne({
            _id: req.params.id,
            owner: req.user.id
        }).populate("owner", "name email");

        if (!application) {
            throw new ApiError(404, "Application not found");
        }

        res.status(200).json({
            success: true,
            data: application
        });

    } catch (error) {
        next(error);
    }
};

export const createApplication = async (req, res, next) => {

    try {

        const application = await Application.create({
            ...req.body,
            owner: req.user.id
        });

        const populatedApplication = await Application.findById(application._id)
            .populate("owner", "name email");

        res.status(201).json({
            success: true,
            data: populatedApplication
        });

    } catch (error) {
        next(error);
    }
};

export const updateApplication = async (req, res, next) => {

    try {

        const allowedFields = [
            "company",
            "role",
            "status",
            "location",
            "appliedDate",
            "salary"
        ];

        const updates = {};

        Object.keys(req.body).forEach((key) => {

            if (allowedFields.includes(key)) {
                updates[key] = req.body[key];
            }

        });

        if (Object.keys(updates).length === 0) {
            throw new ApiError(400, "No valid fields provided");
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        ).populate("owner", "name email");

        if (!application) {
            throw new ApiError(404, "Application not found");
        }

        res.status(200).json({
            success: true,
            data: application
        });

    } catch (error) {
        next(error);
    }
};


// DELETE APPLICATION
export const deleteApplication = async (req, res, next) => {

    try {

        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!application) {
            throw new ApiError(404, "Application not found");
        }

        res.status(204).send();

    } catch (error) {
        next(error);
    }
};

export const addNote = async (req, res, next) => {

    try {

        const { text } = req.body;

        if (typeof text !== "string" || !text.trim()) {
            throw new ApiError(400, "Note text is required");
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.id
            },
            {
                $push: {
                    notes: {
                        text: text.trim()
                    }
                }
            },
            {
                new: true,
                runValidators: true
            }
        ).populate("owner", "name email");

        if (!application) {
            throw new ApiError(404, "Application not found");
        }

        res.status(201).json({
            success: true,
            data: application
        });

    } catch (error) {
        next(error);
    }
};

export const getApplicationStats = async (req, res, next) => {

    try {

        const stats = await Application.aggregate([

            {
                $match: {
                    owner: new mongoose.Types.ObjectId(req.user.id)
                }
            },

            {
                $group: {
                    _id: "$status",

                    count: {
                        $sum: 1
                    },

                    averageOfferSalary: {
                        $avg: {
                            $cond: [
                                { $eq: ["$status", "Offer"] },
                                "$salary",
                                null
                            ]
                        }
                    }
                }
            },

            {
                $sort: {
                    count: -1
                }
            }

        ]);

        res.status(200).json({
            success: true,
            data: stats
        });

    } catch (error) {
        next(error);
    }
};