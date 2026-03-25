// controllers/project.controller.js
const auditModel = require("../db/models/audit.model");
const projectModel = require("../db/models/project.model");

// Helper function to log audit actions
async function logAudit(userId, action, req) {
  try {
    await auditModel.create({
      user: userId,
      action,
      route: req.originalUrl,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
  } catch (err) {
    console.log("Audit log failed:", err);
  }
}

// GET Create Project Page
async function getCreateProject(req, res) {
  try {
    res.render("createProject", { user: req.user });
  } catch (err) {
    console.log(err);
  }
}

// POST Create Project
async function postCreateProject(req, res) {
  try {
    const { title, description, imageUrl, techStack, liveLink } = req.body;

    const newProject = await projectModel.create({
      user: req.user._id,
      title,
      description,
      imageUrl,
      techStack: techStack ? techStack.split(",") : [],
      liveLink,
      isDeleted: false, // default soft delete
    });

    await logAudit(req.user._id, "Create Project", req);

    res.redirect("/secure/user?project_created");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/user?project_creation_failed");
  }
}

// GET Edit Project Page
async function getEditProject(req, res) {
  try {
    const { id } = req.params;
    const project = await projectModel.findById(id);

    if (!project || project.isDeleted) {
      await logAudit(req.user._id, "Edit Project Failed - Not Found", req);
      return res.redirect("/secure/user?project_not_found");
    }

    res.render("editProject", { user: req.user, project });
  } catch (err) {
    console.log(err);
    res.redirect("/secure/user?project_edit_failed");
  }
}

// POST Edit Project
async function postEditProject(req, res) {
  try {
    const { id, title, description, imageUrl, techStack, liveLink } = req.body;
    const project = await projectModel.findById(id);

    if (!project || project.isDeleted) {
      await logAudit(req.user._id, "Edit Project Failed - Not Found", req);
      return res.redirect("/secure/user?project_not_found");
    }

    // Update fields if provided
    project.title = title || project.title;
    project.description = description || project.description;
    project.imageUrl = imageUrl || project.imageUrl;
    project.techStack = techStack ? techStack.split(",") : project.techStack;
    project.liveLink = liveLink || project.liveLink;

    await project.save();
    await logAudit(req.user._id, "Edit Project Success", req);

    res.redirect("/secure/user?project_edited");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/user?project_edit_failed");
  }
}

// DELETE Project (Soft Delete)
async function deleteProject(req, res) {
  try {
    const { id } = req.body;
    const project = await projectModel.findById(id);

    if (!project || project.isDeleted) {
      await logAudit(req.user._id, "Delete Project Failed - Not Found", req);
      return res.redirect(`/secure/${req.user.role}?project_not_found`);
    }

    // Only project owner OR admin can delete
    if (
      project.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.redirect("/secure/user?not_authorized");
    }

    project.isDeleted = true; // Soft delete
    await project.save();
    await logAudit(req.user._id, "Delete Project Success", req);

    res.redirect(`/secure/${req.user.role}?project_deleted`);
  } catch (err) {
    console.log(err);
    res.redirect("/secure/user?project_delete_failed");
  }
}

module.exports = {
  getCreateProject,
  postCreateProject,
  getEditProject,
  postEditProject,
  deleteProject,
};
