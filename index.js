const fs = require("fs");
const path = require("path");

// Komutların olduğu klasör
const commandsPath = __dirname;

// Tüm dosyaları al
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js") && file !== "index.js");

console.log("Yüklenen komutlar:");

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    
    try {
        require(filePath);
        console.log(`✓ ${file} yüklendi`);
    } catch (err) {
        console.log(`✗ ${file} yüklenemedi`);
        console.error(err);
    }
}

console.log("Tüm komutlar yüklendi.");