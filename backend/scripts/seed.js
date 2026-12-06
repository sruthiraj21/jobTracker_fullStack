import "dotenv/config";

import mongoose from "mongoose";

import connectDB from "../src/config/db.js";

import User from "../src/models/user.js";
import Application from "../src/models/application.js";


const seedDatabase = async () => {

    try {

        await connectDB();

        console.log("Clearing old data...");

        await Application.deleteMany({});
        await User.deleteMany({});

        const users = await User.insertMany([
            {
                name: "Sruthi",
                email: "sruthi@example.com"
            },
            {
                name: "Rahul",
                email: "rahul@example.com"
            }
        ]);

        console.log("2 users created");

        const companies = [
            "Google",
            "Microsoft",
            "Amazon",
            "Pinterest",
            "Meta",
            "Netflix",
            "Adobe",
            "Infosys"
        ];

        const roles = [
            "Software Engineer",
            "Frontend Developer",
            "Backend Developer",
            "AI Intern",
            "Data Analyst"
        ];

        const statuses = [
            "Applied",
            "Interview",
            "Offer",
            "Rejected"
        ];

        const applications = [];

        for (let i = 0; i < 1000; i++) {

            const randomUser = users[
                Math.floor(Math.random() * users.length)
            ];

            const randomCompany = companies[
                Math.floor(Math.random() * companies.length)
            ];

            const randomRole = roles[
                Math.floor(Math.random() * roles.length)
            ];

            const randomStatus = statuses[
                Math.floor(Math.random() * statuses.length)
            ];

            applications.push({

                company: randomCompany,

                role: randomRole,

                status: randomStatus,

                location: "India",

                appliedDate: new Date(),

                salary: randomStatus === "Offer"
                    ? Math.floor(Math.random() * 1500000) + 300000
                    : undefined,

                owner: randomUser._id,

                notes: []

            });

        }

        await Application.insertMany(applications);

        console.log("1000 applications created");

        const owner = users[0]._id;

        const filter = {
            owner,
            status: "Interview"
        };

        await Application.collection
            .dropIndex("owner_1_status_1")
            .catch(() => { });

        const beforeIndex = await Application.find(filter)
            .explain("executionStats");

        console.log("\nBEFORE INDEX:");

        console.log(
            "Stage:",
            beforeIndex.queryPlanner.winningPlan
        );

        console.log(
            "Documents examined:",
            beforeIndex.executionStats.totalDocsExamined
        );

        await Application.collection.createIndex({
            owner: 1,
            status: 1
        });

        const afterIndex = await Application.find(filter)
            .explain("executionStats");

        console.log("\nAFTER INDEX:");

        console.log(
            "Stage:",
            afterIndex.queryPlanner.winningPlan
        );

        console.log(
            "Documents examined:",
            afterIndex.executionStats.totalDocsExamined
        );

        console.log("\nDatabase seeding completed!");

    } catch (error) {

        console.error("Seed error:", error);

    } finally {

        await mongoose.connection.close();

    }

};

seedDatabase();