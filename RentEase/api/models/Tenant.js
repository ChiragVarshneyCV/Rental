// const mongoose = require("mongoose");
// // const {Schema}= mongoose;
// const TenantSchema = new mongoose.Schema({
//     name: String,
//     email: {type:String, unique:true},
//     password: String,
//     address: String,
//     phone_no: Number,
//     }, {collection: 'Tenant'});

 
// module.exports = mongoose.model('Tenant', TenantSchema);

const mongoose = require("mongoose");

const TenantSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    address: String,
    phone_no: {
        type: String,
        required: true
    }
}, { collection: 'Tenant' });

module.exports = mongoose.models.Tenant || mongoose.model('Tenant', TenantSchema);

