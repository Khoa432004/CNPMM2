const bcrypt = require('bcryptjs'); // import thư viện bcryptjs
const User = require('../models/user'); // Mongoose model

const salt = bcrypt.genSaltSync(10); // thuật toán hash password

// Hàm hash password
let hashUserPassword = (password) => {
  // dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
  return new Promise(async (resolve, reject) => {
    try {
      let hashPassword = bcrypt.hashSync(password, salt);
      resolve(hashPassword);
    } catch (e) {
      reject(e);
    }
  });
};

// Hàm tạo user với tham số data
let createNewUser = async (data) => {
  // dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
  return new Promise(async (resolve, reject) => {
    try {
      // Hash password trước khi lưu
      let hashPasswordFromBcrypt = await hashUserPassword(data.password);
      
      // Tạo user mới trong database
      await User.create({
        email: data.email,
        password: hashPasswordFromBcrypt,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender === '1' ? true : false,
        image: data.image,
        roleId: data.roleId,
        positionId: data.positionId
      });
      
      resolve('OK create a new user successfull');
      
      // console.log('data from service');
      // console.log(data); // log dữ liệu từ biến data
      // console.log(hashPasswordFromBcrypt);
    } catch (e) {
      reject(e);
    }
  });
};

// lấy tất cả findAll CRUD
let getAllUser = () => {
  // dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
  return new Promise(async (resolve, reject) => {
    try {
      let users = await User.find({}).lean();
      resolve(users); // hàm trả về kết quả
    } catch (e) {
      reject(e);
    }
  });
};

// lấy findOne CRUD
let getUserInfoById = (userId) => {
  // dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
  return new Promise(async (resolve, reject) => {
    try {
      let user = await User.findById(userId).lean();
      
      if (user) {
        resolve(user); // hàm trả về kết quả
      } else {
        resolve([]); // hàm trả về kết quả rỗng
      }
    } catch (e) {
      reject(e);
    }
  });
};

// hàm put CRUD
let updateUser = (data) => {
  // dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
  return new Promise(async (resolve, reject) => {
    try {
      let user = await User.findById(data.id);
      
      if (user) {
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;
        await user.save();
        
        // lấy danh sách user
        let allusers = await User.find({}).lean();
        resolve(allusers);
      } else {
        resolve(); // hàm trả về kết quả rỗng
      }
    } catch (e) {
      reject(e);
    }
  });
};

// hàm xóa user
let deleteUserById = (userId) => {
  // dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
  return new Promise(async (resolve, reject) => {
    try {
      const result = await User.findByIdAndDelete(userId);
      resolve(result || undefined);
    } catch (e) {
      reject(e);
    }
  });
};

module.exports = {
  createNewUser: createNewUser,
  getAllUser: getAllUser,
  getUserInfoById: getUserInfoById,
  updateUser: updateUser,
  deleteUserById: deleteUserById
};