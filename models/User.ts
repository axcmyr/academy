import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    uid: { type: String, required: true, unique: true }, // Firebase UID
    email: { type: String, required: true, unique: true },
    fullName: { type: String },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    enrolledCourses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    createdAt: { type: Date, default: Date.now },
});

const User = models.User || model('User', UserSchema);
export default User;
