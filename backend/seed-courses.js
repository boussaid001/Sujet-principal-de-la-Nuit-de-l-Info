const { MongoClient } = require('mongodb');
require('dotenv').config();

const courses = [
    {
        title: "Complete React Developer Course",
        instructor: "Dr. Sarah Johnson",
        description: "Master React from basics to advanced concepts. Build real-world projects including e-commerce sites, social media apps, and more. Learn hooks, context, Redux, and modern React patterns.",
        level: "intermediate",
        duration: "40 hours",
        students: 15420,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
        category: "Web Development",
        price: 900,
        isActive: true
    },
    {
        title: "Node.js & Express - Backend Mastery",
        instructor: "Prof. Michael Chen",
        description: "Build scalable backend applications with Node.js and Express. Learn RESTful APIs, authentication, database integration, and deployment strategies.",
        level: "intermediate",
        duration: "35 hours",
        students: 12850,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800",
        category: "Backend Development",
        price: 800,
        isActive: true
    },
    {
        title: "Full Stack Web Development Bootcamp",
        instructor: "Emma Rodriguez",
        description: "Become a full-stack developer! Learn HTML, CSS, JavaScript, React, Node.js, MongoDB, and deployment. Build 10+ projects from scratch.",
        level: "beginner",
        duration: "60 hours",
        students: 28340,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        category: "Full Stack",
        price: 1300,
        isActive: true
    },
    {
        title: "Python for Data Science & Machine Learning",
        instructor: "Dr. James Wilson",
        description: "Master Python for data analysis and machine learning. Learn pandas, NumPy, scikit-learn, TensorFlow, and build predictive models.",
        level: "intermediate",
        duration: "45 hours",
        students: 19230,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
        category: "Data Science",
        price: 1000,
        isActive: true
    },
    {
        title: "UI/UX Design Fundamentals",
        instructor: "Sophie Anderson",
        description: "Learn user interface and user experience design principles. Master Figma, create wireframes, prototypes, and design systems for modern applications.",
        level: "beginner",
        duration: "25 hours",
        students: 14560,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
        category: "Design",
        price: 700,
        isActive: true
    },
    {
        title: "Mobile App Development with React Native",
        instructor: "David Kim",
        description: "Build cross-platform mobile apps for iOS and Android using React Native. Learn navigation, state management, and native features integration.",
        level: "intermediate",
        duration: "38 hours",
        students: 11240,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
        category: "Mobile Development",
        price: 950,
        isActive: true
    },
    {
        title: "Docker & Kubernetes for DevOps",
        instructor: "Alex Turner",
        description: "Master containerization and orchestration. Learn Docker, Kubernetes, CI/CD pipelines, and deploy scalable applications to the cloud.",
        level: "advanced",
        duration: "30 hours",
        students: 8920,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800",
        category: "DevOps",
        price: 1100,
        isActive: true
    },
    {
        title: "JavaScript: From Zero to Hero",
        instructor: "Lisa Martinez",
        description: "Complete JavaScript course for beginners. Learn ES6+, async programming, DOM manipulation, and modern JavaScript development practices.",
        level: "beginner",
        duration: "32 hours",
        students: 22150,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800",
        category: "Programming",
        price: 600,
        isActive: true
    },
    {
        title: "Advanced TypeScript & Design Patterns",
        instructor: "Prof. Robert Brown",
        description: "Deep dive into TypeScript advanced features and software design patterns. Build type-safe, maintainable enterprise applications.",
        level: "advanced",
        duration: "28 hours",
        students: 7650,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800",
        category: "Programming",
        price: 900,
        isActive: true
    },
    {
        title: "Flutter & Dart - Complete Guide",
        instructor: "Nina Patel",
        description: "Build beautiful native apps for mobile, web, and desktop from a single codebase. Master Flutter widgets, state management, and animations.",
        level: "intermediate",
        duration: "42 hours",
        students: 13480,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800",
        category: "Mobile Development",
        price: 1000,
        isActive: true
    },
    {
        title: "AWS Cloud Practitioner Essentials",
        instructor: "Marcus Johnson",
        description: "Learn Amazon Web Services from scratch. Understand EC2, S3, Lambda, RDS, and prepare for AWS certification exams.",
        level: "beginner",
        duration: "20 hours",
        students: 16730,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
        category: "Cloud Computing",
        price: 750,
        isActive: true
    },
    {
        title: "GraphQL API Development",
        instructor: "Rachel Green",
        description: "Master GraphQL for building modern APIs. Learn queries, mutations, subscriptions, and integrate with React and Node.js applications.",
        level: "intermediate",
        duration: "26 hours",
        students: 9340,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
        category: "Backend Development",
        price: 850,
        isActive: true
    }
];

async function seedCourses() {
    const client = new MongoClient(process.env.MONGODB_URI);

    try {
        await client.connect();
        console.log('✅ Connected to MongoDB');

        const db = client.db();
        const collection = db.collection('courses');

        // Clear existing courses
        await collection.deleteMany({});
        console.log('🗑️  Cleared existing courses');

        // Insert new courses
        const result = await collection.insertMany(courses);
        console.log(`✅ Successfully inserted ${result.insertedCount} courses`);

        // Display inserted courses
        console.log('\n📚 Courses added:');
        courses.forEach((course, index) => {
            console.log(`${index + 1}. ${course.title} - ${course.instructor} (${course.level})`);
        });

    } catch (error) {
        console.error('❌ Error seeding courses:', error);
    } finally {
        await client.close();
        console.log('\n✅ Connection closed');
    }
}

seedCourses();
