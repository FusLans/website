import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Gift, 
  Camera,
  Music,
  Utensils,
  Send,
  Mail,
  Phone,
  MessageCircle
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    attending: 'yes',
    alcohol: [] as string[],
    dietary: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Настройки EmailJS - замените на ваши данные
      const serviceId = 'service_2ezt7jl'; // Замените на ваш Service ID
      const templateId = 'template_e6auqgo'; // Замените на ваш Template ID  
      const publicKey = 'A0JupbpL6i04aawd5'; // Замените на ваш Public Key
      
      const templateParams = {
        to_email: 'maksimovasofa39@gmail.com', // Замените на ваш email
        guest_name: formData.name,
        attending: formData.attending === 'yes' ? 'Да, буду присутствовать' : 'К сожалению, не смогу',
        alcohol_preferences: formData.alcohol.length > 0 ? formData.alcohol.join(', ') : 'Не указано',
        dietary_requirements: formData.dietary || 'Нет особых требований',
        message: formData.message || 'Сообщение не оставлено',
        submission_date: new Date().toLocaleString('ru-RU')
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      alert('Спасибо за ваш ответ! Мы получили ваше подтверждение. Ждем Вас на самом важном торжестве в нашей жизни.');
      
      setFormData({
        name: '',
        attending: 'yes',
        alcohol: [],
        dietary: '',
        message: ''
      });
    } catch (error) {
      console.error('Ошибка при отправке:', error);
      alert('Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз или свяжитесь с нами напрямую.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAlcoholChange = (drink: string) => {
    setFormData(prev => ({
      ...prev,
      alcohol: prev.alcohol.includes(drink)
        ? prev.alcohol.filter(item => item !== drink)
        : [...prev.alcohol, drink]
    }));
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex justify-center space-x-6">
            {['home', 'details', 'schedule', 'contacts', 'rsvp'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`px-5 py-2 rounded-full transition-all duration-300 ${
                  activeSection === section
                    ? 'bg-purple-200 text-purple-800'
                    : 'text-gray-600 hover:bg-purple-100 hover:text-purple-700'
                }`}
              >
                {section === 'home' && 'Главная'}
                {section === 'details' && 'Детали'}
                {section === 'schedule' && 'Программа'}
                {section === 'contacts' && 'Контакты'}
                {section === 'rsvp' && 'RSVP'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <Heart className="w-16 h-16 text-purple-400 mx-auto mb-6 animate-pulse" />
            
            {/* Couple Photo */}
            <div className="mb-8">
              <div className="relative w-64 h-64 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-200 via-pink-200 to-rose-200 rounded-full animate-pulse"></div>
                <div className="relative w-full h-full bg-white rounded-full shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white">
                  <img 
                    src="https://sun9-39.userapi.com/s/v1/ig2/UX5ORoNmTx8Bzxcaob93lovcQjegh-Ns1RlNjQeOEikR17svk2Rw-P3Zhayuug98CpS4B7EfdksiUZ-03sT_5AZq.jpg?quality=95&as=32x38,48x56,72x84,108x127,160x188,240x282,360x422,480x563,540x634,640x751,720x845,1080x1267,1091x1280&from=bu&cs=1091x0" 
                    alt="Софья и Максим" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative hearts */}
                <Heart className="absolute -top-2 -right-2 w-8 h-8 text-purple-400 fill-purple-400 animate-bounce" style={{animationDelay: '0.5s'}} />
                <Heart className="absolute -bottom-2 -left-2 w-6 h-6 text-pink-400 fill-pink-400 animate-bounce" style={{animationDelay: '1s'}} />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-rose-400 bg-clip-text text-transparent mb-4">
              Софья & Максим
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-8 font-light">
              приглашают вас разделить самый важный день в их жизни
            </p>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
              <div className="flex items-center justify-center space-x-4 text-xl md:text-2xl text-gray-800">
                <Calendar className="w-6 h-6 text-purple-400" />
                <span className="font-medium">24 сентября 2025 года</span>
              </div>
              <div className="flex items-center justify-center space-x-4 text-lg text-gray-600 mt-2">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span> Петроградский ЗАГС</span>
              </div>
                <h1 className= "font-medium">Большая Монетная ул., д.17</h1>
             
              <a href="https://www.google.com/maps?sca_esv=7b2a23ba8a53051a&output=search&q=%D0%B7%D0%B0%D0%B3%D1%81+%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D0%BA%D0%BE%D0%B3%D0%BE+%D1%80%D0%B0%D0%B9%D0%BE%D0%BD%D0%B0&source=lnms&fbs=AIIjpHx9vDvsDhoNVh33uDjFNyRXnSBLcgvSr-uMzWaPj-fXi77GP9saMmmo9Wc9IM6s0evaUnyawm6tdza6ZNI2PQI-TWy8Hqnro0eccOQ2ZGu3CW7d9ro4xJB1TcGL3onbs_yzHah8U6LpNdMuJMP9AoGUBAewYKhO-HFNClv5t3nCeg7bJU-DmmDIy0X8pMaUa11IlLrizkzrJ-2BRCsUkyUlBOgKO8dxYJFhlcLxg0rstyTdJ5KgCcmjiEHbufvikwcn_JpbdGkdjFI3CWKIlqv3EU1VjQ&entry=mc&ved=1t:200715&ictx=111" className="text-purple-500 hover:text-purple-600 underline">
                  Посмотреть на карте
                </a>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section id="details" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Детали торжества
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <Clock className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Время</h3>
              <p className="text-gray-600 leading-relaxed">
                Церемония начнется в <strong>15:40</strong><br />
                Фуршет <strong>16:30</strong><br />
                Банкет в <strong>17:00</strong><br />
                Танцы до <strong>00:00</strong>
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <MapPin className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Место</h3>
              <p className="text-gray-600 leading-relaxed">
                Ресторан "Home Event Place"<br />
               г. Санкт-Петербург Пионерская ул., 50, помещение 46Н<br />
                <a href="https://www.google.com/maps?sca_esv=ba24c2d2484ecd3d&output=search&q=home+event+place&source=lnms&fbs=AIIjpHyXXa-jR7m04g-bjvdj4k5-Vu3thElMpfRBVcMe0k2JrE5odrMqNgCgijMYA8L8BKZxKjb4wdsxsFODlvx4gcDdVWZUCMRkaAFDeLLZUqK1SHnyKRK2-NUxUmZ-WmGVb1PbTKdOuZB-qZtJeb46YklH6iFEJwuM98CmkobFXUCk-Ue9mbYXiOMqa_kV_mcldIF9uO1qSTPUUNp_jVf6UQAi5CenGVoCVncAxFvZduDG9oY4iIW8YHli2Me7AMA1lFhWZJQ5e2kSGAcCmG7m6Z8NJ9leOg&entry=mc&ved=1t:200715&ictx=111" className="text-purple-500 hover:text-purple-600 underline">
                  Посмотреть на карте
                </a>
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <Users className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Дресс-код</h3>
              <p className="text-gray-600 leading-relaxed">
                Мы не любим ставить людей в "рамки"<br />
                Поэтому просто будьте собой <br />
            
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-20 px-4 bg-white/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Программа дня
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-purple-300 to-pink-400 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">15:10 - Сбор гостей</h3>
                <p className="text-gray-600">Сбор гостей у ЗАГСа </p>
              </div>
            </div>

            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">15:40 - Церемония</h3>
                <p className="text-gray-600">Торжественная церемония бракосочетания</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">Фотосессия</h3>
                <p className="text-gray-600">Групповые и индивидуальные фотографии с гостями будут в течение всего дня</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-purple-400 to-rose-400 rounded-full flex items-center justify-center">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">16:30 - Фуршет</h3>
                <p className="text-gray-600">Встреча гостей, Welcome-зона</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-purple-400 to-rose-400 rounded-full flex items-center justify-center">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">17:00 - Банкет</h3>
                <p className="text-gray-600">Встреча молодоженов, начало праздничного ужина с поздравлениями и тостами</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">22:00 - Финал торжества</h3>
                <p className="text-gray-600"></p>
              </div>
            </div>
            <div className="flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
                <Music className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">22:00 - 00:00 - Танцы</h3>
                <p className="text-gray-600"></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Contacts Section */}
      <section id="contacts" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Контакты
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Координатор */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Координатор</h3>
                <p className="text-lg font-medium text-pink-600 mb-4">Дина</p>
              </div>
              
              <div className="space-y-3">
                <a 
                  href="tel:+79007654321" 
                  className="flex items-center space-x-3 text-gray-600 hover:text-pink-600 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>+7 (911) 704-55-53</span>
                </a>
                
      
                
        
              </div>
              
              <p className="text-sm text-gray-500 mt-4 text-center font-medium text-6x1">
                По вопросам координации в день свадьбы обращайтесь к Дине
              </p>
            </div>

            {/* Ведущий */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Music className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Ведущий</h3>
                <p className="text-lg font-medium text-rose-600 mb-4">Иван Базаров</p>
              </div>
              
              <div className="space-y-3">
                <a 
                  href="tel:+79009876543" 
                  className="flex items-center space-x-3 text-gray-600 hover:text-rose-600 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>+7 (911) 226-08-35</span>
                </a>
                
                <a 
                  href="https://vk.com/ivanbazaroff" 
                  className="flex items-center space-x-3 text-gray-600 hover:text-rose-600 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>https://vk.com/ivanbazaroff</span>
                </a>
                
            
              </div>
              
              <p className="text-sm text-gray-500 mt-4 text-center font-medium text-6x1">
                Если у вас есть идеи сюрпризов для молодоженов обращайтесь к Ивану
              </p>
            </div>
          </div>
          
          
        </div>
      </section>

      {/* Gift Section */}
      <section className="py-20 px-4 bg-white/30">
        <div className="max-w-4xl mx-auto text-center">
          <Gift className="w-16 h-16 text-purple-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Подарки
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
            Ваше присутствие на нашей свадьбе - это уже лучший подарок!<br />
            Мы будем благодарны за любой вклад 
            в наше совместное будущее.
            </p>
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Важная информация
              </h3>
              <p className="text-gray-600">
                Дорогие гости, приятным комплиментом для нас вместо букета будет бутылка Вашего любимого алкогольного напитка,
              которую мы откроем на ближайшем совместном празднике.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* RSVP Section */}
      <section id="rsvp" className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
            Подтверждение присутствия
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Пожалуйста, подтвердите свое присутствие до 13 сентября 2025 года
          </p>
          
          <form onSubmit={handleSubmit} className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl space-y-6">
             <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Ваше имя *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-colors"
                placeholder="Введите ваше имя"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="attending" className="block text-sm font-medium text-gray-700 mb-2">
                  Будете ли присутствовать? *
                </label>
                <select
                  id="attending"
                  required
                  value={formData.attending}
                  onChange={(e) => setFormData({...formData, attending: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-colors"
                >
                  <option value="yes">Да, буду присутствовать</option>
                  <option value="no">К сожалению, не смогу</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Алкогольные предпочтения
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    'Шампанское',
                    'Белое вино',
                    'Красное вино',
                    'Водка',
                    'Коньяк',
                    'Не употребляю'
                  ].map((drink) => (
                    <label key={drink} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.alcohol.includes(drink)}
                        onChange={() => handleAlcoholChange(drink)}
                        className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                      />
                      <span className="text-sm text-gray-700">{drink}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="dietary" className="block text-sm font-medium text-gray-700 mb-2">
                Особые пожелания по питанию
              </label>
              <input
                type="text"
                id="dietary"
                value={formData.dietary}
                onChange={(e) => setFormData({...formData, dietary: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-colors"
                placeholder="Вегетарианство, аллергии и т.д."
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Сообщение для молодых
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-colors"
                placeholder="Оставьте свои пожелания..."
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white font-semibold py-4 px-6 rounded-lg hover:from-purple-500 hover:to-pink-600 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Отправляем...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Отправить подтверждение</span>
                </>
              )}
            </button>
          </form>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gradient-to-r from-purple-400 via-pink-500 to-rose-400">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="w-12 h-12 text-white mx-auto mb-4 animate-pulse" />
          <p className="text-white text-lg font-medium mb-2">
            С любовью, Софья и Максим
          </p>
          <p className="text-white/80">
            Мы не можем дождаться, чтобы отпраздновать этот особенный день вместе с вами!
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;