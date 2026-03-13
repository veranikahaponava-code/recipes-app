import { motion } from 'motion/react';
import { Calendar, User, Clock, Tag, TrendingUp, BookOpen, Lightbulb } from 'lucide-react';
import { useState } from 'react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: number;
  category: string;
  featured?: boolean;
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('Все статьи');

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: '10 лучших безглютеновых муки для выпечки',
      excerpt: 'Полное руководство по выбору безглютеновой муки для различных видов выпечки. Узнайте о преимуществах каждого вида и как их правильно использовать.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Елена Волкова',
      date: '10 марта 2026',
      readTime: 8,
      category: 'Советы',
      featured: true
    },
    {
      id: 2,
      title: 'Целиакия: что нужно знать каждому',
      excerpt: 'Подробная информация о целиакии, её симптомах и том, как правильное питание может изменить вашу жизнь к лучшему.',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Дмитрий Соколов',
      date: '8 марта 2026',
      readTime: 12,
      category: 'Здоровье',
      featured: true
    },
    {
      id: 3,
      title: 'Как перейти на безглютеновую диету: пошаговое руководство',
      excerpt: 'Практические советы для тех, кто только начинает путь к безглютеновому образу жизни. С чего начать и как избежать распространенных ошибок.',
      image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Анна Петрова',
      date: '5 марта 2026',
      readTime: 10,
      category: 'Руководства',
      featured: true
    },
    {
      id: 4,
      title: 'Секреты идеального безглютенового хлеба',
      excerpt: 'Раскрываем все секреты приготовления пышного и вкусного безглютенового хлеба в домашних условиях.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Елена Волкова',
      date: '2 марта 2026',
      readTime: 15,
      category: 'Рецепты'
    },
    {
      id: 5,
      title: 'Безглютеновое питание для детей',
      excerpt: 'Как обеспечить ребенку полноценное и вкусное питание без глютена. Советы педиатра и диетолога.',
      image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Дмитрий Соколов',
      date: '28 февраля 2026',
      readTime: 9,
      category: 'Здоровье'
    },
    {
      id: 6,
      title: 'Безглютеновые альтернативы любимым блюдам',
      excerpt: 'Не отказывайтесь от любимых блюд! Мы расскажем, как адаптировать традиционные рецепты под безглютеновую диету.',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Анна Петрова',
      date: '25 февраля 2026',
      readTime: 7,
      category: 'Рецепты'
    },
    {
      id: 7,
      title: 'Безглютеновое питание и спорт',
      excerpt: 'Можно ли заниматься спортом на безглютеновой диете? Как получить достаточно энергии и белка для тренировок.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Дмитрий Соколов',
      date: '20 февраля 2026',
      readTime: 11,
      category: 'Здоровье'
    },
    {
      id: 8,
      title: 'Безглютеновые десерты без сахара',
      excerpt: 'Полезные и вкусные десерты без глютена и сахара. Идеально для тех, кто следит за фигурой.',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Анна Петрова',
      date: '15 февраля 2026',
      readTime: 6,
      category: 'Рецепты'
    },
    {
      id: 9,
      title: 'Как читать этикетки и выбирать безопасные продукты',
      excerpt: 'Учимся распознавать скрытый глютен в продуктах и правильно читать этикетки в магазине.',
      image: 'https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      author: 'Дмитрий Соколов',
      date: '10 февраля 2026',
      readTime: 8,
      category: 'Советы'
    }
  ];

  const categories = ['Все статьи', 'Рецепты', 'Здоровье', 'Советы', 'Руководства'];

  const filteredPosts = selectedCategory === 'Все статьи'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div>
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block p-4 bg-white/20 rounded-full mb-6"
            >
              <BookOpen className="w-12 h-12" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Блог</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Полезные статьи, советы и истории о жизни без глютена
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:shadow-md'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'Все статьи' && featuredPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-6 h-6 text-orange-500" />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Популярные статьи
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime} мин</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{post.date}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {selectedCategory !== 'Все статьи' && (
          <div className="flex items-center gap-3 mb-8">
            <Tag className="w-6 h-6 text-orange-500" />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              {selectedCategory}
            </h2>
          </div>
        )}

        {selectedCategory === 'Все статьи' && regularPosts.length > 0 && (
          <div className="flex items-center gap-3 mb-8 mt-16">
            <Lightbulb className="w-6 h-6 text-orange-500" />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Все статьи
            </h2>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts
            .filter(post => selectedCategory === 'Все статьи' ? !post.featured : true)
            .map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime} мин</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{post.date}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl font-bold mb-4">Подпишитесь на рассылку</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Получайте новые статьи, рецепты и советы прямо на вашу почту
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Ваш email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-white/30"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-orange-500 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Подписаться
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
