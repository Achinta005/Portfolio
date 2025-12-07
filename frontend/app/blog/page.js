import React from "react";
import BlogPage from "./Blog";
import { PortfolioApiService } from "@/services/PortfolioApiService";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export default async function BlogPostPage() {

  try {
    const blogPostData = await PortfolioApiService.fetchBlog();

    return <BlogPage blogPostData={blogPostData.data} />;
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return (
      <div className="text-center text-red-400 mt-20">
        Failed to load blog posts.
      </div>
    );
  }
}
