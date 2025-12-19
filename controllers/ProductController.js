const { Product, Category } = require("../models");

// HOME
exports.showHome = async (req, res) => {
  const products = await Product.findAll({ include: Category });
  res.render("home", { products });
};


// ADD PAGE
exports.showAdd = async (req, res) => {
  const categories = await Category.findAll();
  res.render("add", { categories });
};


// ADD POST
exports.addProduct = async (req, res) => {
  const { name, price, rating, popularity, image, categoryId } = req.body;
  await Product.create({
    name,
    price,
    rating,
    popularity,
    image,
    CategoryId: categoryId 
  });
  res.redirect("/");
};

// RANKING
exports.showRanking = async (req, res) => {
  const products = await Product.findAll({ include: Category }); 
  const scored = products
    .map(p => {
      const normalizedPrice = 1000000 / p.price;
      const score = p.rating * 0.5 + p.popularity * 0.3 + normalizedPrice * 0.2;
      return { ...p.dataValues, score: score.toFixed(2) };
    })
    .sort((a, b) => b.score - a.score);

  res.render("ranking", { products: scored });
};


// ABOUT
exports.showAbout = (req, res) => res.render("about");

// DELETE PRODUK
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.destroy({ where: { id } });
    console.log("✅ Produk dihapus:", id);
    res.redirect("/");
  } catch (err) {
    console.error("❌ Gagal hapus produk:", err);
    res.status(500).send("Terjadi kesalahan saat menghapus produk");
  }
};

// SHOW EDIT PAGE
exports.showEdit = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.redirect("/");

    // ambil semua kategori untuk dropdown
    const categories = await Category.findAll();

    res.render("edit", { product, categories });
  } catch (err) {
    console.error("❌ Gagal membuka halaman edit:", err);
    res.status(500).send("Terjadi kesalahan saat membuka halaman edit");
  }
};


// UPDATE PRODUK
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, rating, popularity, image, categoryId } = req.body;
    await Product.update(
      { name, price, rating, popularity, image, CategoryId: categoryId },
      { where: { id } }
    );
    console.log(`✅ Produk ${id} berhasil diupdate`);
    res.redirect("/");
  } catch (err) {
    console.error("❌ Gagal update produk:", err);
    res.status(500).send("Terjadi kesalahan saat update produk");
  }
};
