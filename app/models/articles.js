const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Nama judul harus diisi"],
        unique: true,
        minLength: [100, 'Minimal 100 huruf'],
        maxLength: [250, "Maximal 250 huruf"]
    },
    description: {
        type: String,
        required: [true, "Deskripsi harus diisi"],
        maxLength: [300, "Maximal 300 huruf"]
    },
    content: {
        type: String,
        required: [true, "Konten harus diisi"]
    },
    published: {
        type: Boolean,
        default: false
    },
    author: {
        type: String,
        required: [true, "Nama penulis harus diisi"],
        default: "Moderator"
    },
    total_read: {
        type: Number,
        default: 0,
        min: [0, "Total read tidak boleh kurang dari 0"]
    },
    category: {
        type: String,
        required: [true, "Kategori harus diisi"],
        enum: ["Teknologi", "Gaya Hidup", "Berita", "Olahraga", "Edukasi"]
    }
});

module.exports = mongoose.model('Article', ArticleSchema);