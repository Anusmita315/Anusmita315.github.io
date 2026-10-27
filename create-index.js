const fs = require("fs");
const path = require("path");

const source = path.join(
    "..",
    "express-demo",
    "BackendDevelopment"
);

const output = "index.html";

const lectures = [
    "Lecture3",
    "Lecture 4",
    "Lecture 5",
    "Lecture 6",
    "Lecture 7",
    "Lecture 8",
    "Lecture 13",
    "Lecture 14",
    "Lecture 15",
    "Lecture 26"
];

const labs = [
    "Lab-Experiment-1",
    "Lab-Experiment-05",
    "Lab-Experiment-07-08",
    "Lab-Experiment-12A",
    "Lab-Experiment-12B",
    "Lab-Experiment-13A",
    "Lab-Examination",
    "Lab-Experiment-15"
];

const assignments = [
    "Assignment 1",
    "Assignment 2"
];

const githubRepo =
    "https://github.com/Anusmita315/Backend-Development-New";
    const githubRoot = "BackendDevelopment/";

const githubBlob = githubRepo + "/blob/main/";
const githubTree = githubRepo + "/tree/main/";

const githubRaw =
    "https://raw.githubusercontent.com/Anusmita315/Backend-Development-New/main/";

let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Anusmita Jha | Backend Development</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            max-width: 1100px;
            margin: 0 auto;
            padding: 30px 20px;
            line-height: 1.7;
            color: #24292f;
            background: #f6f8fa;
        }

        header {
            background: #ffffff;
            padding: 30px;
            border: 1px solid #d0d7de;
            border-radius: 12px;
            margin-bottom: 24px;
        }

        h1 {
            margin-top: 0;
            color: #0969da;
        }

        h2 {
            border-bottom: 1px solid #d0d7de;
            padding-bottom: 8px;
            margin-top: 0;
        }

        h3 {
            margin-bottom: 8px;
        }

        .section {
            background: #ffffff;
            border: 1px solid #d0d7de;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 24px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
        }

        .card {
            border: 1px solid #d0d7de;
            border-radius: 10px;
            padding: 18px;
            background: #ffffff;
        }

        ul {
            padding-left: 22px;
        }

        li {
            margin: 7px 0;
            overflow-wrap: anywhere;
        }

        a {
            color: #0969da;
            text-decoration: none;
        }

        a:hover {
            text-decoration: underline;
        }

        .description {
            color: #57606a;
        }

        footer {
            text-align: center;
            color: #57606a;
            padding: 20px;
        }
    </style>
</head>

<body>

<header>
    <h1>Backend Development</h1>
    <p><strong>Name:</strong> Anusmita Jha</p>
    <p><strong>SAP ID:</strong> 590015944</p>
    <p><strong>Course:</strong> B.Tech Computer Science and Engineering</p>
    <p><strong>Subject:</strong> Backend Development</p>

    <p class="description">
        Welcome to my coursework website. Explore my theory lectures,
        laboratory experiments, assignments, source code, and practical projects.
    </p>

    <p>
        <a href="${githubRepo}">View Backend Development Repository</a>
    </p>
</header>

<div class="section">
    <h2>Theory Lectures</h2>
    <div class="grid">
`;

function encodeGitHubPath(filePath) {
    return filePath
        .split(path.sep)
        .map(part => encodeURIComponent(part))
        .join("/");
}

function getDisplayName(name) {
    return name
        .replace(/-/g, " ")
        .replace(/^Lecture(\d+)$/, "Lecture $1");
}

function addSection(title, folderName, items) {
    html += `
<div class="section">
    <h2>${title}</h2>
    <div class="grid">
`;

    for (const item of items) {
        const folder = path.join(source, folderName, item);

        if (!fs.existsSync(folder)) {
            console.log("Folder not found, skipping:", folder);
            continue;
        }

        const relativeFolder = path.relative(source, folder);
        const githubPath = path.join(githubRoot, relativeFolder);
        const folderLink = githubTree + encodeGitHubPath(githubPath);
        html += `
        <div class="card">
            <h3>
                <a href="${folderLink}">${getDisplayName(item)}</a>
            </h3>
            <ul>
`;

        addFiles(folder);

        html += `
            </ul>
        </div>
`;
    }

    html += `
    </div>
</div>
`;
}

function addFiles(folder) {
    const files = fs.readdirSync(folder, { withFileTypes: true });

    for (const file of files) {
        if (
            file.name === ".DS_Store" ||
            file.name === "node_modules" ||
            file.name === "__pycache__" ||
            file.name.endsWith(".db") ||
            file.name.endsWith(".pyc") ||
            file.name === "package-lock.json"
        ) {
            continue;
        }

        const fullPath = path.join(folder, file.name);

        if (file.isDirectory()) {
            continue;
        }

        const relativeFile = path.relative(source, fullPath);
        const githubFilePath = path.join(githubRoot, relativeFile);
        const encodedPath = encodeGitHubPath(relativeFile);
        const extension = path.extname(file.name).toLowerCase();

        let fileLink;
        let icon;

        if ([".png", ".jpg", ".jpeg", ".gif", ".webp"].includes(extension)) {
            fileLink = githubRaw + encodeGitHubPath(githubFilePath);
            icon = "🖼️";
        } else {
            fileLink = githubBlob + encodeGitHubPath(githubFilePath);
            icon = "📄";
        }

        html += `
                <li>
                    <a href="${fileLink}">${icon} ${file.name}</a>
                </li>
`;
    }
}

html += `
    </div>
</div>
`;

addSection("Laboratory Experiments", "Lab", labs);
addSection("Assignments", "Theory", assignments);

html += `
<div class="section">
    <h2>Technologies and Topics</h2>
    <div class="grid">
        <div class="card">
            <h3>Web Development</h3>
            <p>HTML, CSS, JavaScript, ES6, DOM manipulation, event handling, JSON, localStorage, and sessionStorage.</p>
        </div>

        <div class="card">
            <h3>Backend Development</h3>
            <p>Node.js, Express.js, FastAPI, HTTP requests, cookies, sessions, and API testing.</p>
        </div>

        <div class="card">
            <h3>Databases</h3>
            <p>SQL, PostgreSQL, MongoDB, SQLite, CRUD operations, schema design, and normalization.</p>
        </div>

        <div class="card">
            <h3>Data Models and Validation</h3>
            <p>SQLAlchemy, Mongoose, Pydantic, relationships, and data validation.</p>
        </div>
    </div>
</div>

<footer>
    <p>Backend Development Coursework — Anusmita Jha</p>
    <p><a href="${githubRepo}">Source Repository on GitHub</a></p>
</footer>

</body>
</html>
`;

if (!fs.existsSync(source)) {
    console.error("Source folder not found:", source);
    process.exit(1);
}

fs.writeFileSync(output, html, "utf8");

console.log("GitHub Pages index.html generated successfully.");
