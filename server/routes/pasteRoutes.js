import express from "express";
import mongoose from "mongoose";
import Paste from "../models/Paste.js";

const router = express.Router();

// Memory store fallback if DB is not connected
let memoryPastes = [];

const isDbConnected = () => mongoose.connection.readyState === 1;

// GET /api/pastes - Fetch all pastes with search
router.get("/", async (req, res) => {
  try {
    const { search, tag, language } = req.query;

    if (isDbConnected()) {
      let query = {};

      if (search) {
        query.$or = [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } },
        ];
      }

      if (tag) {
        query.tags = tag;
      }

      if (language) {
        query.language = language;
      }

      const pastes = await Paste.find(query).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: pastes });
    } else {
      let results = [...memoryPastes];
      if (search) {
        const s = search.toLowerCase();
        results = results.filter(
          (p) =>
            p.title?.toLowerCase().includes(s) ||
            p.content?.toLowerCase().includes(s)
        );
      }
      return res.status(200).json({ success: true, data: results });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/pastes/:id - Fetch single paste and increment views
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let paste;
      if (mongoose.Types.ObjectId.isValid(id)) {
        paste = await Paste.findByIdAndUpdate(
          id,
          { $inc: { views: 1 } },
          { new: true }
        );
      } else {
        paste = await Paste.findOneAndUpdate(
          { customId: id },
          { $inc: { views: 1 } },
          { new: true }
        );
      }

      if (!paste) {
        return res
          .status(404)
          .json({ success: false, message: "Paste not found" });
      }

      return res.status(200).json({ success: true, data: paste });
    } else {
      const paste = memoryPastes.find((p) => p._id === id || p.customId === id);
      if (!paste) {
        return res
          .status(404)
          .json({ success: false, message: "Paste not found" });
      }
      paste.views = (paste.views || 0) + 1;
      return res.status(200).json({ success: true, data: paste });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/pastes - Create a paste
router.post("/", async (req, res) => {
  try {
    const { title, content, language, tags, isPrivate, _id } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ success: false, message: "Title and content are required" });
    }

    if (isDbConnected()) {
      const newPaste = await Paste.create({
        title,
        content,
        language: language || "javascript",
        tags: Array.isArray(tags) ? tags : [],
        isPrivate: !!isPrivate,
        customId: _id || Date.now().toString(36),
      });

      return res.status(201).json({ success: true, data: newPaste });
    } else {
      const newPaste = {
        _id: _id || Date.now().toString(36),
        title,
        content,
        language: language || "javascript",
        tags: Array.isArray(tags) ? tags : [],
        isPrivate: !!isPrivate,
        views: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      memoryPastes.unshift(newPaste);
      return res.status(201).json({ success: true, data: newPaste });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/pastes/:id - Update paste
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, language, tags, isPrivate } = req.body;

    if (isDbConnected()) {
      let updatedPaste;
      const updateData = {
        title,
        content,
        language,
        tags,
        isPrivate,
      };

      if (mongoose.Types.ObjectId.isValid(id)) {
        updatedPaste = await Paste.findByIdAndUpdate(id, updateData, {
          new: true,
          runValidators: true,
        });
      } else {
        updatedPaste = await Paste.findOneAndUpdate(
          { customId: id },
          updateData,
          { new: true, runValidators: true }
        );
      }

      if (!updatedPaste) {
        return res
          .status(404)
          .json({ success: false, message: "Paste not found to update" });
      }

      return res.status(200).json({ success: true, data: updatedPaste });
    } else {
      const index = memoryPastes.findIndex(
        (p) => p._id === id || p.customId === id
      );
      if (index === -1) {
        return res
          .status(404)
          .json({ success: false, message: "Paste not found to update" });
      }
      memoryPastes[index] = {
        ...memoryPastes[index],
        title: title !== undefined ? title : memoryPastes[index].title,
        content: content !== undefined ? content : memoryPastes[index].content,
        language: language || memoryPastes[index].language,
        tags: tags || memoryPastes[index].tags,
        isPrivate: isPrivate !== undefined ? isPrivate : memoryPastes[index].isPrivate,
        updatedAt: new Date().toISOString(),
      };
      return res.status(200).json({ success: true, data: memoryPastes[index] });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/pastes/:id - Delete paste
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let deletedPaste;
      if (mongoose.Types.ObjectId.isValid(id)) {
        deletedPaste = await Paste.findByIdAndDelete(id);
      } else {
        deletedPaste = await Paste.findOneAndDelete({ customId: id });
      }

      if (!deletedPaste) {
        return res
          .status(404)
          .json({ success: false, message: "Paste not found" });
      }

      return res.status(200).json({
        success: true,
        message: "Paste deleted successfully",
        id,
      });
    } else {
      const index = memoryPastes.findIndex(
        (p) => p._id === id || p.customId === id
      );
      if (index === -1) {
        return res
          .status(404)
          .json({ success: false, message: "Paste not found" });
      }
      memoryPastes.splice(index, 1);
      return res.status(200).json({
        success: true,
        message: "Paste deleted successfully",
        id,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/pastes - Delete/Reset all pastes
router.delete("/", async (req, res) => {
  try {
    if (isDbConnected()) {
      await Paste.deleteMany({});
    }
    memoryPastes = [];
    return res
      .status(200)
      .json({ success: true, message: "All pastes cleared successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
