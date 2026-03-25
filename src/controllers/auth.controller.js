const auditModel = require("../db/models/audit.model");
const userModel = require("../db/models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
async function regAuditng(req, action) {
  try {
    await auditModel.create({
      user: req.user?._id || null,
      action: action,
      route: req.originalUrl,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
  } catch (err) {
    console.log(err);
  }
}

async function getRegister(req, res) {
  res.render("register");
}

async function postRegister(req, res) {
  try {
    const { name, email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (user) {
      await regAuditng(req, "Register Failed-User Already Exist");
      return res.redirect("/auth/register?User_already_registered");
    }
    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPass,
    });
    await regAuditng(req, "Register Success");
    res.redirect("/auth/login?register_success");
  } catch (err) {
    console.log(err);
    res.redirect("/auth/register?register_failed");
  }
}

async function getLogin(req, res) {
  res.render("login");
}

async function postLogin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      await regAuditng(req, "Login Failed-User Not Found");
      return res.redirect("/auth/login?user_not_found");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      await regAuditng(req, "Login Failed-Wrong Password");
      return res.redirect("/auth/login?wrong_password");
    }
    if (user.isDeleted) {
      await regAuditng(req, "Login Failed-User Deleted");
      return res.redirect("/auth/login?user_deleted");
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
    );
    res.cookie("token", token, {
      httpOnly: true,
    });
    await regAuditng(req, "Login Success");
    res.redirect(`/secure/${user.role}?Welcome_${user.role}`);
  } catch (err) {
    console.log(err);
    res.redirect("/auth/login?login_failed");
  }
}

async function Logout(req, res) {
  try {
    res.clearCookie("token");
    await regAuditng(req, "Logout Success");
    res.redirect("/auth/login?logout_success");
  } catch (err) {
    console.log(err);
    res.redirect("/auth/login?logout_failed_try_Delete_Cookie_manually");
  }
}

module.exports = {
  getRegister,
  postRegister,
  getLogin,
  regAuditng,
  postLogin,
  Logout,
};
