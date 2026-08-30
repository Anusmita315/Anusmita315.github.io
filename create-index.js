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
    "Lecture 7"
];

const labs = [
    "Lab-Experiment-1",
    "Lab-Experiment-12A",
    "Lab-Experiment-12B"
];

const githubBase =
    "https://github.com/Anusmita315/Backend-Development-New/blob/main/BackendDevelopment/";

const githubTree =
    "https://github.com/Anusmita315/Backend-Development-New/tree/main/BackendDevelopment/";

let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Anusmita Jha - Backend Development</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 1000px;
            margin: 40px auto;
            padding: 20px;
            line-height: 1.6;
        }

        h1 {
            margin-bottom: 30px;
        }

        h2 {
            margin-top: 35px;
        }

        h3 {
            margin-top: 25px;
        }

        ul {
            padding-left: 25px;
        }

        li {
            margin: 8px 0;
        }

        a {
            text-decoration: none;
        }

        a:hover {
            text-decoration: underline;
        }
    </style>
</head>

<body>

<h1>Welcome to Anusmita's GitHub Pages</h1>
`;

function encodePath(filePath) {
    return filePath
        .split(path.sep)
        .map(encodeURIComponent)
        .join("/");
}

function addSection(title, folderName, items) {
    html += `<h2>${title}</h2>\n`;

    for (const item of items) {
        const folder = path.join(source, folderName, item);

        if (!fs.existsSync(folder)) {
            console.log(`Folder not found: ${folder}`);
            continue;
        }

        const relativeFolder = path.relative(source, folder);

        const folderLink =
            githubTree + encodePath(relativeFolder);

        html += `
<h3>
    <a href="${folderLink}">
        ${item.replace(/-/g, " ")}
    </a>
</h3>

<ul>
`;

        addFiles(folder);

        html += `
</ul>
`;
    }
}

function addFiles(folder) {
    const files = fs.readdirSync(folder, {
        withFileTypes: true
    });

    for (const file of files) {

        if (
            file.name === ".DS_Store" ||
            file.name === "node_modules" ||
            file.name === "__pycache__"
        ) {
            continue;
        }

        const fullPath = path.join(folder, file.name);

        if (file.isDirectory()) {
            addFiles(fullPath);
            continue;
        }

        const relativeFile = path.relative(source, fullPath);

        const fileLink =
            githubBase + encodePath(relativeFile);

        const extension =
            path.extname(file.name).toLowerCase();

        let icon = "💻";

        if (
            extension === ".png" ||
            extension === ".jpg" ||
            extension === ".jpeg" ||
            extension === ".gif" ||
            extension === ".webp"
        ) {
            icon = "🖼️";
        }

        html += `
<li>
    <a href="${fileLink}">
        ${icon} ${file.name}
    </a>
</li>
`;
    }
}

addSection("Lectures", "Theory", lectures);

addSection("Lab", "Lab", labs);

html += `
</body>
</html>
`;

fs.writeFileSync(output, html, "utf8");

console.log("index.html updated successfully!");