import mongoose, { Schema, model, models } from 'mongoose';

const CourseSchema = new Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, default: 0 },
    category: { type: String, enum: ['degree', 'diploma', 'short-course'], required: true },
    image: { type: String },
    isPublished: { type: Boolean, default: true },
});

const Course = models.Course || model('Course', CourseSchema);
export default Course;
