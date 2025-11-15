var Article = require("../models/articles");

const create = async (req, res) => {
    try {
        const article = new Article(req.body);
        await article.save();
        res.status(201).json({
            status: true,
            message: "Artikel berhasil dibuat",
            data: article
        });
    } catch (err) {
        res.status(400).json({
            status: false,
            message: "Gagal membuat artikel",
            error: err.message
        });
    }
};

const all = async (req, res) => {
    try {
        const article = await Article.find({});
        res.status(200).json({
            status: true,
            message: "Data artikel berhasil diambil",
            data: article
        });
    } catch (err) {
        res.status(500).json({
            status: false,
            message: "Gagal memuat data artikel",
            error: err.message
        });
    }
};

const detail = async (req, res) => {
    try {
        const articleId = req.params.id;
        const article = await Article.findById(articleId);
        if (!article) {
            return res.status(404).json({
                status: false,
                message: "Artikel tidak ditemukan"
            });
        }
        
        res.status(200).json({
            status: true,
            message: "Detail artikel berhasil diambil",
            data: article
        });
    } catch (err) {
        res.status(500).json({
            status: false,
            message: "Gagal memuat detail artikel",
            error: err.message
        });
    }
};

module.exports = { create, all, detail };