// Password Reset Script — DevFlow OS
// Usage: node scripts/reset-password.js <email> <newPassword>

import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const [,, email, newPassword] = process.argv;

if (!email || !newPassword) {
  console.error("\nUsage: node scripts/reset-password.js <email> <newPassword>\n");
  console.error("Example: node scripts/reset-password.js test@example.com MyNewPass123\n");
  process.exit(1);
}

if (newPassword.length < 6) {
  console.error("\n❌ Password must be at least 6 characters.\n");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connected to MongoDB");

  const User = (await import("../models/User.js")).default;

  const user = await User.findOne({ email: email.trim().toLowerCase() });

  if (!user) {
    console.error(`\n❌ No user found with email: ${email}\n`);
    const all = await User.find({}).select("email fullName").lean();
    if (all.length) {
      console.log("📋 All registered accounts:");
      all.forEach(u => console.log(`   • ${u.fullName} — ${u.email}`));
    } else {
      console.log("⚠️  No accounts found in the database.");
    }
    process.exit(1);
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  console.log(`\n✅ Password reset successful for: ${user.fullName} (${user.email})\n`);
} catch (err) {
  console.error("\n❌ Error:", err.message, "\n");
  process.exit(1);
} finally {
  await mongoose.disconnect();
}
