// Simple script to create placeholder image files
// Run with: node scripts/create-placeholders.js

const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");

// Create simple SVG placeholders
const createSVGPlaceholder = (width, height, text, color) => `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${color}"/>
  <text x="50%" y="50%" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">
    ${text}
  </text>
</svg>
`;

const placeholders = [
  {
    name: "profile.jpg",
    width: 400,
    height: 400,
    text: "Profile",
    color: "#3B82F6",
  },
  {
    name: "about-image.jpg",
    width: 600,
    height: 400,
    text: "About Me",
    color: "#8B5CF6",
  },
  {
    name: "project1.jpg",
    width: 800,
    height: 600,
    text: "Project 1",
    color: "#10B981",
  },
  {
    name: "project2.jpg",
    width: 800,
    height: 600,
    text: "Project 2",
    color: "#F59E0B",
  },
  {
    name: "project3.jpg",
    width: 800,
    height: 600,
    text: "Project 3",
    color: "#EF4444",
  },
];

placeholders.forEach(({ name, width, height, text, color }) => {
  const svgContent = createSVGPlaceholder(width, height, text, color);
  const filePath = path.join(publicDir, name.replace(".jpg", ".svg"));
  fs.writeFileSync(filePath, svgContent.trim());
  console.log(`Created ${name.replace(".jpg", ".svg")}`);
});

console.log(
  "\nPlaceholder images created! Update the image paths in your components to use .svg instead of .jpg",
);
