const mongoose =require('mongoose');
const dbURL="mongodb://localhost:27017/uts_pawii_si5c";

mongoose.connect(dbURL,{});


mongoose.connection.on('Connected',()=>{
    console.log('mongoose terkoneksi ${db}');
});

mongoose.connection.on('Error',(err)=>{
    console.log('mongoose koneksi error :',err);
});

mongoose.connection.on('Disconnected',()=>{
    console.log('mongoose terputus');
});
