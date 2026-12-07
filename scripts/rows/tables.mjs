import { item } from "./parse.mjs";

function distinctWrong(rows, index, enAt, ptAt) {
  const wrong = [];
  for (let step = 1; wrong.length < 3 && step <= rows.length; step++) {
    const other = rows[(index + step) % rows.length];
    if (other[enAt] === rows[index][enAt]) continue;
    if (wrong.some((w) => w[0] === other[enAt])) continue;
    wrong.push([other[enAt], other[ptAt]]);
  }
  if (wrong.length < 3) throw new Error(`Need distractors for ${rows[index][enAt]}`);
  return wrong;
}

function yearWrongs(year) {
  return [year + 10, year - 10, year + 100].map((n) => [String(n), String(n)]);
}

export function tableQuestions() {
  const out = [];
  const add = (level, category, qen, qpt, aen, apt, wrong, hen, hpt) => {
    out.push(item(level, category, qen, qpt, aen, apt, wrong, hen, hpt));
  };

  const books = [
    ["Hamlet", "Hamlet", "William Shakespeare", "William Shakespeare", "adult"],
    ["Romeo and Juliet", "Romeu e Julieta", "William Shakespeare", "William Shakespeare", "adult"],
    ["Macbeth", "Macbeth", "William Shakespeare", "William Shakespeare", "adult"],
    ["A Midsummer Night's Dream", "Sonho de uma Noite de Verão", "William Shakespeare", "William Shakespeare", "adult"],
    ["Don Quixote", "Dom Quixote", "Miguel de Cervantes", "Miguel de Cervantes", "adult"],
    ["Pride and Prejudice", "Orgulho e Preconceito", "Jane Austen", "Jane Austen", "adult"],
    ["1984", "1984", "George Orwell", "George Orwell", "adult"],
    ["Animal Farm", "A Quinta dos Animais", "George Orwell", "George Orwell", "adult"],
    ["Frankenstein", "Frankenstein", "Mary Shelley", "Mary Shelley", "adult"],
    ["The Odyssey", "Odisseia", "Homer", "Homero", "adult"],
    ["The Iliad", "Ilíada", "Homer", "Homero", "adult"],
    ["The Divine Comedy", "A Divina Comédia", "Dante Alighieri", "Dante Alighieri", "adult"],
    ["One Hundred Years of Solitude", "Cem Anos de Solidão", "Gabriel García Márquez", "Gabriel García Márquez", "adult"],
    ["The Little Prince", "O Principezinho", "Antoine de Saint-Exupéry", "Antoine de Saint-Exupéry", "adult"],
    ["Alice's Adventures in Wonderland", "Alice no País das Maravilhas", "Lewis Carroll", "Lewis Carroll", "adult"],
    ["War and Peace", "Guerra e Paz", "Leo Tolstoy", "Leão Tolstói", "adult"],
    ["Crime and Punishment", "Crime e Castigo", "Fyodor Dostoevsky", "Fiódor Dostoiévski", "adult"],
    ["The Metamorphosis", "A Metamorfose", "Franz Kafka", "Franz Kafka", "adult"],
    ["The Old Man and the Sea", "O Velho e o Mar", "Ernest Hemingway", "Ernest Hemingway", "adult"],
    ["To Kill a Mockingbird", "Mataram a Cotovia", "Harper Lee", "Harper Lee", "adult"],
    ["The Great Gatsby", "O Grande Gatsby", "F. Scott Fitzgerald", "F. Scott Fitzgerald", "adult"],
    ["Jane Eyre", "Jane Eyre", "Charlotte Brontë", "Charlotte Brontë", "adult"],
    ["Wuthering Heights", "O Morro dos Ventos Uivantes", "Emily Brontë", "Emily Brontë", "adult"],
    ["Oliver Twist", "Oliver Twist", "Charles Dickens", "Charles Dickens", "adult"],
    ["A Christmas Carol", "Um Conto de Natal", "Charles Dickens", "Charles Dickens", "adult"],
    ["Great Expectations", "Grandes Esperanças", "Charles Dickens", "Charles Dickens", "adult"],
    ["Les Misérables", "Os Miseráveis", "Victor Hugo", "Victor Hugo", "adult"],
    ["Madame Bovary", "Madame Bovary", "Gustave Flaubert", "Gustave Flaubert", "adult"],
    ["The Stranger", "O Estrangeiro", "Albert Camus", "Albert Camus", "adult"],
    ["Dracula", "Drácula", "Bram Stoker", "Bram Stoker", "adult"],
    ["The Picture of Dorian Gray", "O Retrato de Dorian Gray", "Oscar Wilde", "Oscar Wilde", "adult"],
    ["Moby-Dick", "Moby Dick", "Herman Melville", "Herman Melville", "adult"],
    ["The Hobbit", "O Hobbit", "J.R.R. Tolkien", "J.R.R. Tolkien", "adult"],
    ["Os Lusíadas", "Os Lusíadas", "Luís de Camões", "Luís de Camões", "adult"],
    ["Mensagem", "Mensagem", "Fernando Pessoa", "Fernando Pessoa", "adult"],
    ["Os Maias", "Os Maias", "Eça de Queirós", "Eça de Queirós", "adult"],
    ["O Crime do Padre Amaro", "O Crime do Padre Amaro", "Eça de Queirós", "Eça de Queirós", "adult"],
    ["Amor de Perdição", "Amor de Perdição", "Camilo Castelo Branco", "Camilo Castelo Branco", "adult"],
    ["Viagens na Minha Terra", "Viagens na Minha Terra", "Almeida Garrett", "Almeida Garrett", "adult"],
    ["Blindness", "Ensaio sobre a Cegueira", "José Saramago", "José Saramago", "adult"],
    ["Harry Potter and the Philosopher's Stone", "Harry Potter e a Pedra Filosofal", "J.K. Rowling", "J.K. Rowling", "teen"],
    ["The Lightning Thief", "O Ladrão de Raios", "Rick Riordan", "Rick Riordan", "teen"],
    ["The Hunger Games", "Os Jogos da Fome", "Suzanne Collins", "Suzanne Collins", "teen"],
    ["Wonder", "Wonder", "R.J. Palacio", "R.J. Palacio", "teen"],
    ["Matilda", "Matilda", "Roald Dahl", "Roald Dahl", "teen"],
    ["Charlie and the Chocolate Factory", "Charlie e a Fábrica de Chocolate", "Roald Dahl", "Roald Dahl", "teen"],
    ["Charlotte's Web", "A Teia de Carlota", "E.B. White", "E.B. White", "teen"],
    ["The Lion, the Witch and the Wardrobe", "O Leão, a Feiticeira e o Guarda-Roupa", "C.S. Lewis", "C.S. Lewis", "teen"],
    ["Diary of a Wimpy Kid", "O Diário de um Banana", "Jeff Kinney", "Jeff Kinney", "teen"],
    ["Little Women", "Mulherzinhas", "Louisa May Alcott", "Louisa May Alcott", "teen"],
    ["The Secret Garden", "O Jardim Secreto", "Frances Hodgson Burnett", "Frances Hodgson Burnett", "teen"],
    ["Treasure Island", "A Ilha do Tesouro", "Robert Louis Stevenson", "Robert Louis Stevenson", "teen"],
  ];
  for (const level of ["adult", "teen"]) {
    const slice = books.filter((b) => b[4] === level);
    slice.forEach((row, index) => {
      const wrong = distinctWrong(slice, index, 2, 3);
      out.push(item(
        level,
        "literature",
        `Who wrote ${row[0]}?`,
        `Quem escreveu ${row[1]}?`,
        row[2],
        row[3],
        wrong,
        `Look up the author of ${row[1]}.`,
        `Procura o autor de ${row[1]}.`
      ));
    });
  }

  const paintings = [
    ["the Mona Lisa", "a Mona Lisa", "Leonardo da Vinci", "Leonardo da Vinci"],
    ["The Last Supper", "A Última Ceia", "Leonardo da Vinci", "Leonardo da Vinci"],
    ["The Starry Night", "A Noite Estrelada", "Vincent van Gogh", "Vincent van Gogh"],
    ["Sunflowers", "Os Girassóis", "Vincent van Gogh", "Vincent van Gogh"],
    ["The Scream", "O Grito", "Edvard Munch", "Edvard Munch"],
    ["Guernica", "Guernica", "Pablo Picasso", "Pablo Picasso"],
    ["The Persistence of Memory", "A Persistência da Memória", "Salvador Dalí", "Salvador Dalí"],
    ["The Birth of Venus", "O Nascimento de Vénus", "Sandro Botticelli", "Sandro Botticelli"],
    ["Girl with a Pearl Earring", "Rapariga com Brinco de Pérola", "Johannes Vermeer", "Johannes Vermeer"],
    ["The Night Watch", "A Ronda da Noite", "Rembrandt", "Rembrandt"],
    ["Water Lilies", "Nenúfares", "Claude Monet", "Claude Monet"],
    ["Impression, Sunrise", "Impressão, Nascer do Sol", "Claude Monet", "Claude Monet"],
    ["The Creation of Adam", "A Criação de Adão", "Michelangelo", "Miguel Ângelo"],
    ["The School of Athens", "A Escola de Atenas", "Raphael", "Rafael"],
    ["Las Meninas", "Las Meninas", "Diego Velázquez", "Diego Velázquez"],
    ["The Great Wave off Kanagawa", "A Grande Onda de Kanagawa", "Hokusai", "Hokusai"],
    ["American Gothic", "Gótico Americano", "Grant Wood", "Grant Wood"],
    ["Campbell's Soup Cans", "Latas de Sopa Campbell", "Andy Warhol", "Andy Warhol"],
  ];
  paintings.forEach((row, index) => {
    out.push(item(
      "adult",
      "art",
      `Who made the artwork ${row[0]}?`,
      `Quem fez a obra ${row[1]}?`,
      row[2],
      row[3],
      distinctWrong(paintings, index, 2, 3),
      `Look up the artist of ${row[1]}.`,
      `Procura o artista de ${row[1]}.`
    ));
  });

  const foods = [
    ["sushi", "o sushi", "Japan", "o Japão", "food", "teen"],
    ["paella", "a paella", "Spain", "Espanha", "food", "teen"],
    ["pizza, in the Naples tradition", "a pizza, na tradição de Nápoles", "Italy", "Itália", "food", "teen"],
    ["the croissant", "o croissant", "France", "França", "food", "teen"],
    ["the baguette", "a baguete", "France", "França", "food", "adult"],
    ["pastel de nata", "o pastel de nata", "Portugal", "Portugal", "portugal", "teen"],
    ["caldo verde", "o caldo verde", "Portugal", "Portugal", "portugal", "teen"],
    ["the francesinha", "a francesinha", "Porto", "o Porto", "portugal", "adult"],
    ["salt cod, called bacalhau", "o bacalhau", "Portugal", "Portugal", "portugal", "teen"],
    ["cataplana cookery", "a cataplana", "the Algarve", "o Algarve", "portugal", "adult"],
    ["bolo do caco", "o bolo do caco", "Madeira", "a Madeira", "madeira", "teen"],
    ["espetada, beef on a bay skewer", "a espetada em pau de louro", "Madeira", "a Madeira", "madeira", "teen"],
    ["milho frito", "o milho frito", "Madeira", "a Madeira", "madeira", "teen"],
    ["grilled limpets, lapas", "as lapas grelhadas", "Madeira", "a Madeira", "madeira", "teen"],
    ["bolo de mel", "o bolo de mel", "Madeira", "a Madeira", "madeira", "teen"],
    ["queijadas da Madeira", "as queijadas da Madeira", "Madeira", "a Madeira", "madeira", "teen"],
    ["gazpacho", "o gaspacho", "Spain", "Espanha", "food", "adult"],
    ["fish and chips", "o fish and chips", "the United Kingdom", "o Reino Unido", "food", "teen"],
    ["tacos", "os tacos", "Mexico", "o México", "food", "teen"],
    ["guacamole", "o guacamole", "Mexico", "o México", "food", "teen"],
    ["feijoada", "a feijoada", "Brazil", "o Brasil", "food", "teen"],
    ["pho", "o pho", "Vietnam", "o Vietname", "food", "adult"],
    ["pad Thai", "o pad Thai", "Thailand", "a Tailândia", "food", "adult"],
    ["kimchi", "o kimchi", "Korea", "a Coreia", "food", "adult"],
    ["Peking duck", "o pato à Pequim", "China", "a China", "food", "adult"],
    ["cheese fondue", "o fondue de queijo", "Switzerland", "a Suíça", "food", "adult"],
    ["poutine", "a poutine", "Canada", "o Canadá", "food", "adult"],
    ["ceviche", "o ceviche", "Peru", "o Peru", "food", "adult"],
    ["frango piri-piri", "o frango de piri-piri", "Portugal", "Portugal", "portugal", "teen"],
    ["sardinhas assadas", "as sardinhas assadas", "Portugal", "Portugal", "portugal", "teen"],
    ["arroz doce", "o arroz doce", "Portugal", "Portugal", "portugal", "teen"],
    ["marmelada, quince paste", "a marmelada", "Portugal", "Portugal", "portugal", "adult"],
  ];
  foods.forEach((row, index) => {
    const same = foods.filter((f) => f[5] === row[5]);
    const localIndex = same.indexOf(row);
    out.push(item(
      row[5],
      row[4],
      `Which place is most closely associated with ${row[0]}?`,
      `Que lugar está mais ligado a ${row[1]}?`,
      row[2],
      row[3],
      distinctWrong(same, localIndex, 2, 3),
      `Look up where ${row[1]} is from.`,
      `Procura a origem de ${row[1]}.`
    ));
  });

  const adultDrinks = [
    ["Port wine", "o vinho do Porto", "the Douro Valley", "o vale do Douro"],
    ["Vinho Verde", "o vinho verde", "northern Portugal", "o norte de Portugal"],
    ["Madeira wine", "o vinho da Madeira", "Madeira", "a Madeira"],
    ["poncha", "a poncha", "Madeira", "a Madeira"],
    ["ginjinha", "a ginjinha", "Lisbon", "Lisboa"],
  ];
  adultDrinks.forEach((row, index) => {
    out.push(item(
      "adult",
      row[2] === "Madeira" || row[3] === "a Madeira" ? "madeira" : "portugal",
      `Which place is most closely associated with ${row[0]}?`,
      `Que lugar está mais ligado a ${row[1]}?`,
      row[2],
      row[3],
      distinctWrong(adultDrinks, index, 2, 3),
      `Look up the origin of ${row[1]}. This is a drink for adults.`,
      `Procura a origem de ${row[1]}. É uma bebida de adultos.`
    ));
  });

  const years = [
    [1066, "the Battle of Hastings", "a Batalha de Hastings", "history", "adult"],
    [1215, "the sealing of Magna Carta in England", "a Magna Carta em Inglaterra", "history", "adult"],
    [1453, "the fall of Constantinople to the Ottomans", "a queda de Constantinopla perante os otomanos", "history", "adult"],
    [1492, "Columbus's first voyage reaching the Americas", "a primeira viagem de Colombo a chegar à América", "history", "adult"],
    [1500, "Pedro Álvares Cabral's fleet reaching Brazil", "a chegada da armada de Pedro Álvares Cabral ao Brasil", "portugal", "adult"],
    [1498, "Vasco da Gama reaching Calicut in India", "a chegada de Vasco da Gama a Calecute, na Índia", "portugal", "adult"],
    [1488, "Bartolomeu Dias rounding the Cape of Good Hope", "Bartolomeu Dias dobrar o cabo da Boa Esperança", "portugal", "adult"],
    [1494, "the Treaty of Tordesillas", "o Tratado de Tordesilhas", "portugal", "adult"],
    [1517, "Martin Luther publicising the Ninety-five Theses", "Martim Lutero divulgar as 95 teses", "history", "adult"],
    [1588, "the defeat of the Spanish Armada", "a derrota da Armada Invencível", "history", "adult"],
    [1640, "the restoration of Portuguese independence on 1 December", "a Restauração da independência de Portugal, a 1 de dezembro", "portugal", "adult"],
    [1755, "the great Lisbon earthquake", "o grande terramoto de Lisboa", "portugal", "teen"],
    [1776, "the United States Declaration of Independence", "a Declaração de Independência dos Estados Unidos", "history", "adult"],
    [1789, "the start of the French Revolution", "o início da Revolução Francesa", "history", "adult"],
    [1804, "Napoleon becoming Emperor of the French", "Napoleão tornar-se imperador dos franceses", "history", "adult"],
    [1820, "the Liberal Revolution in Portugal", "a Revolução Liberal em Portugal", "portugal", "adult"],
    [1822, "the independence of Brazil", "a independência do Brasil", "portugal", "adult"],
    [1885, "the first successful rabies vaccine by Louis Pasteur", "a primeira vacina eficaz contra a raiva, por Louis Pasteur", "science", "adult"],
    [1910, "the proclamation of the Portuguese Republic on 5 October", "a implantação da República Portuguesa, a 5 de outubro", "portugal", "teen"],
    [1912, "the sinking of the Titanic", "o naufrágio do Titanic", "history", "teen"],
    [1914, "the start of the First World War", "o início da Primeira Guerra Mundial", "history", "adult"],
    [1917, "the Russian revolutions", "as revoluções russas", "history", "adult"],
    [1918, "the armistice that ended fighting in the First World War", "o armistício que pôs fim aos combates da Primeira Guerra Mundial", "history", "adult"],
    [1928, "Alexander Fleming observing penicillin", "Alexander Fleming observar a penicilina", "science", "adult"],
    [1929, "the Wall Street crash that began the Great Depression", "o crash de Wall Street que deu início à Grande Depressão", "history", "adult"],
    [1939, "the start of the Second World War in Europe", "o início da Segunda Guerra Mundial na Europa", "history", "teen"],
    [1945, "the end of the Second World War", "o fim da Segunda Guerra Mundial", "history", "teen"],
    [1953, "the Watson and Crick paper on the structure of DNA", "o artigo de Watson e Crick sobre a estrutura do ADN", "science", "adult"],
    [1961, "Yuri Gagarin becoming the first person to orbit Earth", "Iuri Gagarin tornar-se a primeira pessoa a orbitar a Terra", "history", "teen"],
    [1969, "the Apollo 11 Moon landing", "a alunagem da Apollo 11", "history", "teen"],
    [1974, "the Carnation Revolution in Portugal", "a Revolução dos Cravos em Portugal", "portugal", "teen"],
    [1986, "Portugal joining the European Communities", "a entrada de Portugal nas Comunidades Europeias", "portugal", "teen"],
    [1989, "the opening of the Berlin Wall", "a abertura do Muro de Berlim", "history", "teen"],
    [1991, "the dissolution of the Soviet Union", "a dissolução da União Soviética", "history", "adult"],
    [1999, "UNESCO listing the laurisilva of Madeira", "a UNESCO inscrever a laurissilva da Madeira", "madeira", "teen"],
    [2002, "euro banknotes and coins entering everyday use", "as notas e moedas de euro entrarem no uso do dia a dia", "portugal", "adult"],
  ];
  for (const [year, en, pt, cat, level] of years) {
    out.push(item(
      level,
      cat,
      `In which year did this happen: ${en}?`,
      `Em que ano aconteceu isto: ${pt}?`,
      String(year),
      String(year),
      yearWrongs(year),
      `Look up the year of: ${en}.`,
      `Procura o ano: ${pt}.`
    ));
  }

  const landmarks = [
    ["The Eiffel Tower", "A Torre Eiffel", "Paris", "Paris"],
    ["The Colosseum", "O Coliseu", "Rome", "Roma"],
    ["The statue of Christ the Redeemer", "A estátua do Cristo Redentor", "Rio de Janeiro", "Rio de Janeiro"],
    ["The Great Wall", "A Grande Muralha", "China", "China"],
    ["Machu Picchu", "Machu Picchu", "Peru", "Peru"],
    ["The Taj Mahal", "O Taj Mahal", "India", "Índia"],
    ["The Statue of Liberty", "A Estátua da Liberdade", "New York", "Nova Iorque"],
    ["The bell called Big Ben", "O sino chamado Big Ben", "London", "Londres"],
    ["The Sagrada Família", "A Sagrada Família", "Barcelona", "Barcelona"],
    ["The Parthenon", "O Partenon", "Athens", "Atenas"],
    ["Petra", "Petra", "Jordan", "Jordânia"],
    ["Angkor Wat", "Angkor Wat", "Cambodia", "Camboja"],
    ["Stonehenge", "Stonehenge", "England", "Inglaterra"],
    ["The Sydney Opera House", "A Ópera de Sydney", "Sydney", "Sydney"],
    ["Cristo Rei", "O Cristo Rei", "Almada", "Almada"],
    ["The Belém Tower", "A Torre de Belém", "Lisbon", "Lisboa"],
    ["Jerónimos Monastery", "O Mosteiro dos Jerónimos", "Lisbon", "Lisboa"],
    ["Pena Palace", "O Palácio da Pena", "Sintra", "Sintra"],
    ["The Leaning Tower", "A Torre Inclinada", "Pisa", "Pisa"],
    ["The Brandenburg Gate", "A Porta de Brandemburgo", "Berlin", "Berlim"],
    ["The Pyramids of Giza", "As pirâmides de Gizé", "Egypt", "Egito"],
    ["Uluru", "Uluru", "Australia", "Austrália"],
    ["The moai statues", "Os moai", "Easter Island", "a Ilha da Páscoa"],
    ["The Kremlin", "O Kremlin", "Moscow", "Moscovo"],
    ["Neuschwanstein Castle", "O castelo de Neuschwanstein", "Germany", "Alemanha"],
    ["Chichen Itza", "Chichén Itzá", "Mexico", "México"],
    ["The University of Coimbra", "A Universidade de Coimbra", "Coimbra", "Coimbra"],
    ["The 25 de Abril Bridge", "A Ponte 25 de Abril", "Lisbon", "Lisboa"],
  ];
  landmarks.forEach((row, index) => {
    const level = ["Lisbon", "Sintra", "Coimbra", "Almada", "Paris", "Rome", "London", "Egypt", "China"].includes(row[2]) ? "teen" : "adult";
    const cat = ["Lisbon", "Sintra", "Coimbra", "Almada"].includes(row[2]) ? "portugal" : "geography";
    out.push(item(
      level,
      cat,
      `Where is ${row[0]}?`,
      `Onde fica ${row[1]}?`,
      row[2],
      row[3],
      distinctWrong(landmarks, index, 2, 3),
      `Look up where ${row[1]} is.`,
      `Procura onde fica ${row[1]}.`
    ));
  });

  const flags = [
    ["Portugal", "Portugal", "green and red", "verde e vermelha"],
    ["France", "França", "blue, white and red", "azul, branca e vermelha"],
    ["Germany", "Alemanha", "black, red and gold", "preta, vermelha e dourada"],
    ["Italy", "Itália", "green, white and red", "verde, branca e vermelha"],
    ["Spain", "Espanha", "red and yellow", "vermelha e amarela"],
    ["Japan", "Japão", "white with a red circle", "branca com um círculo vermelho"],
    ["Ireland", "Irlanda", "green, white and orange", "verde, branca e laranja"],
    ["Greece", "Grécia", "blue and white", "azul e branca"],
    ["Sweden", "Suécia", "blue with a yellow cross", "azul com uma cruz amarela"],
    ["Switzerland", "Suíça", "red with a white cross", "vermelha com uma cruz branca"],
    ["Ukraine", "Ucrânia", "blue and yellow", "azul e amarela"],
    ["Belgium", "Bélgica", "black, yellow and red", "preta, amarela e vermelha"],
  ];
  flags.forEach((row, index) => {
    out.push(item(
      index < 6 ? "teen" : "adult",
      "geography",
      `Which colours are on the flag of ${row[0]}?`,
      `Que cores tem a bandeira de ${row[1]}?`,
      row[2],
      row[3],
      distinctWrong(flags, index, 2, 3),
      `Look up the flag of ${row[1]}.`,
      `Procura a bandeira de ${row[1]}.`
    ));
  });

  const langs = [
    ["Portugal", "Portugal", "Portuguese", "português"],
    ["Brazil", "Brasil", "Portuguese", "português"],
    ["Spain", "Espanha", "Spanish", "espanhol"],
    ["France", "França", "French", "francês"],
    ["Germany", "Alemanha", "German", "alemão"],
    ["Italy", "Itália", "Italian", "italiano"],
    ["Japan", "Japão", "Japanese", "japonês"],
    ["Egypt", "Egito", "Arabic", "árabe"],
    ["Mexico", "México", "Spanish", "espanhol"],
    ["Greece", "Grécia", "Greek", "grego"],
    ["Poland", "Polónia", "Polish", "polaco"],
    ["Sweden", "Suécia", "Swedish", "sueco"],
    ["Norway", "Noruega", "Norwegian", "norueguês"],
    ["Denmark", "Dinamarca", "Danish", "dinamarquês"],
    ["the Netherlands", "Países Baixos", "Dutch", "neerlandês"],
    ["Turkey", "Turquia", "Turkish", "turco"],
    ["South Korea", "Coreia do Sul", "Korean", "coreano"],
    ["Hungary", "Hungria", "Hungarian", "húngaro"],
    ["Romania", "Roménia", "Romanian", "romeno"],
    ["Austria", "Áustria", "German", "alemão"],
  ];
  const langPool = [["Portuguese", "português"], ["Spanish", "espanhol"], ["French", "francês"], ["German", "alemão"], ["Italian", "italiano"], ["Japanese", "japonês"], ["Arabic", "árabe"], ["Greek", "grego"], ["Polish", "polaco"], ["Swedish", "sueco"], ["Dutch", "neerlandês"], ["Turkish", "turco"], ["Korean", "coreano"], ["Hungarian", "húngaro"]];
  langs.forEach((row, index) => {
    const wrong = [];
    for (let step = 1; wrong.length < 3; step++) {
      const cand = langPool[(index + step) % langPool.length];
      if (cand[0] === row[2]) continue;
      if (wrong.some((w) => w[0] === cand[0])) continue;
      wrong.push(cand);
    }
    out.push(item(
      index % 2 === 0 ? "teen" : "adult",
      "geography",
      `Which of these is an official language of ${row[0]}?`,
      `Qual destas línguas é oficial em ${row[1]}?`,
      row[2],
      row[3],
      wrong,
      `Look up an official language of ${row[1]}. Some countries have more than one.`,
      `Procura uma língua oficial de ${row[1]}. Há países com mais do que uma.`
    ));
  });

  const money = [
    ["Japan", "o Japão", "the yen", "o iene"],
    ["the United Kingdom", "o Reino Unido", "the pound sterling", "a libra esterlina"],
    ["the United States", "os Estados Unidos", "the US dollar", "o dólar americano"],
    ["Switzerland", "a Suíça", "the Swiss franc", "o franco suíço"],
    ["Sweden", "a Suécia", "the Swedish krona", "a coroa sueca"],
    ["Denmark", "a Dinamarca", "the Danish krone", "a coroa dinamarquesa"],
    ["Norway", "a Noruega", "the Norwegian krone", "a coroa norueguesa"],
    ["Poland", "a Polónia", "the złoty", "o złoty"],
    ["Brazil", "o Brasil", "the real", "o real"],
    ["Mexico", "o México", "the Mexican peso", "o peso mexicano"],
    ["Portugal", "Portugal", "the euro", "o euro"],
    ["France", "França", "the euro", "o euro"],
    ["Germany", "Alemanha", "the euro", "o euro"],
    ["Spain", "Espanha", "the euro", "o euro"],
    ["Italy", "Itália", "the euro", "o euro"],
    ["Ireland", "Irlanda", "the euro", "o euro"],
    ["Greece", "Grécia", "the euro", "o euro"],
    ["Austria", "Áustria", "the euro", "o euro"],
  ];
  money.forEach((row, index) => {
    out.push(item(
      "adult",
      "geography",
      `Which currency is used in ${row[0]}?`,
      `Que moeda se usa em ${row[1]}?`,
      row[2],
      row[3],
      distinctWrong(money, index, 2, 3),
      `Look up the currency of ${row[1]}.`,
      `Procura a moeda de ${row[1]}.`
    ));
  });

  const states = [
    ["California", "Califórnia", "Sacramento", "Sacramento", "Los Angeles", "Los Angeles", "San Francisco", "São Francisco", "San Diego", "San Diego"],
    ["New York", "Nova Iorque", "Albany", "Albany", "New York City", "Nova Iorque", "Buffalo", "Buffalo", "Rochester", "Rochester"],
    ["Texas", "Texas", "Austin", "Austin", "Houston", "Houston", "Dallas", "Dallas", "San Antonio", "San Antonio"],
    ["Florida", "Flórida", "Tallahassee", "Tallahassee", "Miami", "Miami", "Orlando", "Orlando", "Tampa", "Tampa"],
    ["Illinois", "Illinois", "Springfield", "Springfield", "Chicago", "Chicago", "Aurora", "Aurora", "Naperville", "Naperville"],
    ["Pennsylvania", "Pensilvânia", "Harrisburg", "Harrisburg", "Philadelphia", "Filadélfia", "Pittsburgh", "Pittsburgh", "Allentown", "Allentown"],
    ["Washington", "Washington", "Olympia", "Olympia", "Seattle", "Seattle", "Spokane", "Spokane", "Tacoma", "Tacoma"],
  ];
  for (const s of states) {
    add("adult", "geography",
      `What is the capital of the U.S. state of ${s[0]}?`,
      `Qual é a capital do estado americano de ${s[1]}?`,
      s[2], s[3],
      [[s[4], s[5]], [s[6], s[7]], [s[8], s[9]]],
      `Look up the capital of ${s[0]}. It is not always the largest city.`,
      `Procura a capital de ${s[1]}. Nem sempre é a cidade maior.`
    );
  }

  const rivers = [
    ["The Thames", "O Tamisa", "London", "Londres"],
    ["The Seine", "O Sena", "Paris", "Paris"],
    ["The Tagus", "O Tejo", "Lisbon", "Lisboa"],
    ["The Douro", "O Douro", "Porto", "o Porto"],
    ["The Nile", "O Nilo", "Egypt", "o Egito"],
    ["The Amazon", "O Amazonas", "South America", "a América do Sul"],
    ["The Danube at Budapest", "O Danúbio em Budapeste", "Hungary", "a Hungria"],
    ["The Mississippi", "O Mississípi", "the United States", "os Estados Unidos"],
    ["The Ganges", "O Ganges", "India", "a Índia"],
    ["The Rhine", "O Reno", "Germany", "a Alemanha"],
    ["The Mondego", "O Mondego", "Coimbra", "Coimbra"],
    ["The Minho", "O Minho", "the north of Portugal", "o norte de Portugal"],
  ];
  rivers.forEach((row, index) => {
    const cat = ["The Tagus", "The Douro", "The Mondego", "The Minho"].includes(row[0]) ? "portugal" : "geography";
    const level = cat === "portugal" ? "teen" : "adult";
    out.push(item(
      level,
      cat,
      `${row[0]} is most closely linked with which place?`,
      `${row[1]} está mais ligado a que lugar?`,
      row[2],
      row[3],
      distinctWrong(rivers, index, 2, 3),
      `Look up the river: ${row[1]}.`,
      `Procura o rio: ${row[1]}.`
    ));
  });

  const peaks = [
    ["Mount Everest", "O monte Evereste", "the highest mountain above sea level", "a montanha mais alta acima do nível do mar", "adult", "geography"],
    ["Mount Everest", "O monte Evereste", "the Himalayas", "os Himalaias", "adult", "geography"],
    ["Kilimanjaro", "O Kilimanjaro", "Tanzania", "a Tanzânia", "adult", "geography"],
    ["Mont Blanc", "O Monte Branco", "the Alps", "os Alpes", "adult", "geography"],
    ["Mount Fuji", "O monte Fuji", "Japan", "o Japão", "teen", "geography"],
    ["Aconcagua", "O Aconcágua", "the Andes", "os Andes", "adult", "geography"],
    ["Denali", "O Denali", "North America", "a América do Norte", "adult", "geography"],
    ["Mount Olympus", "O monte Olimpo", "Greece", "a Grécia", "teen", "history"],
    ["Mount Vesuvius", "O Vesúvio", "by Naples", "junto a Nápoles", "adult", "geography"],
    ["Mount Etna", "O Etna", "Sicily", "a Sicília", "adult", "geography"],
    ["Mount Teide", "O Teide", "the Canary Islands", "as Ilhas Canárias", "adult", "geography"],
    ["Pico Ruivo", "O Pico Ruivo", "Madeira", "a Madeira", "teen", "madeira"],
    ["Serra da Estrela", "A Serra da Estrela", "mainland Portugal", "Portugal continental", "teen", "portugal"],
  ];
  const peakPlaces = peaks.map((p) => [p[2], p[3]]);
  peaks.forEach((row, index) => {
    const wrong = [];
    for (let step = 1; wrong.length < 3; step++) {
      const cand = peakPlaces[(index + step) % peakPlaces.length];
      if (cand[0] === row[2] || wrong.some((w) => w[0] === cand[0])) continue;
      wrong.push(cand);
    }
    const qen = row[0] === "Mount Everest" && row[2].startsWith("the highest")
      ? "Mount Everest is known as which of these?"
      : row[0] === "Mount Everest"
        ? "In which range is Mount Everest?"
        : `Where is ${row[0]}?`;
    const qpt = row[0] === "Mount Everest" && row[2].startsWith("the highest")
      ? "O monte Evereste é conhecido como o quê?"
      : row[0] === "Mount Everest"
        ? "Em que cordilheira fica o monte Evereste?"
        : `Onde fica ${row[1]}?`;
    out.push(item(row[4], row[5], qen, qpt, row[2], row[3], wrong, `Look up ${row[1]}.`, `Procura: ${row[1]}.`));
  });

  const animals = [
    ["A whale", "Uma baleia", "a mammal", "um mamífero"],
    ["A bat", "Um morcego", "a mammal", "um mamífero"],
    ["A dolphin", "Um golfinho", "a mammal", "um mamífero"],
    ["A shark", "Um tubarão", "a fish", "um peixe"],
    ["A salmon", "Um salmão", "a fish", "um peixe"],
    ["A penguin", "Um pinguim", "a bird", "uma ave"],
    ["An eagle", "Uma águia", "a bird", "uma ave"],
    ["A frog", "Uma rã", "an amphibian", "um anfíbio"],
    ["A snake", "Uma cobra", "a reptile", "um réptil"],
    ["A crocodile", "Um crocodilo", "a reptile", "um réptil"],
    ["A spider", "Uma aranha", "an arachnid", "um aracnídeo"],
    ["A bee", "Uma abelha", "an insect", "um inseto"],
    ["A snail", "Um caracol", "a mollusc", "um molusco"],
  ];
  const classes = [["a mammal", "um mamífero"], ["a fish", "um peixe"], ["a bird", "uma ave"], ["an amphibian", "um anfíbio"], ["a reptile", "um réptil"], ["an arachnid", "um aracnídeo"], ["an insect", "um inseto"], ["a mollusc", "um molusco"]];
  animals.forEach((row, index) => {
    const wrong = [];
    for (let step = 1; wrong.length < 3; step++) {
      const cand = classes[(index + step) % classes.length];
      if (cand[0] === row[2] || wrong.some((w) => w[0] === cand[0])) continue;
      wrong.push(cand);
    }
    add(index % 2 ? "adult" : "teen", "science",
      `${row[0]} is which kind of animal?`,
      `${row[1]} é que tipo de animal?`,
      row[2], row[3], wrong,
      "Look up the animal group.",
      "Procura o grupo do animal."
    );
  });

  const units = [
    ["length", "comprimento", "the metre", "o metro"],
    ["mass", "massa", "the kilogram", "o quilograma"],
    ["time", "tempo", "the second", "o segundo"],
    ["force", "força", "the newton", "o newton"],
    ["energy", "energia", "the joule", "o joule"],
    ["power", "potência", "the watt", "o watt"],
    ["electric current", "corrente elétrica", "the ampere", "o ampere"],
    ["frequency", "frequência", "the hertz", "o hertz"],
  ];
  units.forEach((row, index) => {
    out.push(item(
      "teen", "school",
      `What is the SI unit of ${row[0]}?`,
      `Qual é a unidade SI de ${row[1]}?`,
      row[2], row[3],
      distinctWrong(units, index, 2, 3),
      "SI means the International System of Units.",
      "SI quer dizer Sistema Internacional de Unidades."
    ));
  });

  const players = [
    ["association football (soccer)", "o futebol", "11", "11"],
    ["basketball", "o basquetebol", "5", "5"],
    ["volleyball", "o voleibol", "6", "6"],
    ["baseball", "o basebol", "9", "9"],
    ["ice hockey", "o hóquei no gelo", "6", "6"],
    ["rugby union", "o râguebi de XV", "15", "15"],
    ["water polo", "o polo aquático", "7", "7"],
  ];
  players.forEach((row) => {
    const n = Number(row[2]);
    const wrong = [n - 1, n + 1, n + 2].map((x) => [String(x), String(x)]);
    add("teen", "sports",
      `How many players from one team are on the field in ${row[0]}?`,
      `Quantos jogadores de uma equipa estão em campo no ${row[1].replace(/^o /, "")}?`,
      row[2], row[3], wrong,
      `Look up the team size in ${row[0]}.`,
      `Procura o número de jogadores: ${row[1]}.`
    );
  });

  return out;
}
