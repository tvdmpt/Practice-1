// Исходные данные
const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

// Задание 1. Фильтрация пользователей
function getActiveUsers(usersArray) {
  return usersArray.filter(user => user.isActive);
}

// Задание 2. Получение имён пользователей
const getUserNames = (usersArray) => usersArray.map(user => user.name);

// Задание 3. Поиск пользователя
function findUserById(usersArray, id) {
  const user = usersArray.find(user => user.id === id);
  return user || null;
}

// Задание 4. Подсчёт статистики
function getUsersStatistics(usersArray) {
  const activeUsers = usersArray.filter(user => user.isActive);
  return {
    total: usersArray.length,
    active: activeUsers.length,
    inactive: usersArray.length - activeUsers.length
  };
}

// Задание 5. Средний возраст
function getAverageAge(usersArray) {
  if (usersArray.length === 0) return 0;
  const totalAge = usersArray.reduce((sum, user) => sum + user.age, 0);
  return totalAge / usersArray.length;
}

// Задание 6. Группировка пользователей по городу
function groupUsersByCity(usersArray) {
  return usersArray.reduce((result, user) => {
    const city = user.city;
    if (!result[city]) {
      result[city] = [];
    }
    result[city].push(user);
    return result;
  }, {});
}

// Проверка функций
console.log("1. Активные пользователи:", getActiveUsers(users));
console.log("2. Имена пользователей:", getUserNames(users));
console.log("3. Пользователь с id 3:", findUserById(users, 3));
console.log("3. Пользователь с id 99:", findUserById(users, 99));
console.log("4. Статистика пользователей:", getUsersStatistics(users));
console.log("5. Средний возраст:", getAverageAge(users));
console.log("6. Группировка по городам:", groupUsersByCity(users));

// Дополнительные примеры использования
console.log("\nДополнительные примеры");
const activeUsers = getActiveUsers(users);
console.log("Активных пользователей:", activeUsers.length);

const averageAge = getAverageAge(users);
console.log("Средний возраст всех пользователей:", averageAge.toFixed(2));

const moscowUsers = groupUsersByCity(users)["Moscow"];
console.log("Пользователи из Москвы:", moscowUsers);