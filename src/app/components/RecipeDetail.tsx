import { motion } from 'motion/react';
import { X, Clock, Users, Star, Heart, ChefHat, ListChecks, Printer, Share2 } from 'lucide-react';
import { Recipe } from '../App';
import { useState } from 'react';

interface RecipeDetailProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClose: () => void;
}

export default function RecipeDetail({ recipe, isFavorite, onToggleFavorite, onClose }: RecipeDetailProps) {
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  const toggleIngredient = (index: number) => {
    setCheckedIngredients(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const toggleStep = (index: number) => {
    setCheckedSteps(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="min-h-screen px-4 py-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Image */}
          <div className="relative h-96">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-6 right-6 p-3 bg-white/90 hover:bg-white rounded-full shadow-lg text-gray-700 transition-all"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-orange-500 rounded-full text-sm font-semibold mb-3">
                    {recipe.category}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-bold mb-3">{recipe.title}</h1>
                  <p className="text-lg text-white/90 mb-4">{recipe.description}</p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      <span>{recipe.time} минут</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      <span>{recipe.servings} порций</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold">{recipe.rating}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChefHat className="w-5 h-5" />
                      <span>{recipe.difficulty === 'Easy' ? 'Легко' : recipe.difficulty === 'Medium' ? 'Средне' : 'Сложно'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-b border-gray-200">
            <div className="max-w-4xl mx-auto px-8 py-4">
              <div className="flex items-center justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onToggleFavorite(recipe.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                    isFavorite
                      ? 'bg-pink-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
                  <span className="text-sm font-medium">
                    {isFavorite ? 'В избранном' : 'В избранное'}
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Поделиться</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span className="text-sm font-medium">Печать</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto px-8 py-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Ingredients */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl">
                    <ListChecks className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Ингредиенты</h2>
                </div>

                <div className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className="flex items-start gap-3 group"
                    >
                      <button
                        onClick={() => toggleIngredient(index)}
                        className="flex-shrink-0 mt-1"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            checkedIngredients.includes(index)
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300 group-hover:border-green-500'
                          }`}
                        >
                          {checkedIngredients.includes(index) && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </motion.div>
                      </button>
                      <span
                        className={`text-gray-700 transition-all ${
                          checkedIngredients.includes(index)
                            ? 'line-through opacity-50'
                            : ''
                        }`}
                      >
                        {ingredient}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Progress */}
                <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Прогресс</span>
                    <span className="text-sm font-bold text-green-600">
                      {checkedIngredients.length} / {recipe.ingredients.length}
                    </span>
                  </div>
                  <div className="h-2 bg-white rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(checkedIngredients.length / recipe.ingredients.length) * 100}%`
                      }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Instructions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                    <ChefHat className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Инструкция</h2>
                </div>

                <div className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className="flex gap-4 group"
                    >
                      <button
                        onClick={() => toggleStep(index)}
                        className="flex-shrink-0"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                            checkedSteps.includes(index)
                              ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white'
                              : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white group-hover:shadow-lg'
                          }`}
                        >
                          {checkedSteps.includes(index) ? '✓' : index + 1}
                        </motion.div>
                      </button>
                      <p
                        className={`text-gray-700 flex-1 pt-1 transition-all ${
                          checkedSteps.includes(index)
                            ? 'line-through opacity-50'
                            : ''
                        }`}
                      >
                        {instruction}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Progress */}
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Готовность</span>
                    <span className="text-sm font-bold text-purple-600">
                      {checkedSteps.length} / {recipe.instructions.length}
                    </span>
                  </div>
                  <div className="h-2 bg-white rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(checkedSteps.length / recipe.instructions.length) * 100}%`
                      }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Success Message */}
            {checkedSteps.length === recipe.instructions.length &&
             checkedIngredients.length === recipe.ingredients.length && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-12 p-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl text-white text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Поздравляем!</h3>
                <p className="text-white/90">Вы завершили приготовление рецепта. Приятного аппетита!</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
