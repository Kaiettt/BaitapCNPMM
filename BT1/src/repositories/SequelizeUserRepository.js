import db from '../models/index';

class SequelizeUserRepository {
    async create(data) {
        return await db.User.create(data);
    }

    async findAll() {
        return await db.User.findAll({ raw: true });
    }

    async findById(id) {
        return await db.User.findOne({
            where: { id: id },
            raw: true
        });
    }

    async update(id, data) {
        let user = await db.User.findOne({
            where: { id: id }
        });
        if (user) {
            user.firstName = data.firstName;
            user.lastName = data.lastName;
            user.address = data.address;
            await user.save();
            return user;
        }
        return null;
    }

    async delete(id) {
        let user = await db.User.findOne({
            where: { id: id }
        });
        if (user) {
            return await user.destroy();
        }
        return null;
    }
}

export default SequelizeUserRepository;
