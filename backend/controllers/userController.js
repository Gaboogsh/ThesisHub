
const Task = require('../models/task');
const User = require('../models/User');
const bcrypt = require('bcryptjs');



const getUsers = async (req, res) => {
    try {
        const users = await User.find({role:"member"}).select('-password');
            const userWithTaskCounts = await Promise.all(users.map(async (users) => {
            const pendingTasks = await Task.countDocuments({ assignedTo: users._id, status: 'pending' });
            const inProgressTasks = await Task.countDocuments({ assignedTo: users._id, status: 'in progress' });
            const completedTasks = await Task.countDocuments({ assignedTo: users._id, status: 'completed' });
            
            return {
                ...users._doc,
                pendingTasks,
                inProgressTasks,
                completedTasks
            };
        }));

        res.status(200).json(userWithTaskCounts);
    }catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);  
    }catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


const deleteUser = async (req, res) => {
    try {

    }catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getUsers,
    getUserById,
    deleteUser
};