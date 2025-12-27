const booksData = {
  "Classics": [
    { title:"1984", author:"George Orwell", img:"https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg", rating:"⭐ 4.2", desc:"A dystopian tale of a totalitarian future." },
    { title:"Pride and Prejudice", author:"Jane Austen", img:"https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg", rating:"⭐ 4.3", desc:"Love and society in Regency England." },
    { title:"Jane Eyre", author:"Charlotte Brontë", img:"https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg", rating:"⭐ 4.1", desc:"A young woman's struggle for independence." },
    { title:"Moby Dick", author:"Herman Melville", img:"https://covers.openlibrary.org/b/isbn/9780142437247-L.jpg", rating:"⭐ 3.5", desc:"The hunt for the white whale." },
    { title:"The Great Gatsby", author:"F. Scott Fitzgerald", img:"https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg", rating:"⭐ 3.9", desc:"Wealth and tragedy in the Jazz Age." },
    { title:"Crime and Punishment", author:"Fyodor Dostoevsky", img:"https://covers.openlibrary.org/b/isbn/9780140449136-L.jpg", rating:"⭐ 4.2", desc:"Guilt and redemption in Russia." },
    { title:"Little Women", author:"Louisa May Alcott", img:"https://covers.openlibrary.org/b/isbn/9780147514011-L.jpg", rating:"⭐ 4.0", desc:"The lives of four sisters." },
    { title:"The Hobbit", author:"J.R.R. Tolkien", img:"https://covers.openlibrary.org/b/isbn/9780618968633-L.jpg", rating:"⭐ 4.3", desc:"Bilbo Baggins' epic journey." },
    { title:"Anna Karenina", author:"Leo Tolstoy", img:"https://covers.openlibrary.org/b/isbn/9780143035008-L.jpg", rating:"⭐ 4.1", desc:"Betrayal in imperial Russia." },
    { title:"Wuthering Heights", author:"Emily Brontë", img:"https://covers.openlibrary.org/b/isbn/9780141439556-L.jpg", rating:"⭐ 3.9", desc:"Dark love on the moors." }
  ],
  "Horror": [
    { title:"Dracula", author:"Bram Stoker", img:"https://covers.openlibrary.org/b/isbn/9780141439846-L.jpg", rating:"⭐ 4.0", desc:"The original vampire count." },
    { title:"It", author:"Stephen King", img:"https://covers.openlibrary.org/b/isbn/9781501142970-L.jpg", rating:"⭐ 4.2", desc:"A shape-shifting evil in Derry." },
    { title:"The Shining", author:"Stephen King", img:"https://covers.openlibrary.org/b/isbn/9780307743657-L.jpg", rating:"⭐ 4.2", desc:"Madness at a haunted hotel." },
    { title:"Pet Sematary", author:"Stephen King", img:"https://covers.openlibrary.org/b/isbn/9780743455969-L.jpg", rating:"⭐ 4.1", desc:"Resurrection comes at a price." },
    { title:"The Exorcist", author:"William Peter Blatty", img:"https://covers.openlibrary.org/b/isbn/9780061007224-L.jpg", rating:"⭐ 4.0", desc:"A battle for a young girl's soul." },
    { title:"Frankenstein", author:"Mary Shelley", img:"https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg", rating:"⭐ 4.1", desc:"Creation turns to destruction." },
    { title:"Bird Box", author:"Josh Malerman", img:"https://covers.openlibrary.org/b/isbn/9780062259653-L.jpg", rating:"⭐ 3.9", desc:"Don't open your eyes." },
    { title:"The Haunting of Hill House", author:"Shirley Jackson", img:"https://covers.openlibrary.org/b/isbn/9780143039983-L.jpg", rating:"⭐ 4.0", desc:"The gold standard of ghost stories." },
    { title:"Carrie", author:"Stephen King", img:"https://covers.openlibrary.org/b/isbn/9780307743664-L.jpg", rating:"⭐ 4.0", desc:"Telekinesis and revenge." },
    { title:"World War Z", author:"Max Brooks", img:"https://covers.openlibrary.org/b/isbn/9780307346612-L.jpg", rating:"⭐ 4.0", desc:"Zombie apocalypse oral history." }
  ],
  "Psychological": [
    { title:"The Silent Patient", author:"Alex Michaelides", img:"https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg", rating:"⭐ 4.1", desc:"A woman's act of violence and her silence." },
    { title:"Gone Girl", author:"Gillian Flynn", img:"https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg", rating:"⭐ 4.0", desc:"A marriage full of deception." },
    { title:"Shutter Island", author:"Dennis Lehane", img:"https://covers.openlibrary.org/b/isbn/9781416550602-L.jpg", rating:"⭐ 4.1", desc:"Asylum secrets on an island." },
    { title:"Dark Matter", author:"Blake Crouch", img:"https://covers.openlibrary.org/b/isbn/9781101904220-L.jpg", rating:"⭐ 4.0", desc:"The path not taken." },
    { title:"Verity", author:"Colleen Hoover", img:"https://covers.openlibrary.org/b/isbn/9781538724545-L.jpg", rating:"⭐ 4.2", desc:"A manuscript with dark truths." },
    { title:"The Girl on the Train", author:"Paula Hawkins", img:"https://covers.openlibrary.org/b/isbn/9781594634024-L.jpg", rating:"⭐ 3.9", desc:"A commuter sees something shocking." },
    { title:"Behind Her Eyes", author:"Sarah Pinborough", img:"https://covers.openlibrary.org/b/isbn/9781250111173-L.jpg", rating:"⭐ 3.8", desc:"Do not trust this story." },
    { title:"The Push", author:"Ashley Audrain", img:"https://covers.openlibrary.org/b/isbn/9781984881663-L.jpg", rating:"⭐ 4.0", desc:"A mother's terrifying intuition." },
    { title:"Sharp Objects", author:"Gillian Flynn", img:"https://covers.openlibrary.org/b/isbn/9780307341556-L.jpg", rating:"⭐ 4.0", desc:"Returning to a troubled hometown." },
    { title:"Before I Go to Sleep", author:"S.J. Watson", img:"https://covers.openlibrary.org/b/isbn/9780062060556-L.jpg", rating:"⭐ 3.9", desc:"Memory loss and mystery." }
  ],
  "Fiction": [
    { title:"The Alchemist", author:"Paulo Coelho", img:"https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg", rating:"⭐ 3.9", desc:"Follow your Personal Legend." },
    { title:"Life of Pi", author:"Yann Martel", img:"https://covers.openlibrary.org/b/isbn/9780156027328-L.jpg", rating:"⭐ 3.9", desc:"Survival on a lifeboat." },
    { title:"The Book Thief", author:"Markus Zusak", img:"https://covers.openlibrary.org/b/isbn/9780375842206-L.jpg", rating:"⭐ 4.4", desc:"Narrated by Death in WWII." },
    { title:"The Road", author:"Cormac McCarthy", img:"https://covers.openlibrary.org/b/isbn/9780307273604-L.jpg", rating:"⭐ 4.0", desc:"Father and son in a gray world." },
    { title:"A Thousand Splendid Suns", author:"Khaled Hosseini", img:"https://covers.openlibrary.org/b/isbn/9781594483851-L.jpg", rating:"⭐ 4.3", desc:"Women's resilience in Afghanistan." },
    { title:"The Kite Runner", author:"Khaled Hosseini", img:"https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg", rating:"⭐ 4.4", desc:"Sins of the father and redemption." },
    { title:"The Night Circus", author:"Erin Morgenstern", img:"https://covers.openlibrary.org/b/isbn/9780307744432-L.jpg", rating:"⭐ 4.0", desc:"A competition of magic." },
    { title:"The Goldfinch", author:"Donna Tartt", img:"https://covers.openlibrary.org/b/isbn/9780316055444-L.jpg", rating:"⭐ 3.9", desc:"A painting and a life changed." },
    { title:"The Giver", author:"Lois Lowry", img:"https://covers.openlibrary.org/b/isbn/9780544336261-L.jpg", rating:"⭐ 4.1", desc:"Seeing beyond the sameness." },
    { title:"Station Eleven", author:"Emily St. John Mandel", img:"https://covers.openlibrary.org/b/isbn/9780804172448-L.jpg", rating:"⭐ 4.1", desc:"Art survives the end of the world." }
  ],
  "Romance": [
    { title:"It Ends With Us", author:"Colleen Hoover", img:"https://covers.openlibrary.org/b/isbn/9781501110368-L.jpg", rating:"⭐ 4.3", desc:"Lily's heart-wrenching choice." },
    { title:"The Love Hypothesis", author:"Ali Hazelwood", img:"https://covers.openlibrary.org/b/isbn/9780593336823-L.jpg", rating:"⭐ 4.2", desc:"STEM and fake dating." },
    { title:"Me Before You", author:"Jojo Moyes", img:"https://covers.openlibrary.org/b/isbn/9780143124542-L.jpg", rating:"⭐ 4.2", desc:"Two people who shouldn't meet." },
    { title:"The Hating Game", author:"Sally Thorne", img:"https://covers.openlibrary.org/b/isbn/9780062439598-L.jpg", rating:"⭐ 4.1", desc:"Enemies to lovers in the office." },
    { title:"Normal People", author:"Sally Rooney", img:"https://covers.openlibrary.org/b/isbn/9781984822178-L.jpg", rating:"⭐ 4.0", desc:"The complexity of connection." },
    { title:"Red White & Royal Blue", author:"Casey McQuiston", img:"https://covers.openlibrary.org/b/isbn/9781250316774-L.jpg", rating:"⭐ 4.3", desc:"First Son meets Prince." },
    { title:"Beach Read", author:"Emily Henry", img:"https://covers.openlibrary.org/b/isbn/9781984806758-L.jpg", rating:"⭐ 4.1", desc:"Writers in neighboring cottages." },
    { title:"One Day", author:"David Nicholls", img:"https://covers.openlibrary.org/b/isbn/9780345535528-L.jpg", rating:"⭐ 4.0", desc:"Twenty years, two people." },
    { title:"The Notebook", author:"Nicholas Sparks", img:"https://covers.openlibrary.org/b/isbn/9780446605236-L.jpg", rating:"⭐ 4.1", desc:"A miracle of love." },
    { title:"Call Me By Your Name", author:"André Aciman", img:"https://covers.openlibrary.org/b/isbn/9780375704023-L.jpg", rating:"⭐ 4.0", desc:"Summer in Northern Italy." }
  ],
  "Biography": [
    { title:"Educated", author:"Tara Westover", img:"https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg", rating:"⭐ 4.5", desc:"Escaping an isolated upbringing." },
    { title:"Born a Crime", author:"Trevor Noah", img:"https://covers.openlibrary.org/b/isbn/9780399588198-L.jpg", rating:"⭐ 4.6", desc:"Stories from South Africa." },
    { title:"Becoming", author:"Michelle Obama", img:"https://covers.openlibrary.org/b/isbn/9781524763138-L.jpg", rating:"⭐ 4.5", desc:"A journey of purpose." },
    { title:"Sapiens", author:"Yuval Noah Harari", img:"https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg", rating:"⭐ 4.4", desc:"The history of our species." },
    { title:"When Breath Becomes Air", author:"Paul Kalanithi", img:"https://covers.openlibrary.org/b/isbn/9780812988406-L.jpg", rating:"⭐ 4.5", desc:"Facing the end with grace." },
    { title:"Atomic Habits", author:"James Clear", img:"https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg", rating:"⭐ 4.5", desc:"Small changes, big results." },
    { title:"The Diary of a Young Girl", author:"Anne Frank", img:"https://covers.openlibrary.org/b/isbn/9780553296983-L.jpg", rating:"⭐ 4.6", desc:"A voice from the annex." },
    { title:"Long Walk to Freedom", author:"Nelson Mandela", img:"https://covers.openlibrary.org/b/isbn/9780316548189-L.jpg", rating:"⭐ 4.7", desc:"The struggle for equality." },
    { title:"Steve Jobs", author:"Walter Isaacson", img:"https://covers.openlibrary.org/b/isbn/9781451648539-L.jpg", rating:"⭐ 4.5", desc:"The man who made Apple." },
    { title:"Into the Wild", author:"Jon Krakauer", img:"https://covers.openlibrary.org/b/isbn/9780385486804-L.jpg", rating:"⭐ 4.3", desc:"Searching for truth in Alaska." }
  ]
};