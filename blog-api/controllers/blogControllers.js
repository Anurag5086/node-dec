const blogData = [
  {
    "id": 1,
    "title": "Getting Started with Node.js",
    "content": "Node.js is a JavaScript runtime built on Chrome's V8 engine. It allows developers to execute JavaScript outside the browser and build scalable backend applications.",
    "author": "Rahul Sharma",
    "topic": "Node.js"
  },
  {
    "id": 2,
    "title": "Understanding Express.js",
    "content": "Express.js is a lightweight web framework for Node.js. It simplifies routing, middleware management, and API development.",
    "author": "Priya Verma",
    "topic": "Express.js"
  },
  {
    "id": 3,
    "title": "Introduction to MongoDB",
    "content": "MongoDB is a NoSQL database that stores information in flexible, JSON-like documents. It is widely used in modern web applications.",
    "author": "Amit Kumar",
    "topic": "MongoDB"
  },
  {
    "id": 4,
    "title": "What is REST API?",
    "content": "REST is an architectural style used to design web APIs. It uses HTTP methods such as GET, POST, PUT, PATCH, and DELETE to perform operations on resources.",
    "author": "Sneha Gupta",
    "topic": "API Development"
  },
  {
    "id": 5,
    "title": "JavaScript ES6 Features",
    "content": "ES6 introduced several powerful JavaScript features including arrow functions, let, const, template literals, destructuring, promises, and classes.",
    "author": "Rohit Mehta",
    "topic": "JavaScript"
  },
  {
    "id": 6,
    "title": "Understanding Middleware in Express",
    "content": "Middleware functions execute during the request-response cycle. They can modify requests, validate data, handle authentication, and manage errors.",
    "author": "Neha Singh",
    "topic": "Express.js"
  },
  {
    "id": 7,
    "title": "Introduction to React",
    "content": "React is a JavaScript library for building user interfaces. It uses reusable components and a declarative approach to create interactive applications.",
    "author": "Karan Malhotra",
    "topic": "React"
  },
  {
    "id": 8,
    "title": "Understanding Asynchronous JavaScript",
    "content": "Asynchronous JavaScript allows applications to perform tasks without blocking the main execution flow. Callbacks, promises, and async-await are commonly used.",
    "author": "Anjali Rao",
    "topic": "JavaScript"
  },
  {
    "id": 9,
    "title": "MongoDB Aggregation Pipeline",
    "content": "MongoDB aggregation pipelines process documents through multiple stages such as match, group, sort, project, and limit to generate meaningful results.",
    "author": "Vikas Yadav",
    "topic": "MongoDB"
  },
  {
    "id": 10,
    "title": "Building Your First Backend API",
    "content": "Building a backend API involves setting up a server, defining routes, handling HTTP requests, validating inputs, and connecting to a database.",
    "author": "Pooja Sharma",
    "topic": "Backend Development"
  },
  {
    "id": 11,
    "title": "What is JWT Authentication?",
    "content": "JSON Web Tokens provide a way to securely transmit information between parties. They are commonly used for authentication and authorization in web applications.",
    "author": "Arjun Kapoor",
    "topic": "Authentication"
  },
  {
    "id": 12,
    "title": "Understanding MVC Architecture",
    "content": "MVC stands for Model View Controller. It separates application logic into data management, user interface, and request-handling components.",
    "author": "Meera Joshi",
    "topic": "Software Architecture"
  },
  {
    "id": 13,
    "title": "Introduction to Git and GitHub",
    "content": "Git is a distributed version control system that helps developers track code changes. GitHub provides a platform for hosting and collaborating on Git repositories.",
    "author": "Sahil Jain",
    "topic": "DevOps"
  },
  {
    "id": 14,
    "title": "Understanding HTTP Status Codes",
    "content": "HTTP status codes indicate the result of a client's request. Common examples include 200 for success, 201 for creation, 400 for bad requests, and 404 for not found.",
    "author": "Divya Agarwal",
    "topic": "Web Development"
  },
  {
    "id": 15,
    "title": "What is CORS?",
    "content": "Cross-Origin Resource Sharing is a browser security mechanism that controls how resources can be requested from different origins.",
    "author": "Manish Verma",
    "topic": "Web Security"
  },
  {
    "id": 16,
    "title": "Introduction to TypeScript",
    "content": "TypeScript is a strongly typed programming language built on JavaScript. It adds static type checking and helps developers build maintainable applications.",
    "author": "Riya Kapoor",
    "topic": "TypeScript"
  },
  {
    "id": 17,
    "title": "Understanding Database Indexing",
    "content": "Database indexes improve query performance by allowing databases to find documents faster without scanning every record.",
    "author": "Akash Mishra",
    "topic": "Database"
  },
  {
    "id": 18,
    "title": "Error Handling in Node.js",
    "content": "Proper error handling makes backend applications more reliable. Developers should use try-catch blocks, centralized error middleware, and meaningful error responses.",
    "author": "Simran Kaur",
    "topic": "Node.js"
  },
  {
    "id": 19,
    "title": "Introduction to Next.js",
    "content": "Next.js is a React framework that provides features such as server-side rendering, static site generation, file-based routing, and API endpoints.",
    "author": "Dev Patel",
    "topic": "Next.js"
  },
  {
    "id": 20,
    "title": "Best Practices for REST API Design",
    "content": "Good REST API design includes consistent naming conventions, proper HTTP methods, pagination, input validation, authentication, and meaningful status codes.",
    "author": "Nisha Gupta",
    "topic": "API Development"
  }
]

exports.getBlogById = (req, res) => {
    const blogId = parseInt(req.params.id)

    const blogPost = blogData.find(blog => blog.id === blogId)
    if(!blogPost){
        return res.status(404).json({ success: false, message: "Blog post not found!" })
    }

    res.status(200).json({ success: true, message: "Successfully fetched blog!", blog: blogPost })
}

exports.getAllBlogs = (req, res) => {
    let filteredBlogs = blogData

    if(req.query.author){
        const author = req.query.author
        filteredBlogs = filteredBlogs.filter(blog => blog.author.toLowerCase() === author.toLowerCase())
    }

    if(req.query.topic){
        const topic = req.query.topic
        filteredBlogs = filteredBlogs.filter(blog => blog.topic.toLowerCase() === topic.toLowerCase())
    }

    res.status(200).json({ success: true, message: "Successfully fetched blogs!", blogs: filteredBlogs })
}