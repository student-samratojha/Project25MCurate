const router = require("express").Router();
const projectController = require("../controllers/project.controller");
const {
  verifyToken,
  verifyAdmin,
  verifyUser,
} = require("../middleware/auth.middleware");
router.get("/create", verifyToken, verifyUser, projectController.getCreateProject);
router.post("/create", verifyToken, verifyUser, projectController.postCreateProject);
router.get("/edit/:id", verifyToken, verifyUser, projectController.getEditProject);
router.post("/edit", verifyToken, verifyUser, projectController.postEditProject);
router.delete("/delete", verifyToken, projectController.deleteProject);
module.exports = router;