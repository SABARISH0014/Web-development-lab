import mongoose from 'mongoose';

const studentschema = new mongoose.Schema({
    rollno: String,
    name: String,
    phoneno: String,
    skills: [String]
});

export default mongoose.model('student', studentschema);