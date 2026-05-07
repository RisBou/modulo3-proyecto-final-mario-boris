import CategoryModel from "./category.model.js";

export default class CategoryMongoRepository {
  async save(categoryEntity) {
    const category = new CategoryModel({
      name: categoryEntity.name,
      description: categoryEntity.description,
      userId: categoryEntity.userId,
    });
    const savedCategory = await category.save();
    return savedCategory.toObject();
  }

  async findByUserId(userId) {
    return await CategoryModel.find({ userId });
  }
}
