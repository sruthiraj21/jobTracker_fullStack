import "dotenv/config";

import connectDB from "./config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {

    try {

        await connectDB();

        app.listen(PORT, () => {

            console.log(
                `JobTrackr API running on http://localhost:${PORT}`
            );

            console.log(`Environment: ${process.env.NODE_ENV}`);

        });

    } catch (error) {

        console.error("Server startup failed:", error.message);

        process.exit(1);

    }

};

startServer();