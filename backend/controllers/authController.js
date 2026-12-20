const User = require("../models/User");
const Company = require("../models/Company");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// EMAIL REGISTER
const register = async (req, res) => {
    try {
        const { name, email, password, companyName, industry, teamSize } = req.body;

        if (!name || !email || !password || !companyName || !industry || !teamSize) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const company = await Company.create({
            name: companyName,
            industry,
            teamSize
        });

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            companyId: company._id,
            role: "admin"
        });

        company.owner = user._id;
        await company.save();

        const token = jwt.sign(
            {
                userId: user._id,
                companyId: company._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            message: "Registration successful",
            token,
            user: {
                name: user.name,
                email: user.email,
                companyId: user.companyId,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({
            message: "Registration failed"
        });
    }
};


// EMAIL LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email }).populate("companyId");

        if (!user || !user.password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                companyId: user.companyId._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                name: user.name,
                email: user.email,
                companyId: user.companyId._id,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({
            message: "Login failed"
        });
    }
};


// GOOGLE LOGIN
const googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({
                message: "Google credential is required"
            });
        }

        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload.email || !payload.email_verified) {
            return res.status(401).json({
                message: "Google email is not verified"
            });
        }

        let user = await User.findOne({
            email: payload.email
        });

        // Create a new user and workspace
        if (!user) {
            const company = await Company.create({
                name: `${payload.name}'s Workspace`,
                industry: "Other",
                teamSize: "1-10"
            });

            user = await User.create({
                name: payload.name,
                email: payload.email,
                googleId: payload.sub,
                companyId: company._id,
                role: "admin"
            });

            company.owner = user._id;
            await company.save();

        } else {
            user.googleId = payload.sub;
            await user.save();
        }

        const token = jwt.sign(
            {
                userId: user._id,
                companyId: user.companyId,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Google login successful",
            token,
            user: {
                name: user.name,
                email: user.email,
                companyId: user.companyId,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Google login error:", error);
        res.status(401).json({
            message: "Google authentication failed"
        });
    }
};


module.exports = {
    register,
    login,
    googleLogin
};