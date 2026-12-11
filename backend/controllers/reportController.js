const task = require('../models/Task');
const User = require('../models/User');
const excelJS = require('exceljs');

const exportTasksReport = async (req, res) => {
    try {
        const tasks = await task.find().populate('assignedTo', 'name email');

        const workbook = new excelJS.Workbook();
        const worksheet = workbook.addWorksheet('Tasks Report');
        worksheet.columns = [
            { header: 'Task ID', key: '_id', width: 30 },
            { header: 'Title', key: 'title', width: 30 },
            { header: 'Description', key: 'description', width: 50 },
            { header: 'Priority', key: 'description', width: 15 },
            { header: 'Status', key: 'status', width: 20 },
            { header: 'Due Date', key: 'dueDate', width: 20 },
            { header: 'Assigned To', key: 'assignedTo', width: 20 }
        ];

        tasks.forEach(task => {
            const assignedTo = task.assignedTo
            .map(user => `${user.name} (${user.email})`)
            .join(", ");
            worksheet.addRow({
                _id: task._id,
                title: task.title,
                description: task.description,
                priority: task.priority,
                status: task.status,
                dueDate: task.dueDate ? task.dueDate.toISOString().split('T')[0] : '',
                assignedTo: assignedTo
            });
            
        });

        res,setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=tasks_report.xlsx');

        return workbook.xlsx.write(res).then(() => {
                res.end();
        });
    } catch (error) {
        res.status(500).json({ message: 'Error exporting tasks report', error: error.message });
    }
};

const exportUsersReport = async (req, res) => {
    try {
        const users = await User.find({}, 'name email _id').lean();
        const userTasks = await Task.find().populate('assignedTo', 'name email _id');

        const userTaskMap = {};
        users.forEach((user) => {
            userTaskMap[user._id] = {
                name: user.name,
                email: user.email,
                tasksCount: 0,
                pendingTasksCount: 0,
                inProgressTasksCount: 0,
                completedTasksCount: 0
            };
        });

        userTasks.forEach(task => {
            if (task.assignedTo) {
                task.assignedTo.forEach(assignedUser => {
                    if (userTaskMap[assignedUser._id]) {
                        userTaskMap[assignedUser._id].tasksCount += 1;
                        if (task.status === 'pending') {
                            userTaskMap[assignedUser._id].pendingTasksCount += 1;
                        } else if (task.status === 'in-progress') {
                            userTaskMap[assignedUser._id].inProgressTasksCount += 1;
                        } else if (task.status === 'completed') {
                            userTaskMap[assignedUser._id].completedTasksCount += 1;
                        }
                    }
                });
            }
        });

        const workbook = new excelJS.Workbook();
        const worksheet = workbook.addWorksheet('Users Task Report');

        worksheet.columns = [
            { header: 'User Name', key: 'name', width: 30 },
            { header: 'Email', key: 'email', width: 30 },
            { header: 'Total Assigned Tasks', key: 'tasksCount', width: 20 },
            { header: 'Pending Tasks', key: 'pendingTasksCount', width: 20 },
            { header: 'In Progress Tasks', key: 'inProgressTasksCount', width: 20 },
            { header: 'Completed Tasks', key: 'completedTasksCount', width: 20 }
        ];

        Object.values(userTaskMap).forEach(user => {
            worksheet.addRow(user);
        });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=users_report.xlsx');

        return workbook.xlsx.write(res).then(() => {
            res.end();
        });

    } catch (error) {
        res.status(500).json({ message: 'Error exporting tasks report', error: error.message });
    }
};


module.exports = {
    exportTasksReport,
    exportUsersReport
};
