Области хранения данных:

- база данных на json-server
- BFF
- store редакс стор

Сущности приложения:

- Пользователь: БД ( список пользователей ), BFF ( сессия текущего пользователя ), store ( для отображения в браузере )
- Роль пользователя: БД ( список ролей ), BFF ( сессия пользователя с ролью ), store ( использование на клиенте )
- Товар: БД ( список товаров ), store ( отображение в браузере )
- Категория товара: БД ( список категорий товаров ), store ( отображение в браузере )
- Заказ: БД ( Список заказов ), store ( отображение в браузере )
- Элемент заказа: БД ( Список элементов заказов ), store ( отображение в браузере )
- Отзыв: БД ( список отзывов ), store ( отображение в браузере )

Таблицы БД:

- Пользователи - users: {
  "id": "number",
  "login": "string",
  "password": "string",
  "registeredAt": "string (ISO date)",
  "roleId": "number"
  }

- Роли - roles: {
  "id": "number",
  "name": "string (e.g., 'admin', 'customer')"
  }

- Товар - products: {
  "id": "number",
  "title": "string",
  "description": "string",
  "price": "number",
  "imageUrl": "string",
  "categoryId": "number",
  "material": "string (e.g., 'gold', 'silver')",
  "weight": "number",
  "inStock": "boolean",
  "createdAt": "string (ISO date)"
  }

- Категории товара - categories: {
  "id": "number",
  "name": "string (e.g., 'rings', 'earrings')"
  }

- Заказ - orders: {
  "id": "number",
  "userId": "number",
  "status": "string (e.g., 'pending', 'completed')",
  "totalAmount": "number",
  "createdAt": "string (ISO date)"
  }

- Элементы заказа - orderItems: {
  "id": "number",
  "orderId": "number",
  "productId": "number",
  "quantity": "number",
  "price": "number"
  }

- Отзывы - reviews: {
  "id": "number",
  "userId": "number",
  "productId": "number",
  "rating": "number (1-5)",
  "content": "string",
  "createdAt": "string (ISO date)"
  }

Схема состояния на BFF:

- Сессия текущего пользователя: {
  "login": "string",
  "role": "string",
  "password": "string"
  }

Схема для redux store ( на клиенте ):

- user: {
  "id": "number",
  "login": "string",
  "role": "string"
  }

- products: массив product: {
  "id": "number",
  "title": "string",
  "price": "number",
  "imageUrl": "string",
  "category": "string",
  "material": "string",
  "inStock": "boolean",
  "rating": "number (average from reviews)"
  }

- product: {
  "id": "number",
  "title": "string",
  "description": "string",
  "price": "number",
  "imageUrl": "string",
  "category": "string",
  "material": "string",
  "weight": "number",
  "inStock": "boolean",
  "reviews": "array<{ id: number, user: string, rating: number, content: string, createdAt: string }>"
  }

-categories: {
"id": "number",
"name": "string"
}

-cart: {
"items": "array<{ productId: number, quantity: number, price: number }>",
"totalAmount": "number"
}

-orders: {
"id": "number",
"status": "string",
"totalAmount": "number",
"createdAt": "string",
"items": "array<{ productId: number, title: string, quantity: number, price: number }>"
}
