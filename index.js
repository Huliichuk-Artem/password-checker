import fs from 'fs';
import readline from 'readline-sync';
import bcrypt from 'bcrypt';

const salt_rounds = 10;
const file_path = './password.txt';

const userInput = readline.question('Enter password: ');
let savedHash = ''; 

try {
    if (fs.existsSync(file_path)) {
        savedHash = fs.readFileSync(file_path, 'utf8').trim();
    }
} catch (error) {
    console.error('Problem reading file:', error.message);
}

if (!savedHash) {
    const hash = bcrypt.hashSync(userInput, salt_rounds);
    fs.writeFileSync(file_path, hash);
    console.log('Password is saved successfully!');
} else {
    const isMatch = bcrypt.compareSync(userInput, savedHash);
    
    if (isMatch) {
        console.log('True password');
    } else {
        console.log('Wrong password!');
    }
}