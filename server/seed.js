const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./models/Course');

dotenv.config();

const courses = [
    {
        title: "Python Programming Masterclass",
        description: "Master Python from basics to advanced concepts with real-world projects. Learn data structures, algorithms, and web development with Django.",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=1000",
        price: 4999,
        category: "Programming",
        features: ["50+ Hours Content", "Real-world Projects", "Certificate of Completion", "24/7 Support"],
        rating: 4.8,
        numReviews: 124
    },
    {
        title: "Machine Learning A-Z",
        description: "Learn to build intelligent systems with hands-on real Machine Learning projects. Covers regression, classification, clustering, and deep learning.",
        image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1000",
        price: 5999,
        category: "Data Science",
        features: ["Hands-on Coding", "Python & R", " expert Instructors", "Lifetime Access"],
        rating: 4.9,
        numReviews: 89
    },
    {
        title: "Full Stack Web Development",
        description: "Build complete web applications with HTML, CSS, JavaScript, React and Node.js. Become a MERN stack developer.",
        image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&q=80&w=1000",
        price: 6999,
        category: "Web Development",
        features: ["Frontend & Backend", "Deployment Guide", "Portfolio Building", "Interview Prep"],
        rating: 4.7,
        numReviews: 210
    }
];

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(async () => {
    console.log('MongoDB connected');
    await Course.deleteMany({});
    await Course.insertMany(courses);
    console.log('Data Imported');
    process.exit();
}).catch(err => {
    console.error(err);
    process.exit(1);
});
