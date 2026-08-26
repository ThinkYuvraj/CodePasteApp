import mongoose from "mongoose";

const pasteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    language: {
      type: String,
      default: "javascript",
    },
    tags: {
      type: [String],
      default: [],
    },
    views: {
      type: Number,
      default: 0,
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    customId: {
      type: String,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Map customId or _id to virtual / return payload
pasteSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    ret._id = ret._id.toString();
    return ret;
  },
});

const Paste = mongoose.models.Paste || mongoose.model("Paste", pasteSchema);

export default Paste;
