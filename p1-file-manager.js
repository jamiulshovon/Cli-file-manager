const path=require('path');
const fs=require('fs').promises;
const os=require('os');

class FileManager {
    async createFile(filename,content){
        const filepath =path.join(__dirname,filename);
        await fs.writeFile(filepath,content);
    }

    async readFile(filepath){
        console.log(await fs.readFile(filepath,'utf-8'));
    }
    async deleteFile(filepath){
         await fs.unlink(filepath);
    }

    async stats(filepath){
        console.log(await fs.stat(filepath));
    }

    async listDir(){
        console.log(await fs.readdir(__dirname));
    }
     systemInfo(){
        console.log('OS Type:',os.type());
        console.log('Platform:',os.platform());
        console.log('CPU Architecture:',os.arch());
        console.log('Total Memory:',os.totalmem(),'bytes');
        console.log('Free Memory:',os.freemem(),'bytes');
    }
}

// THE ENGINE — reads user input and calls the right method
 async function main() {
    const manager = new FileManager();
    
    const command = process.argv[2];   // "create", "read", "list", etc.
    const name    = process.argv[3];   // "myfile"
    const content = process.argv[4];   // "Hello World"

    // Which button did the user press?
    switch (command) {
        case "create":
            await manager.createFile(name, content);
            break;
        case "read":
            await manager.readFile(name);
            break;
        case "list":
            await manager.listDir();
            break;
        case "delete":
            await manager.deleteFile(name);
            break;
        case "stats":
            await manager.stats(name);
            break;
        case "info":
            manager.systemInfo();
            break;
        default:
            console.log("Unknown command:", command);
    }
}

main();  // ← START THE ENGINE!