const User = require('../models/user');
const CRUDService = require('../services/CRUDService');

let getHomePage = async (req, res) => {
  try {
    let data = await User.find({}).lean();
    console.log('--------------------------------');
    console.log(data);
    console.log('--------------------------------');
    return res.render('homepage.ejs', {
      data: JSON.stringify(data)
    });
  } catch (e) {
    console.log(e);
  }
};

let getAboutPage = (req, res) => {
  return res.render('test/about.ejs');
};

let getCRUD = (req, res) => {
  return res.render('crud.ejs');
};

let getFindAllCrud = async (req, res) => {
  let data = await CRUDService.getAllUser();
  return res.render('users/findAllUser.ejs', {
    datalist: data
  });
};

let postCRUD = async (req, res) => {
  let message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send('Post to CRUD server');
};

// hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) { // check Id
    let userData = await CRUDService.getUserInfoById(userId);
    
    // console.log('--------------------------------');
    // console.log(userData);
    // console.log('--------------------------------');
    
    return res.render('users/editUser.ejs', {
      data: userData
    });
  } else {
    return res.send('không lấy được id');
  }
  // console.log(req.query.id);
};

let putCRUD = async (req, res) => {
  let data = req.body;
  let data1 = await CRUDService.updateUser(data); // update rồi hiển thị lại danh sách user
  // let data1 = await CRUDService.getAllUser(); // hiển thị danh sách user
  return res.render('users/findAllUser.ejs', {
    datalist: data1
  });
  // return res.send('update thành công');
};

let deleteCRUD = async (req, res) => {
  let id = req.query.id; // vì trên view ?id=1
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!!!!!!!!!!!!');
  } else {
    return res.send('Not find user');
  }
};

// export ra object
module.exports = {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllCrud: getFindAllCrud,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD
};