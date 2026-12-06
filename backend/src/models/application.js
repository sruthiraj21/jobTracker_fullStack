import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, "Note text is required"],
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        role: {
            type: String,
            required: [true, "Job role is required"],
            trim: true
        },

        status: {
            type: String,
            enum: ["Applied", "Interview", "Offer", "Rejected"],
            default: "Applied"
        },

        location: {
            type: String,
            trim: true
        },

        appliedDate: {
            type: Date,
            default: Date.now
        },

        salary: {
            type: Number,
            min: [0, "Salary cannot be negative"]
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Application owner is required"]
        },

        notes: [noteSchema]
    },
    {
        timestamps: true
    }
);

applicationSchema.index({ owner: 1, status: 1 });

const Application = mongoose.model(
    "Application",
    applicationSchema
);

export default Application;