import { Item, IItemDocument } from '../models/item.model';
import { NotFoundError } from '../utils/errors';
import { FilterQuery, SortOrder } from 'mongoose';

interface ItemQuery {
  search?: string;
  category?: string;
  minQuantity?: string;
  maxQuantity?: string;
  minPrice?: string;
  maxPrice?: string;
  sortBy?: string;
  sortOrder?: string;
  page?: string;
  limit?: string;
}

interface PaginatedResult {
  items: IItemDocument[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

class ItemService {
  async create(itemData: Partial<IItemDocument>): Promise<IItemDocument> {
    return Item.create(itemData);
  }

  async getById(id: string): Promise<IItemDocument> {
    const item = await Item.findById(id);
    if (!item) throw new NotFoundError('Item not found');
    return item;
  }

  async getAll(query: ItemQuery): Promise<PaginatedResult> {
    const {
      search,
      category,
      minQuantity,
      maxQuantity,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = '1',
      limit = '10'
    } = query;

    const filter: FilterQuery<IItemDocument> = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) filter.category = { $regex: category, $options: 'i' };
    if (minQuantity || maxQuantity) {
      filter.quantity = {};
      if (minQuantity) filter.quantity.$gte = Number(minQuantity);
      if (maxQuantity) filter.quantity.$lte = Number(maxQuantity);
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const sort: { [key: string]: SortOrder } = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Item.find(filter).sort(sort).skip(skip).limit(limitNum),
      Item.countDocuments(filter)
    ]);

    return {
      items,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    };
  }

  async update(id: string, itemData: Partial<IItemDocument>): Promise<IItemDocument> {
    const item = await Item.findByIdAndUpdate(id, { ...itemData, updatedAt: new Date() }, { new: true, runValidators: true });
    if (!item) throw new NotFoundError('Item not found');
    return item;
  }

  async delete(id: string): Promise<void> {
    const item = await Item.findByIdAndDelete(id);
    if (!item) throw new NotFoundError('Item not found');
  }

  async getLowStock(threshold: number = 10): Promise<IItemDocument[]> {
    return Item.find({ quantity: { $lte: threshold } }).sort({ quantity: 1 });
  }
}

export default ItemService;
