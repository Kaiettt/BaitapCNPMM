import bcrypt from 'bcryptjs';
import UserRepository from '../repositories/UserRepository';

const salt = bcrypt.genSaltSync(10);

let hashUserPassword = (password) => {
    return new Promise(async (resolve, reject) => {
        try {
            // Using a real hash instead of the placeholder string if possible, 
            // but keeping bcrypt usage as per original logic for consistency
            let hashPassword = await bcrypt.hashSync(password, salt);
            resolve(hashPassword);
        } catch (e) {
            reject(e);
        }
    })
}

// Tạo user mới
let createNewUser = async (data) => {
    try {
        let hashPasswordFromBcrypt = await hashUserPassword(data.password)
        await UserRepository.create({
            email: data.email,
            password: hashPasswordFromBcrypt,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            phoneNumber: data.phoneNumber,
            gender: data.gender === '1' ? true : false,
            roleId: data.roleId
        })
        return 'OK create a new user successfull';
    } catch (e) {
        throw e;
    }
}

// Lấy tất cả user
let getAllUser = async () => {
    try {
        let users = await UserRepository.findAll();
        return users;
    } catch (e) {
        throw e;
    }
}

// Lấy findOne theo userId
let getUserInfoById = async (userId) => {
    try {
        let user = await UserRepository.findById(userId);
        return user || [];
    } catch (e) {
        throw e;
    }
}

// Hàm put (update)
let updateUser = async (data) => {
    try {
        await UserRepository.update(data.id, {
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address
        });
        return await UserRepository.findAll();
    } catch (e) {
        throw e;
    }
}

// Hàm xóa user
let deleteUserById = async (userId) => {
    try {
        await UserRepository.delete(userId);
    } catch (e) {
        throw e;
    }
}

module.exports = {
    createNewUser: createNewUser,
    getAllUser: getAllUser,
    getUserInfoById: getUserInfoById,
    updateUser: updateUser,
    deleteUserById: deleteUserById
}