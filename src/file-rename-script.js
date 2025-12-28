import fs from "fs"
import path from "path"

const directoryPath = path.join(process.cwd(), "public")
const oldPrefix = "frame_0"
const newPrefix = "image_"

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    console.error("Unable to read directory:", err)
    return
  }

  files
    .filter(file => file.startsWith(oldPrefix))  
    .forEach((file, idx) => {

      const oldPath = path.join(directoryPath, file)

      // ext nikaal lo
      const ext = path.extname(file)

      // new filename banao
      const newName = `${newPrefix}${idx + 1}${ext}`
      const newPath = path.join(directoryPath, newName)
      console.log(newPath);
      
      fs.rename(oldPath, newPath, (err) => {
        if (err) console.error("Rename error:", err)
      })
    })
    console.log("Done");
    
})
