import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

import connectToDatabase from "../lib/db";
import Admin from "../lib/models/Admin";
import BlogPost from "../lib/models/BlogPost";
import GalleryImage from "../lib/models/GalleryImage";
import { uploadToCloudinary } from "../lib/cloudinary";

import { BLOG_POSTS } from "../lib/blog-data";

async function seed() {
  console.log("🚀 Starting database seeding & Cloudinary image import...");

  await connectToDatabase();
  console.log("✅ Connected to MongoDB Atlas.");

  // 1. Seed Admin User
  const existingAdmin = await Admin.findOne({ email: "admin@kovaisafetynets.in" });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("Admin@Kovai2026", 10);
    await Admin.create({
      email: "admin@kovaisafetynets.in",
      passwordHash,
      createdAt: new Date(),
    });
    console.log("✅ Seeded Admin User: admin@kovaisafetynets.in / Admin@Kovai2026");
  } else {
    console.log("ℹ️ Admin user already exists in database.");
  }

  // 2. Seed All 10 Blog Posts
  for (const postData of BLOG_POSTS) {
    const existingPost = await BlogPost.findOne({ slug: postData.slug });
    if (!existingPost) {
      await BlogPost.create({
        title: postData.title,
        slug: postData.slug,
        content: postData.content,
        coverImageUrl: postData.coverImageUrl,
        status: "published",
        createdAt: new Date(postData.createdAt),
        updatedAt: new Date(),
      });
      console.log(`✅ Seeded Blog Post: "${postData.title}"`);
    } else {
      // Update existing post content & metadata
      await BlogPost.updateOne(
        { slug: postData.slug },
        {
          $set: {
            title: postData.title,
            content: postData.content,
            coverImageUrl: postData.coverImageUrl,
            status: "published",
            updatedAt: new Date(),
          },
        }
      );
      console.log(`ℹ️ Updated Blog Post: "${postData.slug}"`);
    }
  }

  // 3. Import & Seed Local Service Images to Cloudinary
  const servicesDir = path.join(process.cwd(), "public", "images", "services");
  if (fs.existsSync(servicesDir)) {
    const files = fs.readdirSync(servicesDir);
    console.log(`📷 Found ${files.length} service images to import into Cloudinary...`);

    for (const file of files) {
      if (!file.match(/\.(jpg|jpeg|png|webp)$/i)) continue;

      const captionName = file
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

      // Check if image already exists in DB by caption or file name search
      const existingImg = await GalleryImage.findOne({ caption: captionName });
      if (existingImg) {
        console.log(`ℹ️ Gallery Image "${captionName}" already imported in DB.`);
        continue;
      }

      const filePath = path.join(servicesDir, file);
      const fileBuffer = fs.readFileSync(filePath);

      try {
        console.log(`Uploading ${file} to Cloudinary...`);
        const result = await uploadToCloudinary(fileBuffer, "kovai-safety-nets/gallery");

        await GalleryImage.create({
          imageUrl: result.secure_url,
          publicId: result.public_id,
          caption: captionName,
          uploadedAt: new Date(),
        });
        console.log(`✅ Imported & Saved to DB: ${captionName} -> ${result.secure_url}`);
      } catch (err: any) {
        console.error(`❌ Failed to upload ${file} to Cloudinary:`, err?.message || err);
      }
    }
  }

  console.log("🎉 Seeding completed successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed script error:", err);
  process.exit(1);
});
