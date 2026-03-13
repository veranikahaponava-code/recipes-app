import { useState } from 'react';
import { Search, Heart, ChefHat, Coffee, UtensilsCrossed, Salad, Cake, Cookie } from 'lucide-react';
import { motion } from 'motion/react';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import AboutPage from './components/AboutPage';
import BlogPage from './components/BlogPage';

export interface Recipe {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  time: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rating: number;
  ingredients: string[];
  instructions: string[];
  isFavorite?: boolean;
}

const recipes: Recipe[] = [
  {
    id: 1,
    title: 'Овощной салат с киноа',
    description: 'Свежий и питательный салат без глютена с киноа и овощами',
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Салаты',
    time: 20,
    servings: 4,
    difficulty: 'Easy',
    rating: 4.8,
    ingredients: [
      '200г киноа',
      '1 огурец',
      '2 помидора',
      'Красный лук',
      'Оливковое масло',
      'Лимонный сок',
      'Соль и перец'
    ],
    instructions: [
      'Отварите киноа согласно инструкции',
      'Нарежьте овощи кубиками',
      'Смешайте все ингредиенты',
      'Заправьте оливковым маслом и лимонным соком',
      'Подавайте охлажденным'
    ]
  },
  {
    id: 2,
    title: 'Курица на сковороде с овощами',
    description: 'Сочная курица с овощами - идеальный ужин без глютена',
    image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Основные блюда',
    time: 35,
    servings: 3,
    difficulty: 'Medium',
    rating: 4.9,
    ingredients: [
      '500г куриного филе',
      'Брокколи',
      'Морковь',
      'Чеснок',
      'Специи по вкусу',
      'Оливковое масло'
    ],
    instructions: [
      'Нарежьте курицу кусочками',
      'Обжарьте курицу до золотистой корочки',
      'Добавьте овощи и чеснок',
      'Тушите до готовности',
      'Подавайте горячим'
    ]
  },
  {
    id: 3,
    title: 'Азиатская лапша с овощами',
    description: 'Рисовая лапша с яркими овощами в азиатском стиле',
    image: 'https://images.unsplash.com/photo-1505253668822-42074d58a7c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Основные блюда',
    time: 25,
    servings: 2,
    difficulty: 'Easy',
    rating: 4.7,
    ingredients: [
      'Рисовая лапша',
      'Болгарский перец',
      'Морковь',
      'Соевый соус (без глютена)',
      'Кунжутное масло',
      'Зеленый лук'
    ],
    instructions: [
      'Отварите рисовую лапшу',
      'Обжарьте овощи на сильном огне',
      'Добавьте лапшу к овощам',
      'Заправьте соусом',
      'Посыпьте зеленым луком'
    ]
  },
  {
    id: 4,
    title: 'Йогуртовый парфе с ягодами',
    description: 'Легкий и вкусный десерт с йогуртом и свежими ягодами',
    image: 'https://images.unsplash.com/photo-1515544645059-de313dd20a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Десерты',
    time: 10,
    servings: 2,
    difficulty: 'Easy',
    rating: 4.6,
    ingredients: [
      'Греческий йогурт',
      'Свежие ягоды',
      'Мед',
      'Безглютеновая гранола',
      'Мята для украшения'
    ],
    instructions: [
      'Выложите слой йогурта в стакан',
      'Добавьте слой ягод',
      'Повторите слои',
      'Полейте медом',
      'Украсьте мятой'
    ]
  },
  {
    id: 5,
    title: 'Энергетические шарики с финиками',
    description: 'Полезный перекус без глютена с арахисовым маслом',
    image: 'https://images.unsplash.com/photo-1766068581429-8499f1afdd50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Закуски',
    time: 15,
    servings: 12,
    difficulty: 'Easy',
    rating: 4.9,
    ingredients: [
      'Финики',
      'Арахисовое масло',
      'Овсяные хлопья (без глютена)',
      'Какао порошок',
      'Кокосовая стружка'
    ],
    instructions: [
      'Измельчите финики в блендере',
      'Добавьте остальные ингредиенты',
      'Сформируйте шарики',
      'Обваляйте в кокосовой стружке',
      'Охладите в холодильнике'
    ]
  },
  {
    id: 6,
    title: 'Безглютеновая пицца',
    description: 'Хрустящая пицца на безглютеновом тесте',
    image: 'https://images.unsplash.com/photo-1559183533-ee5f4826d3db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Основные блюда',
    time: 45,
    servings: 4,
    difficulty: 'Medium',
    rating: 4.8,
    ingredients: [
      'Безглютеновая мука',
      'Томатный соус',
      'Моцарелла',
      'Оливки',
      'Базилик',
      'Оливковое масло'
    ],
    instructions: [
      'Приготовьте тесто из безглютеновой муки',
      'Раскатайте тонко',
      'Смажьте томатным соусом',
      'Добавьте начинку',
      'Выпекайте при 220°C 20 минут'
    ]
  },
  {
    id: 7,
    title: 'Панкейки с бананом',
    description: 'Пышные безглютеновые панкейки на завтрак',
    image: 'https://images.unsplash.com/photo-1759572230252-454d1ad18e93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Завтраки',
    time: 20,
    servings: 3,
    difficulty: 'Easy',
    rating: 4.7,
    ingredients: [
      'Безглютеновая мука',
      'Бананы',
      'Яйца',
      'Молоко',
      'Разрыхлитель',
      'Кленовый сироп'
    ],
    instructions: [
      'Смешайте сухие ингредиенты',
      'Добавьте яйца и молоко',
      'Нарежьте банан',
      'Жарьте на сковороде',
      'Подавайте с сиропом'
    ]
  },
  {
    id: 8,
    title: 'Паста с песто',
    description: 'Безглютеновая паста с домашним соусом песто',
    image: 'https://images.unsplash.com/photo-1564947310108-cdfbe8834f0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Основные блюда',
    time: 25,
    servings: 4,
    difficulty: 'Easy',
    rating: 4.9,
    ingredients: [
      'Безглютеновая паста',
      'Базилик',
      'Кедровые орехи',
      'Пармезан',
      'Чеснок',
      'Оливковое масло'
    ],
    instructions: [
      'Отварите пасту',
      'Приготовьте песто в блендере',
      'Смешайте пасту с песто',
      'Подавайте с пармезаном',
      'Украсьте базиликом'
    ]
  }
];

const categories = [
  { name: 'Все рецепты', icon: ChefHat, color: 'from-purple-500 to-pink-500' },
  { name: 'Завтраки', icon: Coffee, color: 'from-orange-500 to-red-500' },
  { name: 'Основные блюда', icon: UtensilsCrossed, color: 'from-blue-500 to-cyan-500' },
  { name: 'Салаты', icon: Salad, color: 'from-green-500 to-emerald-500' },
  { name: 'Десерты', icon: Cake, color: 'from-pink-500 to-rose-500' },
  { name: 'Закуски', icon: Cookie, color: 'from-yellow-500 to-orange-500' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'recipes' | 'about' | 'blog'>('recipes');
  const [selectedCategory, setSelectedCategory] = useState('Все рецепты');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'Все рецепты' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorites = !showFavoritesOnly || favorites.includes(recipe.id);
    return matchesCategory && matchesSearch && matchesFavorites;
  });

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  if (selectedRecipe) {
    return (
      <RecipeDetail
        recipe={selectedRecipe}
        isFavorite={favorites.includes(selectedRecipe.id)}
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedRecipe(null)}
      />
    );
  }

  // Render different pages based on currentPage
  let pageContent;
  if (currentPage === 'about') {
    pageContent = <AboutPage />;
  } else if (currentPage === 'blog') {
    pageContent = <BlogPage />;
  } else {
    // Recipes page content
    pageContent = (
      <>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white py-20">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Вкусные рецепты <br />без глютена
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                Здоровое питание может быть вкусным
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Найти рецепт..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Категории
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, index) => {
                const Icon = category.icon;
                const isSelected = selectedCategory === category.name;
                return (
                  <motion.button
                    key={category.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`relative p-6 rounded-2xl transition-all ${
                      isSelected
                        ? `bg-gradient-to-br ${category.color} text-white shadow-xl`
                        : 'bg-white hover:shadow-lg text-gray-700'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                    <p className="text-sm font-medium text-center">{category.name}</p>
                    {isSelected && (
                      <motion.div
                        layoutId="category-indicator"
                        className="absolute inset-0 rounded-2xl ring-4 ring-white/50"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* Recipes Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              {showFavoritesOnly ? 'Избранные рецепты' : selectedCategory}
            </h2>
            <p className="text-gray-600">
              {filteredRecipes.length} {filteredRecipes.length === 1 ? 'рецепт' : 'рецептов'}
            </p>
          </div>

          {filteredRecipes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-gray-400">Рецепты не найдены</p>
              <p className="text-gray-500 mt-2">Попробуйте изменить фильтры или поисковый запрос</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRecipes.map((recipe, index) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  index={index}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={() => setSelectedRecipe(recipe)}
                />
              ))}
            </div>
          )}
        </section>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.button
              onClick={() => setCurrentPage('recipes')}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <ChefHat className="w-8 h-8 text-orange-500" />
              <span className="font-bold text-xl bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                GlutenFree
              </span>
            </motion.button>

            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setCurrentPage('recipes')}
                className={`transition-colors ${
                  currentPage === 'recipes' ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                Рецепты
              </button>
              <button
                onClick={() => setCurrentPage('about')}
                className={`transition-colors ${
                  currentPage === 'about' ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                О нас
              </button>
              <button
                onClick={() => setCurrentPage('blog')}
                className={`transition-colors ${
                  currentPage === 'blog' ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                Блог
              </button>
              <button
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  showFavoritesOnly
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart className={`w-4 h-4 ${showFavoritesOnly ? 'fill-white' : ''}`} />
                <span className="text-sm">Избранное ({favorites.length})</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Content */}
      {pageContent}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="w-6 h-6 text-orange-500" />
                <span className="font-bold text-lg">GlutenFree</span>
              </div>
              <p className="text-gray-400">
                Лучшие рецепты без глютена для здорового образа жизни
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Навигация</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setCurrentPage('recipes')} className="hover:text-orange-500 transition-colors">Рецепты</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-orange-500 transition-colors">О нас</button></li>
                <li><button onClick={() => setCurrentPage('blog')} className="hover:text-orange-500 transition-colors">Блог</button></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Контакты</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Категории</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Завтраки</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Обеды</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Десерты</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Закуски</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2026 GlutenFree. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}