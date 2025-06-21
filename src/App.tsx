import { useState, useEffect } from 'react'

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isLoaded, setIsLoaded] = useState(false)
    const [visibleCards, setVisibleCards] = useState(0)

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => {
            setIsLoaded(true)
        }, 1000)

        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (isLoaded) {
            // Animate cards one by one
            const cardTimer = setTimeout(() => {
                setVisibleCards(1)
            }, 200)

            const cardTimer2 = setTimeout(() => {
                setVisibleCards(2)
            }, 400)

            const cardTimer3 = setTimeout(() => {
                setVisibleCards(3)
            }, 600)

            return () => {
                clearTimeout(cardTimer)
                clearTimeout(cardTimer2)
                clearTimeout(cardTimer3)
            }
        }
    }, [isLoaded])

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    if (!isLoaded) {
        return (
            <div className="min-h-screen bg-gradient-to-r from-amber-50 to-orange-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#7F5026] mx-auto mb-4"></div>
                    <h2 className="text-2xl font-bold text-[#7F5026] animate-pulse">Чоколенд</h2>
                    <p className="text-gray-600 mt-2">Се вчитува...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="bg-white shadow-md fixed w-full z-50 animate-fade-in">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <span className="uppercase font-bold text-xl text-[#7F5026] animate-slide-in-left">Чоколенд</span>
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#home" className="text-gray-700 hover:text-[#7F5026] transition-colors duration-300">Почетна</a>
                            <a href="#about" className="text-gray-700 hover:text-[#7F5026] transition-colors duration-300">За нас</a>
                            <a href="#cakes" className="text-gray-700 hover:text-[#7F5026] transition-colors duration-300">Нашите торти</a>
                            <a href="#contact" className="text-gray-700 hover:text-[#7F5026] transition-colors duration-300">Контакт</a>
                        </div>
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-700 hover:text-[#7F5026] transition-colors duration-300 p-2"
                                aria-label="Toggle menu"
                            >
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    {isMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="bg-white border-t border-gray-200 px-4 py-2 space-y-1">
                        <a
                            href="#home"
                            className="block py-3 px-4 text-gray-700 hover:text-[#7F5026] hover:bg-amber-50 rounded-md transition-colors duration-300"
                            onClick={closeMenu}
                        >
                            Почетна
                        </a>
                        <a
                            href="#about"
                            className="block py-3 px-4 text-gray-700 hover:text-[#7F5026] hover:bg-amber-50 rounded-md transition-colors duration-300"
                            onClick={closeMenu}
                        >
                            За нас
                        </a>
                        <a
                            href="#cakes"
                            className="block py-3 px-4 text-gray-700 hover:text-[#7F5026] hover:bg-amber-50 rounded-md transition-colors duration-300"
                            onClick={closeMenu}
                        >
                            Нашите торти
                        </a>
                        <a
                            href="#contact"
                            className="block py-3 px-4 text-gray-700 hover:text-[#7F5026] hover:bg-amber-50 rounded-md transition-colors duration-300"
                            onClick={closeMenu}
                        >
                            Контакт
                        </a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home">
                <div className="relative h-screen">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-50 to-orange-50">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                            <div className="grid md:grid-cols-2 gap-12 items-center w-full">
                                <div className="text-center md:text-left animate-slide-in-left">
                                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 animate-fade-in-up">
                                        Вкусни торти за секоја прилика
                                    </h1>
                                    <p className="text-xl text-gray-600 mb-8 opacity-0" style={{ animation: 'fadeIn 0.8s ease-out 200ms forwards' }}>
                                        Изработени со љубов и најфини состојки
                                    </p>
                                    <button className="bg-[#7F5026] text-white px-8 py-3 rounded-full hover:bg-[#6B4220] transition-all duration-300 transform hover:scale-105 opacity-0" style={{ animation: 'fadeIn 0.8s ease-out 400ms forwards' }}>
                                        Нарачај сега
                                    </button>
                                </div>
                                <div className="relative animate-slide-in-right">
                                    <div className="relative z-10 animate-float">
                                        <img
                                            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                                            alt="Beautiful wedding cake with flowers"
                                            className="w-full h-96 md:h-[500px] object-cover rounded-2xl shadow-2xl"
                                        />
                                    </div>
                                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#7F5026] rounded-full opacity-20 animate-pulse"></div>
                                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-amber-300 rounded-full opacity-30 animate-bounce"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">За нас</h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="animate-slide-in-left">
                            <p className="text-gray-600 mb-4">
                                Добредојдовте во Чоколенд, каде што создаваме убави и вкусни торти кои ги прават вашите специјални моменти уште по меморабилни.
                            </p>
                            <p className="text-gray-600">
                                Нашиот тим од експерти пекари користи само најфини состојки за да изработат торти кои не само што изгледаат неверојатно, туку и имаат неверојатен вкус.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 animate-slide-in-right">
                            {[
                                { title: 'Квалитет', desc: 'Премиум состојки', bg: 'bg-amber-50' },
                                { title: 'Прилагодено', desc: 'Персонализирани дизајни', bg: 'bg-orange-50' },
                                { title: 'Свежо', desc: 'Изработено по нарачка', bg: 'bg-amber-50' },
                                { title: 'Испорака', desc: 'Бесплатна локална испорака', bg: 'bg-orange-50' }
                            ].map((item, index) => (
                                <div
                                    key={item.title}
                                    className={`${item.bg} p-4 rounded-lg transform hover:scale-105 transition-all duration-300 animate-fade-in-up`}
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <h3 className="font-bold text-[#7F5026] mb-2">{item.title}</h3>
                                    <p className="text-sm text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Cakes Section */}
            <section id="cakes" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">Нашите потписи торти</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'Венчална торта',
                                desc: 'Елегантна венчална торта изработена со најфини состојки',
                                image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
                            },
                            {
                                name: 'Роденденска торта',
                                desc: 'Весела роденденска торта за вашиот специјален ден',
                                image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
                            },
                            {
                                name: 'Прилагодена торта',
                                desc: 'Уникатна торта според вашите желби и идеи',
                                image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
                            }
                        ].map((cake, index) => (
                            <div
                                key={cake.name}
                                className={`bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 ${visibleCards > index ? 'animate-slide-in-up' : 'opacity-0'
                                    }`}
                                style={{ animationDelay: `${index * 200}ms` }}
                            >
                                <div className="h-48 relative overflow-hidden">
                                    <img
                                        src={cake.image}
                                        alt={cake.name}
                                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">{cake.name}</h3>
                                    <p className="text-gray-600 mb-4">
                                        {cake.desc}
                                    </p>
                                    <button className="text-[#7F5026] hover:text-[#6B4220] font-semibold transition-colors duration-300 transform hover:translate-x-1">
                                        Дознај повеќе →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">Стопи се со нас</h2>
                    <div className="max-w-2xl mx-auto animate-slide-in-up">
                        <form className="space-y-6">
                            <div className="animate-fade-in-up animation-delay-100">
                                <label htmlFor="name" className="block text-base font-medium text-gray-700 mb-2">Име</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Внесете го вашето име"
                                    className="w-full px-4 py-3 text-base rounded-lg border-2 border-gray-200 shadow-sm focus:border-[#7F5026] focus:ring-2 focus:ring-[#7F5026]/20 transition-all duration-300 bg-gray-50 hover:bg-white"
                                />
                            </div>
                            <div className="animate-fade-in-up animation-delay-200">
                                <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-2">Е-пошта</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Внесете ја вашата е-пошта"
                                    className="w-full px-4 py-3 text-base rounded-lg border-2 border-gray-200 shadow-sm focus:border-[#7F5026] focus:ring-2 focus:ring-[#7F5026]/20 transition-all duration-300 bg-gray-50 hover:bg-white"
                                />
                            </div>
                            <div className="animate-fade-in-up animation-delay-300">
                                <label htmlFor="message" className="block text-base font-medium text-gray-700 mb-2">Порака</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    placeholder="Напишете ја вашата порака..."
                                    className="w-full px-4 py-3 text-base rounded-lg border-2 border-gray-200 shadow-sm focus:border-[#7F5026] focus:ring-2 focus:ring-[#7F5026]/20 transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-[#7F5026] text-white px-6 py-4 text-base font-semibold rounded-lg hover:bg-[#6B4220] transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-400 shadow-md hover:shadow-lg"
                            >
                                Испрати порака
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="animate-fade-in-up">
                            <h3 className="text-xl font-bold mb-4">Чоколенд</h3>
                            <p className="text-slate-300">
                                Создаваме слатки спомени една торта по една.
                            </p>
                        </div>
                        <div className="animate-fade-in-up animation-delay-100">
                            <h3 className="text-xl font-bold mb-4">Контакт</h3>
                            <p className="text-slate-300">ул. Торта бр. 123</p>
                            <p className="text-slate-300">Слатки град, 1000 Скопје</p>
                            <p className="text-slate-300">Тел: (02) 123-4567</p>
                        </div>
                        <div className="animate-fade-in-up animation-delay-200">
                            <h3 className="text-xl font-bold mb-4">Следете не</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="text-slate-300 hover:text-[#7F5026] transition-colors duration-300 transform hover:scale-110">
                                    <span className="sr-only">Facebook</span>
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                    </svg>
                                </a>
                                <a href="#" className="text-slate-300 hover:text-[#7F5026] transition-colors duration-300 transform hover:scale-110">
                                    <span className="sr-only">Instagram</span>
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-slate-600 text-center text-slate-400">
                        <p>&copy; {new Date().getFullYear()} Чоколенд. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
