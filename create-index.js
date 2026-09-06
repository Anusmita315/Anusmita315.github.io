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
    "Lecture 8"
];

const labs = [
    "Lab-Experiment-1",
    "Lab-Experiment-12A",
    "Lab-Experiment-12B"
];

const githubRepo =
    "https://github.com/Anusmita315/Backend-Development-New";

const githubBlob =
    githubRepo + "/blob/main/";

const githubTree =
    githubRepo + "/tree/main/";

const githubRaw =
    "https://raw.githubusercontent.com/Anusmita315/Backend-Development-New/main/";

let html = `
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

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
            margin-top: 40px;
        }

        h3 {
            margin-top: 25px;
            margin-bottom: 10px;
        }

        ul {
            padding-left: 30px;
        }

        li {
            margin: 8px 0;
        }

        a {
            text-decoration: none;
            color: #0000ee;
        }

        a:hover {
            text-decoration: underline;
        }

    </style>

</head>

<body>

<h1>Welcome to Anusmita's GitHub Pages</h1>
`;

function encodeGitHubPath(filePath) {
    return filePath
        .split(path.sep)
        .map(part => encodeURIComponent(part))
        .join("/");
}

function getDisplayName(name) {
    return name.replace(/-/g, " ");
}

function addSection(title, folderName, items) {

    html += `
<h2>${title}</h2>
`;

    for (const item of items) {

        const folder = path.join(
            source,
            folderName,
            item
        );

        if (!fs.existsSync(folder)) {
            console.log("Folder not found:", folder);
            continue;
        }

        const relativeFolder = path.relative(
            source,
            folder
        );

        const folderLink =
            githubTree +
            encodeGitHubPath(relativeFolder);

        html += `
<h3>
    <a href="${folderLink}">
        ${getDisplayName(item)}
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

        // Ignore unnecessary files
        if (
            file.name === ".DS_Store" ||
            file.name === "node_modules" ||
            file.name === "__pycache__"
        ) {
            continue;
        }

        const fullPath = path.join(
            folder,
            file.name
        );

        // If it is a folder, go inside it
        if (file.isDirectory()) {
            addFiles(fullPath);
            continue;
        }

        const relativeFile = path.relative(
            source,
            fullPath
        );

        const encodedPath =
            encodeGitHubPath(relativeFile);

        const extension =
            path.extname(file.name).toLowerCase();

        let fileLink;
        let icon;

        // IMAGE FILES
        if (
            extension === ".png" ||
            extension === ".jpg" ||
            extension === ".jpeg" ||
            extension === ".gif" ||
            extension === ".webp"
        ) {

            // Open the actual image directly
            fileLink =
                githubRaw +
                encodedPath;

            icon = "🖼️";

        }

        // ALL OTHER FILES
        else {

            // Open the file in GitHub
            fileLink =
                githubBlob +
                encodedPath;

            icon = "💻";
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

addSection(
    "Lectures",
    "Theory",
    lectures
);

addSection(
    "Lab",
    "Lab",
    labs
);

html += `
</body>
</html>
`;

fs.writeFileSync(
    output,
    html,
    "utf8"
);

console.log(
    "index.html updated successfully!"
);
