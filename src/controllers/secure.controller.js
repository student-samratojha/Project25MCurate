const userModel = require("../db/models/user.model");
const auditModel = require("../db/models/audit.model");
const { regAuditng } = require("./auth.controller");
const projectModel = require("../db/models/project.model");
async function getAdmin(req, res) {
  try {
    await regAuditng(req,"Admin Page Accessed")
    const projects = await projectModel.find().populate("user");
    const users = await userModel.find({ role: "user" });
    const audits = await auditModel
      .find()
      .limit(10)
      .sort({ createdAt: -1 })
      .populate("user");
    res.render("admin", { admin: req.user, users, projects, audits });
  } catch (err) {
    console.log(err);
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userModel.findById(id);
    if (!user) {
      await regAuditng(req, "Delete Failed-User Not Found");
      return res.redirect("/secure/admin?user_not_found");
    }
    user.isDeleted = true;
    await user.save();
    await regAuditng(req, "Delete Success");
    res.redirect("/secure/admin?delete_success");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/admin?delete_failed");
  }
}

async function restoreUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userModel.findById(id);
    if (!user) {
      await regAuditng(req, "Restore Failed-User Not Found");
      return res.redirect("/secure/admin?user_not_found");
    }
    user.isDeleted = false;
    await user.save();
    await regAuditng(req, "Restore Success");
    res.redirect("/secure/admin?restore_success");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/admin?restore_failed");
  }
}

async function getUser(req, res) {
  try {
    await regAuditng(req,"User Page Accessed")
    const projects = await projectModel
      .find({ user: req.user._id })
      .populate("user");
    const audits = await auditModel
      .find({ user: req.user._id })
      .limit(10)
      .sort({ createdAt: -1 });
    res.render("user", { user: req.user, projects, audits });
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  getAdmin,
  deleteUser,
  restoreUser,
  getUser,
};
