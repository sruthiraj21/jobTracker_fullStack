import Application from "../models/application.js";

export const getAdminStats = async (req, res, next) => {

    try {

        const totalApplications = await Application.countDocuments();

        const totalUsers = await User.countDocuments();

        const stats = await Application.aggregate([

            {
                $group: {
                    _id: "$status",
                    count: {
                        $sum: 1
                    }
                }
            }

        ]);

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalApplications,
                applicationsByStatus: stats
            }
        });

    } catch (error) {
        next(error);
    }
};