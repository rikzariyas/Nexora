const books = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    price: 14.99,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
    description:
      "A moving novel about the choices that go into a life well lived and the book between life and death.",
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Improvement",
    price: 18.99,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80",
    description:
      "Proven strategies to build good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
  },
  {
    id: "3",
    title: "The Vanishing Half",
    author: "Brit Bennett",
    category: "Historical",
    price: 16.49,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    description:
      "A story of twin sisters, secrets, and the complicated choices of family identity across generations.",
  },
  {
    id: "4",
    title: "Dune",
    author: "Frank Herbert",
    category: "Sci-Fi",
    price: 22.0,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
    description:
      "Epic science fiction with politics, prophecy, and adventure on the desert planet Arrakis.",
  },
  {
    id: "5",
    title: "Educated",
    author: "Tara Westover",
    category: "Biography",
    price: 15.99,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1528747018574-c1e6f1b6ac57?auto=format&fit=crop&w=600&q=80",
    description:
      "A powerful memoir about a woman who grows up in isolation and eventually earns a PhD from Cambridge.",
  },
  {
    id: "6",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Philosophy",
    price: 12.99,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1496104679561-38b0dfa7e6f6?auto=format&fit=crop&w=600&q=80",
    description:
      "A timeless fable about following your dreams and listening to your heart.",
  },
  {
    id: "7",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Thriller",
    price: 17.5,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
    description:
      "A gripping psychological thriller about a woman who stops speaking after a violent act.",
  },
  {
    id: "8",
    title: "Becoming",
    author: "Michelle Obama",
    category: "Biography",
    price: 19.99,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
    description:
      "A deeply personal memoir by the former First Lady, reflecting on her life and leadership.",
  },
  {
    id: "9",
    title: "The Four Winds",
    author: "Kristin Hannah",
    category: "Historical",
    price: 17.99,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=600&q=80",
    description:
      "A story of courage and survival during the Dust Bowl and Great Depression.",
  },
  {
    id: "10",
    title: "Project Hail Mary",
    author: "Andy Weir",
    category: "Sci-Fi",
    price: 21.0,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
    description:
      "A lone astronaut must save Earth in this science-driven adventure from the author of The Martian.",
  },
  {
    id: "11",
    title: "The Night Circus",
    author: "Erin Morgenstern",
    category: "Fantasy",
    price: 18.5,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=600&q=80",
    description:
      "A lyrical tale of a magical circus and the rivals who bind their fate to it.",
  },
  {
    id: "12",
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    category: "Self-Improvement",
    price: 16.99,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80",
    description:
      "A no-nonsense guide to living a good life by choosing the right struggles.",
  },
  {
    id: "13",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    category: "Fiction",
    price: 15.0,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1496104679561-4a76e50d3b5f?auto=format&fit=crop&w=600&q=80",
    description:
      "A coming-of-age murder mystery set in the marshlands of North Carolina.",
  },
  {
    id: "14",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: 17.49,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1485217988980-11786ced9454?auto=format&fit=crop&w=600&q=80",
    description:
      "Timeless lessons on wealth, greed, and happiness from everyday finance stories.",
  },
  {
    id: "15",
    title: "Circe",
    author: "Madeline Miller",
    category: "Fantasy",
    price: 16.75,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=600&q=80",
    description:
      "A bold retelling of the life of Circe, the enchantress from Greek mythology.",
  },
  {
    id: "16",
    title: "Never Split the Difference",
    author: "Chris Voss",
    category: "Business",
    price: 18.99,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
    description:
      "Negotiation tactics from an FBI hostage negotiator, applicable to business and life.",
  },
  {
    id: "17",
    title: "The Book Thief",
    author: "Markus Zusak",
    category: "Historical",
    price: 14.5,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1473862172994-01f1a2f7fde9?auto=format&fit=crop&w=600&q=80",
    description:
      "A young girl in Nazi Germany finds comfort in books while navigating a dangerous world.",
  },
  {
    id: "18",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "History",
    price: 22.5,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1476958512470-75c5f3701f7a?auto=format&fit=crop&w=600&q=80",
    description:
      "A brief history of humankind, from ancient foragers to modern societies.",
  },
  {
    id: "19",
    title: "The Power of Habit",
    author: "Charles Duhigg",
    category: "Self-Improvement",
    price: 15.99,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1507842217343-7e52ffd8a5e6?auto=format&fit=crop&w=600&q=80",
    description:
      "Understanding how habits form and how to reshape them for success.",
  },
  {
    id: "20",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Fantasy",
    price: 18.25,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1455885660521-5d4e1de88b9f?auto=format&fit=crop&w=600&q=80",
    description:
      "A classic adventure of Bilbo Baggins as he journeys through Middle-earth.",
  },
];

export default books;
