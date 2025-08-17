import multer from "multer";// remove background

const storage = multer.diskStorage({});
export const upload = multer({storage})