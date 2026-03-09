import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  deleteProduct,
  login,
  logout,
  setCategoryFilter,
  updateProduct
} from "./store/actions";

const categories = [
  { key: "all", label: "Главная" },
  { key: "ram", label: "Оперативная память" },
  { key: "gpu", label: "Видеокарта" },
  { key: "laptop", label: "Ноутбуки" }
];

const emptyForm = {
  title: "",
  description: "",
  price: "",
  category: "ram"
};

const categoryNames = {
  ram: "Оперативная память",
  gpu: "Видеокарта",
  laptop: "Ноутбук"
};

const demoAuth = {
  username: "admin",
  password: "1234"
};

export default function App() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const activeCategory = useSelector((state) => state.filter.activeCategory);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const username = useSelector((state) => state.auth.username);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [authForm, setAuthForm] = useState({ username: "", password: "" });
  const [authError, setAuthError] = useState("");

  const visibleProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((item) => item.category === activeCategory);
  }, [products, activeCategory]);

  const handleInput = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAuthInput = (event) => {
    const { name, value } = event.target;
    setAuthForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (event) => {
    event.preventDefault();

    const normalizedUser = authForm.username.trim();
    const normalizedPassword = authForm.password.trim();

    if (
      normalizedUser === demoAuth.username &&
      normalizedPassword === demoAuth.password
    ) {
      dispatch(login(normalizedUser));
      setAuthError("");
      setAuthForm({ username: "", password: "" });
      return;
    }

    setAuthError("Неверный логин или пароль.");
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category
    };

    if (!payload.title || !payload.description || !payload.price) return;

    if (editingId) {
      dispatch(updateProduct({ id: editingId, ...payload }));
    } else {
      dispatch(addProduct(payload));
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setForm({
      title: product.title,
      description: product.description,
      price: String(product.price),
      category: product.category
    });
    setEditingId(product.id);
  };

  const handleDuplicate = (product) => {
    dispatch(
      addProduct({
        title: `${product.title} (копия)`,
        description: product.description,
        price: product.price,
        category: product.category
      })
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="page authPage">
        <section className="panel authPanel">
          <h1>Вход в демо-магазин</h1>
          <form className="form" onSubmit={handleLogin}>
            <input
              name="username"
              value={authForm.username}
              onChange={handleAuthInput}
              placeholder="Логин"
              required
            />
            <input
              name="password"
              type="password"
              value={authForm.password}
              onChange={handleAuthInput}
              placeholder="Пароль"
              required
            />
            {authError && <p className="error">{authError}</p>}
            <button type="submit">Войти</button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Computer Store Demo</h1>
        <div className="headerRight">
          <nav className="tabs">
            {categories.map((category) => (
              <button
                key={category.key}
                className={activeCategory === category.key ? "tab active" : "tab"}
                onClick={() => dispatch(setCategoryFilter(category.key))}
              >
                {category.label}
              </button>
            ))}
          </nav>
          <div className="userBlock">
            <span>{username}</span>
            <button className="ghost" onClick={() => dispatch(logout())}>
              Выйти
            </button>
          </div>
        </div>
      </header>

      <main className="content">
        <section className="panel">
          <h2>{editingId ? "Редактировать товар" : "Добавить товар"}</h2>
          <form className="form" onSubmit={handleSubmit}>
            <input
              name="title"
              value={form.title}
              onChange={handleInput}
              placeholder="Название"
              required
            />
            <input
              name="description"
              value={form.description}
              onChange={handleInput}
              placeholder="Описание"
              required
            />
            <input
              name="price"
              value={form.price}
              onChange={handleInput}
              type="number"
              min="1"
              placeholder="Цена (USD)"
              required
            />
            <select name="category" value={form.category} onChange={handleInput}>
              <option value="ram">Оперативная память</option>
              <option value="gpu">Видеокарта</option>
              <option value="laptop">Ноутбук</option>
            </select>
            <div className="formButtons">
              <button type="submit">{editingId ? "Сохранить" : "Добавить"}</button>
              {editingId && (
                <button type="button" className="ghost" onClick={resetForm}>
                  Отмена
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="grid">
          {visibleProducts.length === 0 && (
            <p className="empty">В этом разделе пока нет товаров.</p>
          )}
          {visibleProducts.map((product) => (
            <article key={product.id} className="card">
              <div className="cardTop">
                <h3>{product.title}</h3>
                <span>{categoryNames[product.category]}</span>
              </div>
              <p>{product.description}</p>
              <strong>${product.price}</strong>
              <div className="cardButtons">
                <button onClick={() => handleDuplicate(product)}>Добавить</button>
                <button onClick={() => handleEdit(product)}>Редактировать</button>
                <button
                  className="danger"
                  onClick={() => dispatch(deleteProduct(product.id))}
                >
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
