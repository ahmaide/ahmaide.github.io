/* Project list shared by index.html (featured) and projects.html (all). */
const PROJECTS = [
    {
        title: "Earthquake Detection Pipeline",
        image: "projects_images/cwt.jpg",
        description: "Processes 1.1 TB of fiber-optic seismic data (2,880 files) with a CuPy/CUDA 2D wavelet transform, producing 14,400 maps. A 4-thread pipeline overlaps HDF5 reads, GPU compute, and image export for a 6x end-to-end speedup, and a team-trained YOLOv11 detector (88% mAP@50) flags earthquake events.",
        tools: "Python, CuPy, CUDA, YOLOv11, Multithreading",
        featured: true,
        links: [
            { label: "Demo", icon: "fab fa-youtube", url: "https://www.youtube.com/watch?v=UlbMn2-57ZA" },
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/CWT-Optimized" }
        ]
    },
    {
        title: "Ray-Traced 3D Chess",
        image: "projects_images/chess.jpg",
        description: "A chess game that runs in the browser with WebGL ray tracing: 32 glass pieces built from 98 primitives with reflection and refraction, 4 eased animations including a 180-degree board flip, and legal-move highlighting on a 2D board view.",
        tools: "JavaScript, WebGL, GLSL, GitHub Pages",
        featured: true,
        links: [
            { label: "Live Demo", icon: "fas fa-play", url: "https://ahmaide.github.io/CS512-Ahmaide-Bethany.github.io/" },
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/CS512-Ahmaide-Bethany.github.io" }
        ]
    },
    {
        title: "SoilNet IoT Cloud Platform",
        image: "projects_images/soilnet.jpg",
        description: "ESP8266 firmware sends soil moisture, temperature and humidity, and color sensor readings as JSON over HTTPS to a serverless AWS backend with 3 API Gateway routes, 3 Lambda functions, and 2 DynamoDB tables. The device polls the same API for user commands.",
        tools: "C++, ESP8266, AWS Lambda, API Gateway, DynamoDB, CloudWatch",
        featured: true,
        links: [
            { label: "Design Doc", icon: "fas fa-file-alt", url: "https://drive.google.com/file/d/17vmVu_iA_pS6ciEhDHlcfUZBp6gLx_Tc/view?usp=sharing" }
        ]
    },
    {
        title: "Farm Supervisor",
        image: "projects_images/farmSupervisor.png",
        description: "Android app for farmers backed by Django and Spring Boot microservices with 50+ REST endpoints. An LLM turned raw documents into 500+ JSON records for a TF-IDF and fuzzy-matching recommender with 89% accuracy, alongside weather and pest alerts.",
        tools: "Android, Django, Spring Boot, PostgreSQL, MongoDB, JWT",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/Farm-Supervisor-Multi-Service-Recommendation-System-Mobile-Application" },
            { label: "Demo", icon: "fab fa-youtube", url: "https://www.youtube.com/watch?v=BEska5wem78" },
            { label: "Report", icon: "fas fa-file-alt", url: "https://drive.google.com/file/d/12Nx3t2CPqfSSH6D-fozEY7MURpyAc14Z/view?usp=drive_link" }
        ]
    },
    {
        title: "Spring Boot Microservices",
        image: "projects_images/taskManager.png",
        description: "Backend internship project: 3 Spring Boot microservices behind a Spring Cloud API Gateway with 13 REST endpoints, JWT authentication, MongoDB and MySQL storage, 40+ JUnit tests, and a Kafka messaging prototype.",
        tools: "Spring Boot, Spring Cloud, MySQL, MongoDB, Kafka, JWT",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/springboot-backend-internship" }
        ]
    },
    {
        title: "Multicycle RISC Processor",
        image: "projects_images/architecture.png",
        description: "A multicycle 32-bit RISC processor in Verilog with four instruction formats (R, I, J, S), a register file, separate instruction and data memories, an ALU, a control unit, and a hardware control stack for return addresses.",
        tools: "Verilog HDL, Digital Design",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/Computer-Architecture-Projects/tree/main/Multicycle%20Processor%20Project" },
            { label: "Report", icon: "fas fa-file-alt", url: "https://drive.google.com/file/d/1uO81LGORloSXka5xKPFjiS0_6ChRZ4Ji/view?usp=drive_link" }
        ]
    },
    {
        title: "Maze Solving Robot",
        image: "projects_images/interface.jpg",
        description: "An Arduino Uno robot with IR sensors and wheel encoders that memorizes a 16x16 maze, then solves it along the shortest path using flood fill.",
        tools: "Arduino Uno, C++, IR Sensors, Ultrasonic, Encoders",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/MicroMouse-MazeSolving-Arduino-Robot" },
            { label: "Plan", icon: "fab fa-trello", url: "https://trello.com/b/7iX6toFh/encs4380-final-project" }
        ]
    },
    {
        title: "Chocolate Factory Simulation",
        image: "projects_images/realTime.png",
        description: "A multithreaded Linux simulation of a chocolate factory with several worker types, where each worker runs as its own pthread, synchronized with mutexes and visualized in OpenGL.",
        tools: "C++, Pthreads, OpenGL, Linux, Makefile",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/RealTime-Systems-Multiprocessing-Multithreading/tree/main/Project%203%20(Pthreads%20Under%20Linux)" }
        ]
    },
    {
        title: "Handwritten Character Recognition",
        image: "projects_images/cnn.png",
        description: "A CNN-based handwritten character recognition system using data augmentation and transfer learning, with a full model evaluation.",
        tools: "Python, TensorFlow, Keras, OpenCV",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/Computer-Vision-Projects/tree/main/Project%203%20(AHCR%20CNN)" },
            { label: "Report", icon: "fas fa-file-alt", url: "https://drive.google.com/drive/u/0/folders/1rBMv_-64U-WAwwei0D7qb2xvmlrbykre" }
        ]
    },
    {
        title: "Image Retrieval System",
        image: "projects_images/color_features.jpg",
        description: "An image retrieval system on a Kaggle dataset that uses color histograms and color moments to find similar images, with an evaluation of retrieval quality.",
        tools: "Python, OpenCV, NumPy",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/Computer-Vision-Projects/tree/main/Project%202%20(Color%20Feature%20Extraction)" },
            { label: "Report", icon: "fas fa-file-alt", url: "https://drive.google.com/file/d/1V8nd6PJgZXLo8JXuyP1nYDG-FCW3BF-D/view?usp=sharing" }
        ]
    },
    {
        title: "Tweet Emotion Classifier",
        image: "projects_images/tweet_emotion.png",
        description: "A classifier trained on tweets containing emojis that labels new tweets as positive or negative.",
        tools: "Python, Scikit-learn, Pandas",
        links: [
            { label: "Code", icon: "fab fa-github", url: "https://github.com/ahmaide/Artificial-Intelligence---Projects/tree/main/Project%202%20-%20Tweets%20Classification" },
            { label: "Report", icon: "fas fa-file-alt", url: "https://drive.google.com/drive/u/0/folders/1rBMv_-64U-WAwwei0D7qb2xvmlrbykre" }
        ]
    }
];

function loadProjects(gridId, featuredOnly) {
    PROJECTS
        .filter(p => !featuredOnly || p.featured)
        .forEach(p => addProject(p, gridId));
}
