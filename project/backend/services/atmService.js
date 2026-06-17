const Account = require("../models/accountModel");
const getBalance = async (accountNumber) => {
    const account = await Account.findOne({ accountNumber });
};

module.exports = {
    getBalance,
};