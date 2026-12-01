import { Router } from 'express';
import { getuser, signin, signout, signup } from '../controllers/auth.controller.js';
import { upload } from '../middlewares/multer.js';
import checkAuth from '../middlewares/checkAuth.js';

const authRouter = Router();

authRouter.post('/signup', upload.single("profileImage"), signup);
authRouter.post('/signin', signin);
authRouter.post('/signout', signout);
authRouter.get("/me", checkAuth, getuser);

export default authRouter