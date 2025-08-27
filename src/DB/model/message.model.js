import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema(
  {
    content: {
      type: String,
      minLength: 2,
      maxLength: 20000, 
      required: function () {
        // لو مفيش مرفقات، يبقى لازم يكون فيه محتوى
        return this.attachments.length ? false : true;
      },
    },
    attachments: [
      {
        secure_url: String,
        public_id: String,
      },
    ],
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      default: null
    },
  },
  {
    timestamps: true,
  }
);

export const messageModel =
  mongoose.models.Message || mongoose.model("Message", messageSchema);
