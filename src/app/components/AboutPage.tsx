import { motion } from 'motion/react';
import { Heart, Leaf, Users, Award, Target, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Забота о здоровье',
      description: 'Мы создаем рецепты, которые помогают людям с непереносимостью глютена наслаждаться вкусной едой',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Leaf,
      title: 'Натуральные продукты',
      description: 'Используем только качественные и натуральные ингредиенты без искусственных добавок',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Сообщество',
      description: 'Создаем сообщество людей, которые делятся опытом и поддерживают друг друга',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Award,
      title: 'Качество',
      description: 'Каждый рецепт тщательно тестируется и проверяется нашей командой экспертов',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const team = [
    {
      name: 'Елена Волкова',
      role: 'Шеф-повар и основатель',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      bio: '15 лет опыта в создании безглютеновых блюд'
    },
    {
      name: 'Дмитрий Соколов',
      role: 'Нутрициолог',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      bio: 'Эксперт по здоровому питанию и диетологии'
    },
    {
      name: 'Анна Петрова',
      role: 'Кондитер',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      bio: 'Специалист по безглютеновым десертам'
    },
    {
      name: 'Михаил Иванов',
      role: 'Фуд-фотограф',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      bio: 'Создает аппетитные фотографии блюд'
    }
  ];

  const stats = [
    { number: '500+', label: 'Рецептов' },
    { number: '50K+', label: 'Пользователей' },
    { number: '98%', label: 'Положительных отзывов' },
    { number: '5 лет', label: 'Опыта' }
  ];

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
              <Sparkles className="w-12 h-12" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">О нас</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Мы - команда энтузиастов, которые верят, что жизнь без глютена может быть вкусной, разнообразной и радостной
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                Наша миссия
              </h2>
            </div>
            <p className="text-lg text-gray-700 mb-6">
              Мы создаем GlutenFree, чтобы каждый человек с непереносимостью глютена или целиакией мог наслаждаться разнообразной и вкусной едой без ограничений.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Наша цель - разрушить миф о том, что безглютеновое питание - это скучно и невкусно. Мы доказываем, что правильное питание может быть источником радости и удовольствия.
            </p>
            <p className="text-lg text-gray-700">
              Каждый рецепт - это результат тщательной работы наших экспертов, которые следят за тем, чтобы блюда были не только безопасными, но и невероятно вкусными.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Healthy cooking"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            Наши ценности
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Принципы, которыми мы руководствуемся в нашей работе
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className={`inline-block p-4 bg-gradient-to-br ${value.color} rounded-xl mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Наша команда
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Профессионалы, которые создают лучшие безглютеновые рецепты
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-sm text-white/90">{member.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl font-bold mb-4">Присоединяйтесь к нам!</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Откройте для себя мир вкусных безглютеновых рецептов и станьте частью нашего сообщества
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-orange-500 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Начать готовить
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
