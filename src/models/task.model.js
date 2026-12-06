const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true,
    },
}, { timestamps: true, versionKey: false });

taskSchema.index({ title: 1, userId: 1 }, { unique: true });

const Task = mongoose.model('tasks', taskSchema);

module.exports = Task;