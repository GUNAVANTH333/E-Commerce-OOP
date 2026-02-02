import mongoose, { Schema, Document } from 'mongoose';

export interface IItemDocument extends Document {
  name: string;
  description: string;
  quantity: number;
  price: number;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

const ItemSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

ItemSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

ItemSchema.index({ name: 'text', description: 'text', category: 'text' });

export const Item = mongoose.model<IItemDocument>('Item', ItemSchema);
