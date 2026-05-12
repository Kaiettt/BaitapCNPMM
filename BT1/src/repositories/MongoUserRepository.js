import User from '../models/mongo/User';

class MongoUserRepository {
    async create(data) {
        let user = new User(data);
        return await user.save();
    }

    async findAll() {
        // Map _id to id for consistency with Sequelize
        let users = await User.find().lean();
        return users.map(user => ({ ...user, id: user._id.toString() }));
    }

    async findById(id) {
        let user = await User.findById(id).lean();
        if (user) {
            return { ...user, id: user._id.toString() };
        }
        return null;
    }

    async update(id, data) {
        return await User.findByIdAndUpdate(id, {
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address
        }, { new: true });
    }

    async delete(id) {
        return await User.findByIdAndDelete(id);
    }
}

export default MongoUserRepository;
