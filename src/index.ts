// Крок 1: Типи товарів
type BaseProduct = {
    id: number;
    name: string;
    price: number;
};

type Electronics = BaseProduct & {
    category: 'electronics';
    warranty: number; // місяці гарантії
};

type Clothing = BaseProduct & {
    category: 'clothing';
    size: string; // розмір
    material: string; // матеріал
};

type Book = BaseProduct & {
    category: 'book';
    author: string;
    pages: number;
};

// Крок 2: Функції для пошуку та фільтрації товарів

/**
 * Знаходить товар за id
 * @param products масив товарів
 * @param id id товару для пошуку
 * @returns знайдений товар або undefined
 */
const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
    return products.find(product => product.id === id);
};

/**
 * Фільтрує товари за максимальною ціною
 * @param products масив товарів
 * @param maxPrice максимальна ціна
 * @returns масив товарів, ціна яких <= maxPrice
 */
const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
    return products.filter(product => product.price <= maxPrice);
};

// Крок 3: Кошик

type CartItem<T> = {
    product: T;
    quantity: number;
};

/**
 * Додає товар у кошик
 * @param cart масив CartItem
 * @param product товар для додавання
 * @param quantity кількість
 * @returns новий масив CartItem з доданим товаром
 */
const addToCart = <T extends BaseProduct>(
    cart: CartItem<T>[],
    product: T | undefined,
    quantity: number
): CartItem<T>[] => {
    if (!product || quantity <= 0) return cart;

    const existingItemIndex = cart.findIndex(item => item.product.id === product.id);

    if (existingItemIndex >= 0) {
        // Якщо товар вже в кошику, збільшуємо кількість
        const updatedCart = [...cart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
    } else {
        return [...cart, { product, quantity }];
    }
};

/**
 * Підраховує загальну вартість кошика
 * @param cart масив CartItem
 * @returns загальна сума
 */
const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
};

// Крок 4: Тестові дані та демонстрація

const electronics: Electronics[] = [
    { id: 1, name: "Телефон", price: 10000, category: 'electronics', warranty: 24 },
    { id: 2, name: "Ноутбук", price: 40000, category: 'electronics', warranty: 12 },
];

const clothing: Clothing[] = [
    { id: 3, name: "Футболка", price: 500, category: 'clothing', size: 'M', material: 'cotton' },
    { id: 4, name: "Штани", price: 1200, category: 'clothing', size: 'L', material: 'denim' },
];

const books: Book[] = [
    { id: 5, name: "TypeScript Handbook", price: 800, category: 'book', author: "Microsoft", pages: 250 },
];

// Використання функцій
const phone = findProduct(electronics, 1);
let cart: CartItem<BaseProduct>[] = [];
cart = addToCart(cart, phone, 1);
cart = addToCart(cart, findProduct(clothing, 3), 2);

const total = calculateTotal(cart);

console.log("Кошик:", cart);
console.log("Загальна вартість:", total);

// Приклад фільтрації
const affordableElectronics = filterByPrice(electronics, 15000);
console.log("Доступна електроніка:", affordableElectronics);
