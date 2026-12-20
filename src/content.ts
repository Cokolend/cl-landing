// Placeholder content: replace this data source with backoffice content later.
export const categories = ['Сите', 'Чоколадни', 'Овошни', 'За прослави']
export const cakes = [
 { id: 'chocolate', name: 'Чоколадна рапсодија', category: 'Чоколадни', note: 'За љубителите на чоколадо', description: 'Богати чоколадни слоеви и нежен крем. Инспирација за вашата следна слатка прослава.', image: '/images/chocolate.jpg', alt: 'Чоколадна торта со чоколаден прелив' },
 { id: 'berry', name: 'Бобинки и ванила', category: 'Овошни', note: 'Малку свежина, многу радост', description: 'Лесна ванила и овошни ноти во една нежна комбинација. За моменти што заслужуваат нешто посебно.', image: '/images/berry.jpg', alt: 'Торта со свежи бобинки' },
 { id: 'celebration', name: 'Мала голема прослава', category: 'За прослави', note: 'Вашиот ден, вашата торта', description: 'Торта како почеток на убава приказна. Дизајнот и деталите ги замислуваме заедно со вас.', image: '/images/celebration.jpg', alt: 'Свечена торта со крем' },
]
export type Cake = typeof cakes[number]
