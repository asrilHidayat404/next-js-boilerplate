"use client";

import React, { useState, useRef } from "react";
import axios from "axios";
import { Input } from "@/views/components/ui/input";
import { Button } from "@/views/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const Post = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const imageInput = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) setImagePreview(ev.target.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return alert("Title & content required");
    
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (imageInput.current?.files?.[0]) {
      formData.append("image", imageInput.current.files[0]);
    }

    try {
      setSaving(true);
      const res = await axios.post("/api/post", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.status === 200) {
        alert("Article uploaded!");
        setTitle("");
        setContent("");
        setImagePreview(null);
        if (imageInput.current) imageInput.current.value = "";
      }
    } catch (err) {
      console.error(err);
      alert("Failed to upload article");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Upload Article</h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          required
        />

        <div className="flex flex-col gap-2">
          <input
            type="file"
            ref={imageInput}
            accept="image/*"
            onChange={handleImageChange}
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="h-40 w-auto object-cover border rounded"
            />
          )}
        </div>

        <Button type="submit" disabled={saving}>
          {saving ? "Uploading..." : "Upload Article"}
        </Button>
      </form>
    </div>
  );
};

export default Post;
