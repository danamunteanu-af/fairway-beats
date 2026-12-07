import { item } from "./parse.mjs";

function q(level, cat, qen, qpt, aen, apt, w1, w1p, w2, w2p, w3, w3p, hen, hpt) {
  return item(level, cat, qen, qpt, aen, apt, [[w1, w1p], [w2, w2p], [w3, w3p]], hen, hpt);
}

export function cultureQuestions() {
  const h = (en, pt) => [en, pt];
  const rows = [];
  const add = (...args) => rows.push(q(...args));

  const look = (topicEn, topicPt) => h(`Look up: ${topicEn}.`, `Procura: ${topicPt}.`);

  // Olivia Rodrigo — albums and roles only, no lyrics.
  {
    const [he, hp] = look("Olivia Rodrigo albums", "álbuns de Olivia Rodrigo");
    add("teen", "music", "What is the name of Olivia Rodrigo's debut studio album?", "Como se chama o primeiro álbum de estúdio de Olivia Rodrigo?", "SOUR", "SOUR", "GUTS", "GUTS", "evermore", "evermore", "folklore", "folklore", he, hp);
    add("teen", "music", "What is the name of Olivia Rodrigo's second studio album?", "Como se chama o segundo álbum de estúdio de Olivia Rodrigo?", "GUTS", "GUTS", "SOUR", "SOUR", "Midnights", "Midnights", "1989", "1989", he, hp);
    add("teen", "music", "Which of these songs is on Olivia Rodrigo's album SOUR?", "Qual destas canções está no álbum SOUR, de Olivia Rodrigo?", "drivers license", "drivers license", "vampire", "vampire", "bad idea right?", "bad idea right?", "get him back!", "get him back!", he, hp);
    add("teen", "music", "Which of these songs is on Olivia Rodrigo's album GUTS?", "Qual destas canções está no álbum GUTS, de Olivia Rodrigo?", "vampire", "vampire", "drivers license", "drivers license", "deja vu", "deja vu", "good 4 u", "good 4 u", he, hp);
    add("teen", "music", "deja vu is a song on which Olivia Rodrigo album?", "A canção deja vu está em que álbum de Olivia Rodrigo?", "SOUR", "SOUR", "GUTS", "GUTS", "Camp Rock", "Camp Rock", "Fearless", "Fearless", he, hp);
    add("teen", "music", "good 4 u is a song on which Olivia Rodrigo album?", "A canção good 4 u está em que álbum de Olivia Rodrigo?", "SOUR", "SOUR", "GUTS", "GUTS", "Reputation", "Reputation", "Lover", "Lover", he, hp);
    add("teen", "music", "bad idea right? is a song on which Olivia Rodrigo album?", "A canção bad idea right? está em que álbum de Olivia Rodrigo?", "GUTS", "GUTS", "SOUR", "SOUR", "folklore", "folklore", "Red", "Red", he, hp);
    add("teen", "music", "get him back! is a song on which Olivia Rodrigo album?", "A canção get him back! está em que álbum de Olivia Rodrigo?", "GUTS", "GUTS", "SOUR", "SOUR", "1989", "1989", "evermore", "evermore", he, hp);
    add("teen", "music", "traitor is a song on which Olivia Rodrigo album?", "A canção traitor está em que álbum de Olivia Rodrigo?", "SOUR", "SOUR", "GUTS", "GUTS", "Midnights", "Midnights", "Speak Now", "Speak Now", he, hp);
  }
  {
    const [he, hp] = look("Olivia Rodrigo acting roles", "papéis de Olivia Rodrigo");
    add("teen", "music", "In High School Musical: The Musical: The Series, Olivia Rodrigo plays which character?", "Em High School Musical: The Musical: The Series, Olivia Rodrigo interpreta que personagem?", "Nini Salazar-Roberts", "Nini Salazar-Roberts", "Sharpay Evans", "Sharpay Evans", "Gabriella Montez", "Gabriella Montez", "Troy Bolton", "Troy Bolton", he, hp);
    add("teen", "music", "Before that series, Olivia Rodrigo played Paige Olvera on which show?", "Antes dessa série, Olivia Rodrigo fez de Paige Olvera em que programa?", "Bizaardvark", "Bizaardvark", "Hannah Montana", "Hannah Montana", "Liv and Maddie", "Liv and Maddie", "Andi Mack", "Andi Mack", he, hp);
    add("teen", "music", "Olivia Rodrigo was born in which U.S. state?", "Olivia Rodrigo nasceu em que estado dos EUA?", "California", "Califórnia", "Texas", "Texas", "New York", "Nova Iorque", "Florida", "Flórida", he, hp);
    add("teen", "music", "All I Want was released for the soundtrack of which series?", "All I Want saiu na banda sonora de que série?", "High School Musical: The Musical: The Series", "High School Musical: The Musical: The Series", "Friends", "Friends", "Modern Family", "Modern Family", "Camp Rock", "Camp Rock", he, hp);
  }
  {
    const [he, hp] = look("Liamani Segura", "Liamani Segura");
    add("teen", "music", "What is singer Liamani's full name?", "Qual é o nome completo da cantora Liamani?", "Liamani Segura", "Liamani Segura", "Olivia Rodrigo", "Olivia Rodrigo", "Demi Lovato", "Demi Lovato", "Sofía Vergara", "Sofía Vergara", he, hp);
    add("teen", "music", "Liamani Segura was born in which city?", "Liamani Segura nasceu em que cidade?", "Racine, Wisconsin", "Racine, Wisconsin", "Temecula, California", "Temecula, Califórnia", "Miami, Florida", "Miami, Flórida", "Austin, Texas", "Austin, Texas", he, hp);
    add("teen", "music", "Liamani Segura's birthday is which date?", "O aniversário de Liamani Segura é em que dia?", "24 October", "24 de outubro", "20 February", "20 de fevereiro", "4 July", "4 de julho", "1 January", "1 de janeiro", he, hp);
    add("teen", "music", "In which year was Liamani Segura born?", "Em que ano nasceu Liamani Segura?", "2008", "2008", "2003", "2003", "1999", "1999", "2012", "2012", he, hp);
    add("teen", "music", "What is the title of Liamani's debut single?", "Como se chama o single de estreia de Liamani?", "Sunkissed", "Sunkissed", "drivers license", "drivers license", "vampire", "vampire", "This Is Me", "This Is Me", he, hp);
    add("teen", "music", "Sunkissed also has a Spanish title. What is it?", "Sunkissed também tem um título em espanhol. Qual é?", "Beso de Sol", "Beso de Sol", "La Bamba", "La Bamba", "Despacito", "Despacito", "Livin' la Vida Loca", "Livin' la Vida Loca", he, hp);
    add("teen", "music", "Liamani's debut single Sunkissed was released on which label?", "O single de estreia Sunkissed, de Liamani, saiu em que editora?", "Def Jam", "Def Jam", "Motown", "Motown", "Capitol", "Capitol", "Disney Channel Records", "Disney Channel Records", he, hp);
    add("teen", "music", "On High School Musical: The Musical: The Series, Liamani plays which character?", "Em High School Musical: The Musical: The Series, Liamani interpreta que personagem?", "Emmy", "Emmy", "Nini", "Nini", "Sharpay", "Sharpay", "Mitchie", "Mitchie", he, hp);
    add("teen", "music", "As a child, Liamani became known for singing which song at sports events?", "Em criança, Liamani ficou conhecida por cantar que canção em eventos desportivos?", "The Star-Spangled Banner", "The Star-Spangled Banner", "drivers license", "drivers license", "We Will Rock You", "We Will Rock You", "Let It Go", "Let It Go", he, hp);
  }

  {
    const [he, hp] = look("Camp Rock (2008) and Camp Rock 2", "Camp Rock (2008) e Camp Rock 2");
    add("teen", "camp_rock", "Camp Rock first came out in which year?", "O primeiro Camp Rock estreou em que ano?", "2008", "2008", "2004", "2004", "2012", "2012", "2016", "2016", he, hp);
    add("teen", "camp_rock", "Who plays Mitchie Torres in Camp Rock?", "Quem interpreta Mitchie Torres em Camp Rock?", "Demi Lovato", "Demi Lovato", "Miley Cyrus", "Miley Cyrus", "Selena Gomez", "Selena Gomez", "Olivia Rodrigo", "Olivia Rodrigo", he, hp);
    add("teen", "camp_rock", "Who plays Shane Gray in Camp Rock?", "Quem interpreta Shane Gray em Camp Rock?", "Joe Jonas", "Joe Jonas", "Nick Jonas", "Nick Jonas", "Kevin Jonas", "Kevin Jonas", "Zac Efron", "Zac Efron", he, hp);
    add("teen", "camp_rock", "Who plays Nate in Connect 3?", "Quem interpreta Nate nos Connect 3?", "Nick Jonas", "Nick Jonas", "Joe Jonas", "Joe Jonas", "Kevin Jonas", "Kevin Jonas", "Corbin Bleu", "Corbin Bleu", he, hp);
    add("teen", "camp_rock", "Who plays Jason in Connect 3?", "Quem interpreta Jason nos Connect 3?", "Kevin Jonas", "Kevin Jonas", "Joe Jonas", "Joe Jonas", "Nick Jonas", "Nick Jonas", "Lucas Grabeel", "Lucas Grabeel", he, hp);
    add("teen", "camp_rock", "What is the name of Shane Gray's band in Camp Rock?", "Como se chama a banda de Shane Gray em Camp Rock?", "Connect 3", "Connect 3", "Camp Star", "Camp Star", "The Wildcats", "The Wildcats", "Big Time Rush", "Big Time Rush", he, hp);
    add("teen", "camp_rock", "What is the sequel to Camp Rock called?", "Como se chama a sequela de Camp Rock?", "Camp Rock 2: The Final Jam", "Camp Rock 2: The Final Jam", "Camp Rock: The Reunion", "Camp Rock: The Reunion", "Camp Star", "Camp Star", "High School Musical 2", "High School Musical 2", he, hp);
    add("teen", "camp_rock", "Camp Rock 2 came out in which year?", "Camp Rock 2 estreou em que ano?", "2010", "2010", "2008", "2008", "2014", "2014", "2006", "2006", he, hp);
    add("teen", "camp_rock", "In Camp Rock 2, what is the rival camp called?", "Em Camp Rock 2, como se chama o campo rival?", "Camp Star", "Camp Star", "Camp Rock", "Camp Rock", "East High", "East High", "Camp Half-Blood", "Camp Half-Blood", he, hp);
    add("teen", "camp_rock", "The big music contest in the Camp Rock story is called what?", "O grande concurso musical da história de Camp Rock chama-se o quê?", "Final Jam", "Final Jam", "Battle of the Bands", "Battle of the Bands", "The Voice", "The Voice", "American Idol", "American Idol", he, hp);
    add("teen", "camp_rock", "At the start of Camp Rock, Mitchie helps out in which part of camp?", "No início de Camp Rock, Mitchie ajuda em que parte do campo?", "the kitchen", "a cozinha", "the golf shop", "a loja de golfe", "the infirmary", "a enfermaria", "the boat dock only", "só o cais", he, hp);
    add("teen", "camp_rock", "Which of these song titles is from Camp Rock?", "Qual destes títulos de canções é de Camp Rock?", "This Is Me", "This Is Me", "Let It Go", "Let It Go", "A Whole New World", "A Whole New World", "Circle of Life", "Circle of Life", he, hp);
    add("teen", "camp_rock", "Gotta Find You is a song title from which film?", "Gotta Find You é um título de canção de que filme?", "Camp Rock", "Camp Rock", "Frozen", "Frozen", "Moana", "Moana", "Coco", "Coco", he, hp);
    add("teen", "camp_rock", "We Rock is a song title from which film?", "We Rock é um título de canção de que filme?", "Camp Rock", "Camp Rock", "Frozen", "Frozen", "Moana", "Moana", "Shrek", "Shrek", he, hp);
    add("teen", "camp_rock", "Wouldn't Change a Thing is a song title from which film?", "Wouldn't Change a Thing é um título de canção de que filme?", "Camp Rock 2", "Camp Rock 2", "The Lion King", "The Lion King", "Aladdin", "Aladdin", "Coco", "Coco", he, hp);
    add("teen", "camp_rock", "It's On is a song title from which film?", "It's On é um título de canção de que filme?", "Camp Rock 2", "Camp Rock 2", "Encanto", "Encanto", "Soul", "Soul", "Luca", "Luca", he, hp);
    add("teen", "camp_rock", "In Camp Rock, who is Mitchie's main rival at camp?", "Em Camp Rock, quem é a grande rival de Mitchie no campo?", "Tess", "Tess", "Shane", "Shane", "Cinderella", "Cinderela", "Elsa", "Elsa", he, hp);
    add("teen", "camp_rock", "Mitchie Torres's last name is what?", "O apelido de Mitchie é qual?", "Torres", "Torres", "Gray", "Gray", "Bolton", "Bolton", "Evans", "Evans", he, hp);
    add("teen", "camp_rock", "Shane's last name in Camp Rock is what?", "O apelido de Shane em Camp Rock é qual?", "Gray", "Gray", "Torres", "Torres", "Jonas", "Jonas", "Efron", "Efron", he, hp);
    add("teen", "camp_rock", "Camp Rock is mainly about what kind of place?", "Camp Rock é sobretudo sobre que tipo de sítio?", "a summer music camp", "um campo de férias de música", "a golf resort", "um resort de golfe", "a space station", "uma estação espacial", "a cooking school in Paris", "uma escola de cozinha em Paris", he, hp);
    add("teen", "camp_rock", "The Jonas Brothers play which people in Camp Rock?", "Os Jonas Brothers interpretam quem em Camp Rock?", "three brothers in a band", "três irmãos numa banda", "three golf caddies", "três caddies de golfe", "three teachers", "três professores", "three chefs", "três cozinheiros", he, hp);
    add("teen", "camp_rock", "Camp Rock was released by which channel's movie brand?", "Camp Rock saiu como filme de que canal?", "Disney Channel", "Disney Channel", "Nickelodeon", "Nickelodeon", "Cartoon Network", "Cartoon Network", "BBC", "BBC", he, hp);
  }

  {
    const [he, hp] = look("the sitcom Friends", "a série Friends");
    add("teen", "friends", "In which city do the friends in Friends live?", "Em que cidade vivem os amigos de Friends?", "New York", "Nova Iorque", "London", "Londres", "Los Angeles", "Los Angeles", "Chicago", "Chicago", he, hp);
    add("teen", "friends", "What is the coffee shop in Friends called?", "Como se chama o café em Friends?", "Central Perk", "Central Perk", "Central Park", "Central Park", "Monk's Cafe", "Monk's Cafe", "MacLaren's", "MacLaren's", he, hp);
    add("teen", "friends", "How many seasons of Friends were there?", "Quantas temporadas teve Friends?", "10", "10", "6", "6", "8", "8", "12", "12", he, hp);
    add("teen", "friends", "Friends premiered in which year?", "Friends estreou em que ano?", "1994", "1994", "1989", "1989", "2004", "2004", "1999", "1999", he, hp);
    add("teen", "friends", "Friends ended in which year?", "Friends acabou em que ano?", "2004", "2004", "1994", "1994", "2010", "2010", "1999", "1999", he, hp);
    add("teen", "friends", "What is Ross's job?", "Qual é a profissão do Ross?", "paleontologist", "paleontólogo", "chef", "chefe de cozinha", "actor", "ator", "fashion buyer", "comprador de moda", he, hp);
    add("teen", "friends", "What is Joey's job?", "Qual é a profissão do Joey?", "actor", "ator", "paleontologist", "paleontólogo", "chef", "chefe de cozinha", "lawyer", "advogado", he, hp);
    add("teen", "friends", "What is Monica's main job in the show?", "Qual é a profissão principal da Monica na série?", "chef", "chefe de cozinha", "actor", "atriz", "paleontologist", "paleontóloga", "singer", "cantora", he, hp);
    add("teen", "friends", "Rachel's work, after the coffee shop, is mostly in what field?", "O trabalho da Rachel, depois do café, é sobretudo em que área?", "fashion", "moda", "dinosaurs", "dinossauros", "medicine", "medicina", "law", "direito", he, hp);
    add("teen", "friends", "Phoebe is known for playing which instrument?", "A Phoebe é conhecida por tocar que instrumento?", "guitar", "guitarra", "trumpet", "trompete", "drums", "bateria", "violin", "violino", he, hp);
    add("teen", "friends", "Who was Joey's long-time roommate?", "Quem foi, durante muito tempo, o colega de casa do Joey?", "Chandler", "Chandler", "Ross", "Ross", "Gunther", "Gunther", "Richard", "Richard", he, hp);
    add("teen", "friends", "Which two friends get married to each other?", "Que dois amigos se casam um com o outro?", "Monica and Chandler", "Monica e Chandler", "Phoebe and Joey", "Phoebe e Joey", "Rachel and Gunther", "Rachel e Gunther", "Monica and Joey", "Monica e Joey", he, hp);
    add("teen", "friends", "What is the name of Ross and Rachel's daughter?", "Como se chama a filha do Ross e da Rachel?", "Emma", "Emma", "Ben", "Ben", "Lily", "Lily", "Alex", "Alex", he, hp);
    add("teen", "friends", "What is the name of Ross's son?", "Como se chama o filho do Ross?", "Ben", "Ben", "Emma", "Emma", "Joe", "Joe", "Luke", "Luke", he, hp);
    add("teen", "friends", "What kind of animal is Ross's pet Marcel?", "Marcel, o animal de estimação do Ross, é o quê?", "a monkey", "um macaco", "a duck", "um pato", "a dog", "um cão", "a cat", "um gato", he, hp);
    add("teen", "friends", "Phoebe's twin sister is named what?", "A irmã gémea da Phoebe chama-se o quê?", "Ursula", "Ursula", "Monica", "Monica", "Rachel", "Rachel", "Carol", "Carol", he, hp);
    add("teen", "friends", "Gunther works where?", "O Gunther trabalha onde?", "Central Perk", "Central Perk", "a museum", "um museu", "a hospital", "um hospital", "a fashion magazine", "uma revista de moda", he, hp);
    add("teen", "friends", "Who plays Monica?", "Quem interpreta a Monica?", "Courteney Cox", "Courteney Cox", "Jennifer Aniston", "Jennifer Aniston", "Lisa Kudrow", "Lisa Kudrow", "Julie Bowen", "Julie Bowen", he, hp);
    add("teen", "friends", "Who plays Rachel?", "Quem interpreta a Rachel?", "Jennifer Aniston", "Jennifer Aniston", "Courteney Cox", "Courteney Cox", "Lisa Kudrow", "Lisa Kudrow", "Sofía Vergara", "Sofía Vergara", he, hp);
    add("teen", "friends", "Who plays Phoebe?", "Quem interpreta a Phoebe?", "Lisa Kudrow", "Lisa Kudrow", "Jennifer Aniston", "Jennifer Aniston", "Courteney Cox", "Courteney Cox", "Julie Bowen", "Julie Bowen", he, hp);
    add("teen", "friends", "Who plays Joey?", "Quem interpreta o Joey?", "Matt LeBlanc", "Matt LeBlanc", "Matthew Perry", "Matthew Perry", "David Schwimmer", "David Schwimmer", "Ed O'Neill", "Ed O'Neill", he, hp);
    add("teen", "friends", "Who plays Chandler?", "Quem interpreta o Chandler?", "Matthew Perry", "Matthew Perry", "Matt LeBlanc", "Matt LeBlanc", "David Schwimmer", "David Schwimmer", "Ty Burrell", "Ty Burrell", he, hp);
    add("teen", "friends", "Who plays Ross?", "Quem interpreta o Ross?", "David Schwimmer", "David Schwimmer", "Matthew Perry", "Matthew Perry", "Matt LeBlanc", "Matt LeBlanc", "Eric Stonestreet", "Eric Stonestreet", he, hp);
    add("teen", "friends", "What is Joey's last name?", "Qual é o apelido do Joey?", "Tribbiani", "Tribbiani", "Geller", "Geller", "Bing", "Bing", "Green", "Green", he, hp);
    add("teen", "friends", "What is Monica and Ross's last name?", "Qual é o apelido da Monica e do Ross?", "Geller", "Geller", "Green", "Green", "Bing", "Bing", "Buffay", "Buffay", he, hp);
    add("teen", "friends", "What is Rachel's last name?", "Qual é o apelido da Rachel?", "Green", "Green", "Geller", "Geller", "Bing", "Bing", "Buffay", "Buffay", he, hp);
    add("teen", "friends", "What is Chandler's last name?", "Qual é o apelido do Chandler?", "Bing", "Bing", "Geller", "Geller", "Tribbiani", "Tribbiani", "Green", "Green", he, hp);
    add("teen", "friends", "What is Phoebe's last name?", "Qual é o apelido da Phoebe?", "Buffay", "Buffay", "Green", "Green", "Bing", "Bing", "Geller", "Geller", he, hp);
    add("teen", "friends", "Smelly Cat is associated with which friend?", "Smelly Cat está ligado a que amigo?", "Phoebe", "Phoebe", "Joey", "Joey", "Ross", "Ross", "Gunther", "Gunther", he, hp);
    add("teen", "friends", "Friends is what kind of television show?", "Friends é que tipo de programa?", "a sitcom", "uma sitcom", "a nature documentary", "um documentário de natureza", "a news broadcast", "um noticiário", "a cooking competition", "um concurso de cozinha", he, hp);
    add("teen", "friends", "On which American network did Friends first air?", "Em que canal americano Friends estreou?", "NBC", "NBC", "BBC", "BBC", "HBO", "HBO", "Disney Channel", "Disney Channel", he, hp);
  }

  {
    const [he, hp] = look("the sitcom Modern Family", "a série Modern Family");
    add("teen", "modern_family", "Modern Family is filmed in the style of what?", "Modern Family é filmada no estilo de quê?", "a mockumentary", "um falso documentário", "a silent film", "um filme mudo", "a cartoon", "um desenho animado", "a news quiz", "um concurso de notícias", he, hp);
    add("teen", "modern_family", "Modern Family is set in which city?", "Modern Family passa-se em que cidade?", "Los Angeles", "Los Angeles", "New York", "Nova Iorque", "Chicago", "Chicago", "Miami", "Miami", he, hp);
    add("teen", "modern_family", "Modern Family premiered in which year?", "Modern Family estreou em que ano?", "2009", "2009", "1994", "1994", "2016", "2016", "2001", "2001", he, hp);
    add("teen", "modern_family", "Modern Family ended in which year?", "Modern Family acabou em que ano?", "2020", "2020", "2009", "2009", "2014", "2014", "2004", "2004", he, hp);
    add("teen", "modern_family", "How many seasons of Modern Family are there?", "Quantas temporadas tem Modern Family?", "11", "11", "6", "6", "10", "10", "8", "8", he, hp);
    add("teen", "modern_family", "Who plays Jay Pritchett?", "Quem interpreta Jay Pritchett?", "Ed O'Neill", "Ed O'Neill", "Ty Burrell", "Ty Burrell", "Eric Stonestreet", "Eric Stonestreet", "Jesse Tyler Ferguson", "Jesse Tyler Ferguson", he, hp);
    add("teen", "modern_family", "Who plays Gloria?", "Quem interpreta a Gloria?", "Sofía Vergara", "Sofía Vergara", "Julie Bowen", "Julie Bowen", "Sarah Hyland", "Sarah Hyland", "Ariel Winter", "Ariel Winter", he, hp);
    add("teen", "modern_family", "Who plays Claire Dunphy?", "Quem interpreta Claire Dunphy?", "Julie Bowen", "Julie Bowen", "Sofía Vergara", "Sofía Vergara", "Julie Andrews", "Julie Andrews", "Courteney Cox", "Courteney Cox", he, hp);
    add("teen", "modern_family", "Who plays Phil Dunphy?", "Quem interpreta Phil Dunphy?", "Ty Burrell", "Ty Burrell", "Ed O'Neill", "Ed O'Neill", "Eric Stonestreet", "Eric Stonestreet", "Matt LeBlanc", "Matt LeBlanc", he, hp);
    add("teen", "modern_family", "Who plays Mitchell Pritchett?", "Quem interpreta Mitchell Pritchett?", "Jesse Tyler Ferguson", "Jesse Tyler Ferguson", "Eric Stonestreet", "Eric Stonestreet", "Ty Burrell", "Ty Burrell", "David Schwimmer", "David Schwimmer", he, hp);
    add("teen", "modern_family", "Who plays Cameron Tucker?", "Quem interpreta Cameron Tucker?", "Eric Stonestreet", "Eric Stonestreet", "Jesse Tyler Ferguson", "Jesse Tyler Ferguson", "Ed O'Neill", "Ed O'Neill", "Matt LeBlanc", "Matt LeBlanc", he, hp);
    add("teen", "modern_family", "Gloria is from which country?", "A Gloria é de que país?", "Colombia", "Colômbia", "Spain", "Espanha", "Mexico", "México", "Brazil", "Brasil", he, hp);
    add("teen", "modern_family", "Phil Dunphy works as what?", "O Phil Dunphy trabalha como quê?", "a realtor", "um agente imobiliário", "a chef", "um chefe de cozinha", "a paleontologist", "um paleontólogo", "a pilot", "um piloto", he, hp);
    add("teen", "modern_family", "Stella is Jay's what?", "Stella é o quê do Jay?", "dog", "cadela", "daughter", "filha", "car", "carro", "boat", "barco", he, hp);
    add("teen", "modern_family", "Manny is whose son from before her marriage to Jay?", "Manny é filho de quem, de antes do casamento com o Jay?", "Gloria", "Gloria", "Claire", "Claire", "Haley", "Haley", "Alex", "Alex", he, hp);
    add("teen", "modern_family", "Lily is the daughter of which couple?", "Lily é filha de que casal?", "Mitchell and Cameron", "Mitchell e Cameron", "Phil and Claire", "Phil e Claire", "Jay and Gloria", "Jay e Gloria", "Luke and Alex", "Luke e Alex", he, hp);
    add("teen", "modern_family", "Haley, Alex and Luke are the children of which couple?", "Haley, Alex e Luke são filhos de que casal?", "Phil and Claire", "Phil e Claire", "Jay and Gloria", "Jay e Gloria", "Mitchell and Cameron", "Mitchell e Cameron", "Joey and Phoebe", "Joey e Phoebe", he, hp);
    add("teen", "modern_family", "Joe is the young son of which couple?", "Joe é o filho pequeno de que casal?", "Jay and Gloria", "Jay e Gloria", "Phil and Claire", "Phil e Claire", "Mitchell and Cameron", "Mitchell e Cameron", "Ross and Rachel", "Ross e Rachel", he, hp);
    add("teen", "modern_family", "What is Claire's family name after marriage?", "Qual é o apelido da Claire depois de casar?", "Dunphy", "Dunphy", "Pritchett", "Pritchett", "Tucker", "Tucker", "Delgado", "Delgado", he, hp);
    add("teen", "modern_family", "Jay's family name is what?", "O apelido do Jay é qual?", "Pritchett", "Pritchett", "Dunphy", "Dunphy", "Tucker", "Tucker", "Bing", "Bing", he, hp);
    add("teen", "modern_family", "Which Dunphy sister is known as the very studious one?", "Qual das irmãs Dunphy é a muito estudiosa?", "Alex", "Alex", "Haley", "Haley", "Lily", "Lily", "Gloria", "Gloria", he, hp);
    add("teen", "modern_family", "Which Dunphy child is the boy?", "Qual dos filhos Dunphy é o rapaz?", "Luke", "Luke", "Manny", "Manny", "Joe", "Joe", "Phil", "Phil", he, hp);
    add("teen", "modern_family", "Who is the older Dunphy daughter?", "Quem é a filha mais velha dos Dunphy?", "Haley", "Haley", "Alex", "Alex", "Lily", "Lily", "Claire", "Claire", he, hp);
    add("teen", "modern_family", "Cameron Tucker is Mitchell's what?", "Cameron Tucker é o quê do Mitchell?", "husband", "marido", "brother", "irmão", "boss", "patrão", "nephew", "sobrinho", he, hp);
    add("teen", "modern_family", "Claire and Mitchell are Jay's what?", "Claire e Mitchell são o quê do Jay?", "adult children", "filhos adultos", "parents", "pais", "cousins only", "apenas primos", "neighbours", "vizinhos", he, hp);
  }

  const movies = [
    ["teen", "movies", "In Frozen, who has ice powers?", "Em Frozen, quem tem poderes de gelo?", "Elsa", "Elsa", "Anna", "Anna", "Moana", "Moana", "Belle", "Belle"],
    ["teen", "movies", "In Frozen, who is Elsa's sister?", "Em Frozen, quem é a irmã da Elsa?", "Anna", "Anna", "Moana", "Moana", "Merida", "Merida", "Ariel", "Ariel"],
    ["teen", "movies", "Who voices Elsa in the film Frozen?", "Quem dá voz a Elsa no filme Frozen?", "Idina Menzel", "Idina Menzel", "Kristen Bell", "Kristen Bell", "Demi Lovato", "Demi Lovato", "Adele", "Adele"],
    ["teen", "movies", "Who voices Anna in Frozen?", "Quem dá voz a Anna em Frozen?", "Kristen Bell", "Kristen Bell", "Idina Menzel", "Idina Menzel", "Mandy Moore", "Mandy Moore", "Lea Michele", "Lea Michele"],
    ["teen", "movies", "What is the snowman in Frozen called?", "Como se chama o boneco de neve em Frozen?", "Olaf", "Olaf", "Sven", "Sven", "Marshmallow", "Marshmallow", "Baymax", "Baymax"],
    ["teen", "movies", "The kingdom in Frozen is called what?", "O reino em Frozen chama-se o quê?", "Arendelle", "Arendelle", "Agrabah", "Agrabah", "Genovia", "Genovia", "Berk", "Berk"],
    ["teen", "movies", "Moana is set in which broad part of the world?", "Moana passa-se em que zona do mundo?", "Polynesia", "a Polinésia", "the Alps", "os Alpes", "the Arctic", "o Ártico", "the Sahara", "o Saara"],
    ["teen", "movies", "Who is the demigod Moana sails with?", "Com que semideus é que a Moana navega?", "Maui", "Maui", "Hercules", "Hércules", "Thor", "Thor", "Poseidon", "Posídon"],
    ["teen", "movies", "Who voices Maui in Moana?", "Quem dá voz a Maui em Moana?", "Dwayne Johnson", "Dwayne Johnson", "The Rock's stunt double only", "só um duplo", "Lin-Manuel Miranda", "Lin-Manuel Miranda", "John Legend", "John Legend"],
    ["teen", "movies", "In Moana, what kind of animal is Heihei?", "Em Moana, Heihei é que animal?", "a rooster", "um galo", "a pig", "um porco", "a shark", "um tubarão", "a crab", "um caranguejo"],
    ["teen", "movies", "Encanto is set in which country?", "Encanto passa-se em que país?", "Colombia", "Colômbia", "Mexico", "México", "Spain", "Espanha", "Brazil", "Brasil"],
    ["teen", "movies", "In Encanto, which Madrigal does not think she has a gift?", "Em Encanto, qual Madrigal acha que não tem um dom?", "Mirabel", "Mirabel", "Isabela", "Isabela", "Luisa", "Luisa", "Antonio", "Antonio"],
    ["teen", "movies", "In Encanto, who is super strong?", "Em Encanto, quem tem uma força enorme?", "Luisa", "Luisa", "Mirabel", "Mirabel", "Dolores", "Dolores", "Camilo", "Camilo"],
    ["teen", "movies", "In Encanto, who grows flowers?", "Em Encanto, quem faz crescer flores?", "Isabela", "Isabela", "Luisa", "Luisa", "Bruno", "Bruno", "Felix", "Felix"],
    ["teen", "movies", "In Encanto, who has visions of the future?", "Em Encanto, quem tem visões do futuro?", "Bruno", "Bruno", "Camilo", "Camilo", "Antonio", "Antonio", "Agustin", "Agustin"],
    ["teen", "movies", "The family in Encanto is called what?", "A família em Encanto chama-se o quê?", "Madrigal", "Madrigal", "Dunphy", "Dunphy", "Pritchett", "Pritchett", "Geller", "Geller"],
    ["teen", "movies", "Which of these song titles is from Encanto?", "Qual destes títulos de canções é de Encanto?", "We Don't Talk About Bruno", "We Don't Talk About Bruno", "Let It Go", "Let It Go", "How Far I'll Go", "How Far I'll Go", "A Whole New World", "A Whole New World"],
    ["teen", "movies", "Coco is built around which Mexican tradition?", "Coco gira à volta de que tradição mexicana?", "Día de Muertos", "o Dia dos Mortos", "Carnival in Rio", "o Carnaval do Rio", "a bullfight", "uma tourada", "a golf open", "um open de golfe"],
    ["teen", "movies", "What is the boy in Coco called?", "Como se chama o rapaz em Coco?", "Miguel", "Miguel", "Luca", "Luca", "Hiro", "Hiro", "Russell", "Russell"],
    ["teen", "movies", "Inside Out is about the emotions inside whose mind?", "Inside Out passa-se na mente de quem?", "Riley", "Riley", "Mirabel", "Mirabel", "Moana", "Moana", "Merida", "Merida"],
    ["teen", "movies", "In Inside Out, which emotion is yellow and very cheerful?", "Em Inside Out, que emoção é amarela e muito alegre?", "Joy", "Alegria", "Sadness", "Tristeza", "Anger", "Raiva", "Fear", "Medo"],
    ["teen", "movies", "In Inside Out, which emotion is blue?", "Em Inside Out, que emoção é azul?", "Sadness", "Tristeza", "Joy", "Alegria", "Disgust", "Nojo", "Anger", "Raiva"],
    ["teen", "movies", "Woody and Buzz Lightyear are toys in which films?", "Woody e Buzz Lightyear são brinquedos de que filmes?", "Toy Story", "Toy Story", "Cars", "Carros", "Shrek", "Shrek", "Up", "Up"],
    ["teen", "movies", "In Finding Nemo, what kind of fish is Nemo?", "Em À Procura de Nemo, Nemo é que tipo de peixe?", "a clownfish", "um peixe-palhaço", "a shark", "um tubarão", "a blue tang", "um cirurgião-patela", "a whale", "uma baleia"],
    ["teen", "movies", "In Finding Nemo, Dory is famous for trouble with what?", "Em À Procura de Nemo, a Dory tem dificuldade com o quê?", "memory", "a memória", "flying", "voar", "cooking", "cozinhar", "golf", "o golfe"],
    ["teen", "movies", "Shrek is what kind of creature?", "Shrek é que tipo de criatura?", "an ogre", "um ogre", "a donkey", "um burro", "a dragon", "um dragão", "a prince", "um príncipe"],
    ["teen", "movies", "Who is Shrek's talking animal friend?", "Quem é o amigo falante do Shrek?", "Donkey", "o Burro", "Puss in Boots only in film one", "só o Gato", "Fiona", "Fiona", "Dragon", "a Dragão"],
    ["teen", "movies", "Hogwarts is the school in which stories?", "Hogwarts é a escola de que histórias?", "Harry Potter", "Harry Potter", "Percy Jackson", "Percy Jackson", "The Hunger Games", "Os Jogos da Fome", "Narnia", "Nárnia"],
    ["teen", "movies", "Which of these is a Hogwarts house?", "Qual destes é uma casa de Hogwarts?", "Gryffindor", "Gryffindor", "Camp Star", "Camp Star", "District 12", "Distrito 12", "Genovia", "Genovia"],
    ["teen", "movies", "Harry Potter's owl is named what?", "A coruja do Harry Potter chama-se o quê?", "Hedwig", "Hedwig", "Errol", "Errol", "Scabbers", "Scabbers", "Crookshanks", "Crookshanks"],
    ["teen", "movies", "The sport played on broomsticks at Hogwarts is called what?", "O desporto jogado em vassouras em Hogwarts chama-se o quê?", "Quidditch", "Quidditch", "football", "futebol", "polo", "polo", "lacrosse", "lacrosse"],
    ["teen", "movies", "The train platform for Hogwarts is numbered what?", "A plataforma do comboio para Hogwarts tem que número?", "nine and three quarters", "nove e três quartos", "platform 1", "plataforma 1", "platform 10", "plataforma 10", "platform 4", "plataforma 4"],
    ["teen", "movies", "In the Harry Potter stories, Hermione's last name is what?", "Nas histórias de Harry Potter, o apelido da Hermione é qual?", "Granger", "Granger", "Weasley", "Weasley", "Potter", "Potter", "Malfoy", "Malfoy"],
    ["teen", "movies", "Ron's last name in Harry Potter is what?", "O apelido do Ron em Harry Potter é qual?", "Weasley", "Weasley", "Granger", "Granger", "Potter", "Potter", "Black", "Black"],
    ["teen", "movies", "In High School Musical, Troy Bolton is played by whom?", "Em High School Musical, quem interpreta Troy Bolton?", "Zac Efron", "Zac Efron", "Corbin Bleu", "Corbin Bleu", "Joe Jonas", "Joe Jonas", "Ashton Kutcher", "Ashton Kutcher"],
    ["teen", "movies", "In High School Musical, Gabriella is played by whom?", "Em High School Musical, quem interpreta Gabriella?", "Vanessa Hudgens", "Vanessa Hudgens", "Ashley Tisdale", "Ashley Tisdale", "Demi Lovato", "Demi Lovato", "Miley Cyrus", "Miley Cyrus"],
    ["teen", "movies", "The school team name in High School Musical is what?", "O nome da equipa da escola em High School Musical é qual?", "Wildcats", "Wildcats", "Eagles", "Eagles", "Sharks", "Sharks", "Lions", "Lions"],
    ["teen", "movies", "In The Princess Diaries, Mia learns she is a princess of where?", "Em O Diário da Princesa, Mia descobre que é princesa de onde?", "Genovia", "Genovia", "Genovia's neighbour Agrabah", "Agrabah", "Arendelle", "Arendelle", "Portugal", "Portugal"],
    ["teen", "movies", "Who plays Mia in The Princess Diaries?", "Quem interpreta Mia em O Diário da Princesa?", "Anne Hathaway", "Anne Hathaway", "Julie Andrews", "Julie Andrews", "Lindsay Lohan", "Lindsay Lohan", "Emma Watson", "Emma Watson"],
    ["teen", "movies", "Who plays Mia's royal grandmother?", "Quem interpreta a avó real da Mia?", "Julie Andrews", "Julie Andrews", "Anne Hathaway", "Anne Hathaway", "Meryl Streep", "Meryl Streep", "Helen Mirren", "Helen Mirren"],
    ["teen", "movies", "In How to Train Your Dragon, what is the dragon's name?", "Em Como Treinares o Teu Dragão, como se chama o dragão?", "Toothless", "Banguela", "Draco", "Draco", "Smaug", "Smaug", "Elliott", "Elliott"],
    ["teen", "movies", "The Viking boy in How to Train Your Dragon is named what?", "O rapaz viking em Como Treinares o Teu Dragão chama-se o quê?", "Hiccup", "Soluço", "Jack", "Jack", "Finn", "Finn", "Hiro", "Hiro"],
    ["teen", "movies", "Spider-Man: Into the Spider-Verse follows which young hero?", "Spider-Man: Into the Spider-Verse segue que jovem herói?", "Miles Morales", "Miles Morales", "Peter Parker only", "só Peter Parker", "Tony Stark", "Tony Stark", "Bruce Wayne", "Bruce Wayne"],
    ["teen", "movies", "In The Lion King, the lion cub who becomes king is named what?", "Em O Rei Leão, o leãozinho que se torna rei chama-se o quê?", "Simba", "Simba", "Nala", "Nala", "Scar", "Scar", "Mufasa", "Mufasa"],
    ["teen", "movies", "In The Lion King, Simba's father is named what?", "Em O Rei Leão, o pai do Simba chama-se o quê?", "Mufasa", "Mufasa", "Scar", "Scar", "Timon", "Timon", "Rafiki", "Rafiki"],
    ["teen", "movies", "Timon and Pumbaa in The Lion King are which animals?", "Timon e Pumbaa em O Rei Leão são que animais?", "a meerkat and a warthog", "um suricata e um javali", "two lions", "dois leões", "two birds", "duas aves", "two hyenas", "duas hienas"],
    ["teen", "movies", "Aladdin takes place in a city called what?", "Aladdin passa-se numa cidade chamada o quê?", "Agrabah", "Agrabah", "Arendelle", "Arendelle", "Atlantica", "Atlantica", "Paris", "Paris"],
    ["teen", "movies", "In the 1992 film Aladdin, the Genie was voiced by whom?", "No filme Aladdin de 1992, quem deu voz ao Génio?", "Robin Williams", "Robin Williams", "Will Smith", "Will Smith", "Eddie Murphy", "Eddie Murphy", "Jim Carrey", "Jim Carrey"],
    ["teen", "movies", "The Little Mermaid is named what?", "A Pequena Sereia chama-se o quê?", "Ariel", "Ariel", "Belle", "Bela", "Jasmine", "Jasmine", "Moana", "Moana"],
    ["teen", "movies", "In The Little Mermaid, Sebastian is what kind of animal?", "Em A Pequena Sereia, Sebastian é que animal?", "a crab", "um caranguejo", "a fish", "um peixe", "a seagull", "uma gaivota", "a lobster", "uma lagosta"],
    ["teen", "movies", "In Beauty and the Beast, the inventor's daughter is named what?", "Em A Bela e o Monstro, a filha do inventor chama-se o quê?", "Belle", "Bela", "Cinderella", "Cinderela", "Aurora", "Aurora", "Snow White", "Branca de Neve"],
    ["teen", "movies", "Cinderella has to leave the ball when?", "A Cinderela tem de sair do baile quando?", "at midnight", "à meia-noite", "at noon", "ao meio-dia", "at sunrise", "ao nascer do sol", "after three songs", "ao fim de três canções"],
    ["teen", "movies", "In Tangled, the girl with the very long hair is named what?", "Em Entrelaçados, a rapariga do cabelo muito comprido chama-se o quê?", "Rapunzel", "Rapunzel", "Merida", "Merida", "Anna", "Anna", "Megara", "Megara"],
    ["teen", "movies", "Brave's heroine Merida lives in a story set where?", "A heroína Merida, de Brave, vive numa história passada onde?", "Scotland", "Escócia", "Portugal", "Portugal", "Japan", "Japão", "Brazil", "Brasil"],
    ["teen", "movies", "In Zootopia, Judy Hopps is what kind of animal?", "Em Zootopia, Judy Hopps é que animal?", "a rabbit", "uma coelha", "a fox", "uma raposa", "a lion", "uma leoa", "a sloth", "uma preguiça"],
    ["teen", "movies", "Baymax is the inflatable robot in which film?", "Baymax é o robot insuflável de que filme?", "Big Hero 6", "Big Hero 6", "WALL-E", "WALL-E", "Robots", "Robots", "Iron Man", "Iron Man"],
    ["teen", "movies", "Ratatouille is about a rat who wants to do what in Paris?", "Ratatouille é sobre um rato que quer fazer o quê em Paris?", "cook", "cozinhar", "play golf", "jogar golfe", "drive races", "conduzir corridas", "sing opera", "cantar ópera"],
    ["teen", "movies", "In Up, the house flies because of what?", "Em Up, a casa voa por causa de quê?", "a huge bunch of balloons", "um enorme ramo de balões", "a rocket engine", "um motor de foguetão", "a tornado", "um tornado", "a magic carpet", "um tapete mágico"],
    ["teen", "movies", "WALL-E is what kind of character?", "WALL-E é que tipo de personagem?", "a robot", "um robot", "a rat", "um rato", "a clownfish", "um peixe-palhaço", "a superhero dad", "um pai super-herói"],
    ["teen", "movies", "The Incredibles is about a family of what?", "The Incredibles é sobre uma família de quê?", "superheroes", "super-heróis", "chefs", "cozinheiros", "musicians", "músicos", "golfers", "golfistas"],
    ["teen", "movies", "In Monsters, Inc., the city is powered by children's what, in the first film?", "Em Monstros e Companhia, a cidade é alimentada, no primeiro filme, pelo quê das crianças?", "screams", "gritos", "laughter only", "só risos", "homework", "trabalhos de casa", "songs", "canções"],
    ["teen", "movies", "Sulley's little human friend in Monsters, Inc. is named what?", "A amiga humana pequena do Sulley em Monstros e Companhia chama-se o quê?", "Boo", "Boo", "Boo-Boo the bear", "o urso", "Riley", "Riley", "Dot", "Dot"],
    ["teen", "movies", "Lightning McQueen is a race car in which films?", "Lightning McQueen é um carro de corrida de que filmes?", "Cars", "Carros", "Toy Story", "Toy Story", "Speed Racer", "Speed Racer", "Turbo", "Turbo"],
    ["teen", "movies", "Luca, the Pixar film, is set in which country?", "Luca, o filme da Pixar, passa-se em que país?", "Italy", "Itália", "Portugal", "Portugal", "Greece", "Grécia", "France", "França"],
    ["teen", "movies", "In Turning Red, Mei turns into what animal?", "Em Turning Red, a Mei transforma-se em que animal?", "a red panda", "um panda-vermelho", "a fox", "uma raposa", "a dragon", "um dragão", "a wolf", "um lobo"],
    ["teen", "movies", "Paddington Bear comes from which country?", "O urso Paddington vem de que país?", "Peru", "Peru", "Canada", "Canadá", "Australia", "Austrália", "Portugal", "Portugal"],
    ["teen", "movies", "Paddington is especially fond of which sandwiches?", "O Paddington gosta especialmente de que sandes?", "marmalade", "de marmelada de laranja", "cheese and onion", "de queijo e cebola", "peanut butter", "de manteiga de amendoim", "ham", "de fiambre"],
    ["teen", "movies", "Charlie Bucket finds a golden ticket to whose factory?", "Charlie Bucket encontra um bilhete dourado para a fábrica de quem?", "Willy Wonka", "Willy Wonka", "Santa Claus", "o Pai Natal", "the Mad Hatter", "o Chapeleiro Louco", "Remy", "Remy"],
    ["teen", "movies", "The Hunger Games heroine is named what?", "A heroína de Os Jogos da Fome chama-se o quê?", "Katniss Everdeen", "Katniss Everdeen", "Hermione Granger", "Hermione Granger", "Bella Swan", "Bella Swan", "Tris Prior", "Tris Prior"],
    ["teen", "movies", "In Wonder, the boy who starts a new school is named what?", "Em Wonder, o rapaz que entra numa escola nova chama-se o quê?", "Auggie Pullman", "Auggie Pullman", "Greg Heffley", "Greg Heffley", "Percy Jackson", "Percy Jackson", "Charlie Bucket", "Charlie Bucket"],
    ["teen", "movies", "Percy Jackson's camp for demigods is called what?", "O campo de semideuses do Percy Jackson chama-se o quê?", "Camp Half-Blood", "Camp Half-Blood", "Camp Rock", "Camp Rock", "Camp Star", "Camp Star", "Hogwarts", "Hogwarts"],
    ["teen", "movies", "The magical world reached through a wardrobe is what?", "O mundo mágico a que se chega por um guarda-roupa é qual?", "Narnia", "Nárnia", "Hogwarts", "Hogwarts", "Oz", "Oz", "Neverland", "a Terra do Nunca"],
  ];
  for (const row of movies) {
    const [level, cat, qen, qpt, aen, apt, w1, w1p, w2, w2p, w3, w3p] = row;
    add(level, cat, qen, qpt, aen, apt, w1, w1p, w2, w2p, w3, w3p, `Look up: ${qen}`, `Procura: ${qpt}`);
  }

  const fashion = [
    ["A little black dress is especially associated with which designer?", "O vestido preto curto ficou muito ligado a que estilista?", "Coco Chanel", "Coco Chanel", "Frida Kahlo", "Frida Kahlo", "Elvis Presley", "Elvis Presley", "Wolfgang Mozart", "Wolfgang Mozart"],
    ["The word denim is often linked to the French phrase serge de where?", "A palavra denim liga-se muitas vezes à expressão francesa serge de onde?", "Nîmes", "Nîmes", "Paris only", "só Paris", "Lyon", "Lião", "Nice", "Nice"],
    ["Haute couture is a French term for what?", "Alta-costura é um termo francês para o quê?", "custom high fashion", "moda de alta-costura feita à medida", "sports shoes", "sapatilhas", "school uniforms only", "só uniformes escolares", "raincoats", "capas de chuva"],
    ["A beret is what kind of hat?", "Uma boina é que tipo de chapéu?", "a soft round cap", "um chapéu macio e redondo", "a tall top hat only", "só uma cartola", "a helmet", "um capacete", "a crown", "uma coroa"],
    ["A kimono is a traditional garment from where?", "Um quimono é uma peça tradicional de onde?", "Japan", "o Japão", "Scotland", "a Escócia", "Mexico", "o México", "Portugal", "Portugal"],
    ["A sari is a traditional garment from where?", "Um sari é uma peça tradicional de onde?", "South Asia", "o Sul da Ásia", "the Arctic", "o Ártico", "Brazil", "o Brasil", "Iceland", "a Islândia"],
    ["A kilt is especially associated with where?", "Um kilt está sobretudo ligado a onde?", "Scotland", "a Escócia", "Japan", "o Japão", "Brazil", "o Brasil", "Egypt", "o Egito"],
    ["Cotton cloth comes from what?", "O algodão vem de quê?", "a plant", "uma planta", "sheep", "ovelhas", "silkworms", "bichos-da-seda", "rocks", "rochas"],
    ["Silk is produced by what?", "A seda é produzida por quê?", "silkworms", "bichos-da-seda", "sheep", "ovelhas", "cotton plants", "algodoeiros", "cows", "vacas"],
    ["Wool for clothes traditionally comes from what?", "A lã para a roupa vem tradicionalmente de quê?", "sheep", "ovelhas", "fish", "peixes", "silkworms", "bichos-da-seda", "bamboo only", "só bambu"],
    ["Linen is made from which plant?", "O linho faz-se de que planta?", "flax", "linho", "cotton", "algodão", "oak trees", "carvalhos", "cactus", "catos"],
    ["Denim is mainly which fibre?", "O ganga é sobretudo que fibra?", "cotton", "algodão", "silk", "seda", "wool", "lã", "glass", "vidro"],
    ["In painting, the traditional primary colours are which set?", "Na pintura, as cores primárias tradicionais são quais?", "red, yellow and blue", "vermelho, amarelo e azul", "green, orange and purple", "verde, laranja e roxo", "black and white only", "só preto e branco", "pink and brown", "rosa e castanho"],
    ["Sustainable fashion mainly means what?", "Moda sustentável quer dizer sobretudo o quê?", "clothes made with less waste and a longer life", "roupa com menos desperdício e vida mais longa", "clothes that can only be worn once", "roupa de usar uma vez", "clothes with no colour", "roupa sem cor", "clothes that are always silk", "roupa sempre de seda"],
    ["A zipper is used to do what?", "Um fecho de correr serve para quê?", "fasten clothes or bags", "fechar roupa ou malas", "cook soup", "cozinhar sopa", "hit a golf ball", "bater numa bola de golfe", "measure temperature", "medir a temperatura"],
    ["Sneakers are mainly what?", "Sapatilhas são sobretudo o quê?", "sports shoes", "sapatos de desporto", "formal hats", "chapéus formais", "winter coats", "casacos de inverno", "silk scarves", "lenços de seda"],
    ["Polka dots are what kind of pattern?", "As bolinhas são que tipo de padrão?", "spots", "pintas", "stripes", "riscas", "checks", "xadrez", "plaids only in Scotland", "só tartan"],
    ["Stripes are what kind of pattern?", "As riscas são que tipo de padrão?", "lines", "linhas", "spots", "pintas", "flowers only", "só flores", "animals", "animais"],
    ["Second-hand clothes are clothes that are what?", "Roupa em segunda mão é roupa que é o quê?", "already owned by someone else before", "já teve outro dono", "always brand new", "sempre nova", "made of paper", "feita de papel", "illegal to wear", "ilegal de usar"],
    ["Vintage clothes come from what?", "Roupa vintage vem de quê?", "an earlier time", "uma época anterior", "only next year's shops", "só das lojas do ano que vem", "the sea", "o mar", "a chemistry lab", "um laboratório de química"],
    ["A mannequin in a shop is used to do what?", "Um manequim numa loja serve para quê?", "display clothes", "mostrar roupa", "caddie for golf", "levar os tacos", "bake bread", "cozer pão", "forecast weather", "prever o tempo"],
    ["Sunglasses are mainly for what?", "Os óculos de sol servem sobretudo para quê?", "protecting eyes from bright light", "proteger os olhos da luz forte", "hearing music", "ouvir música", "keeping score in golf", "marcar o score", "cooking", "cozinhar"],
    ["Pajamas are clothes for what?", "O pijama é roupa para quê?", "sleeping", "dormir", "swimming races", "provas de natação", "weddings only", "só casamentos", "mountain climbing only", "só alpinismo"],
    ["A blazer is a kind of what?", "Um blazer é um tipo de quê?", "jacket", "casaco", "shoe", "sapato", "hat", "chapéu", "sock", "meia"],
    ["Salsa, the jeans label, is a brand from which country?", "A Salsa, marca de ganga, é de que país?", "Portugal", "Portugal", "Japan", "Japão", "Canada", "Canadá", "Sweden", "Suécia"],
    ["Complementary colours sit where on a colour wheel?", "As cores complementares ficam onde numa roda das cores?", "opposite each other", "opostas uma à outra", "in the same spot", "no mesmo sítio", "only outside the wheel", "só fora da roda", "they are always both grey", "são sempre as duas cinzentas"],
  ];
  for (const row of fashion) {
    add("teen", "fashion", row[0], row[1], row[2], row[3], row[4], row[5], row[6], row[7], row[8], row[9], "Look up the fashion fact.", "Procura este facto de moda.");
  }

  const music = [
    ["How many strings does a standard guitar have?", "Quantas cordas tem uma guitarra normal?", "6", "6", "4", "4", "5", "5", "8", "8"],
    ["How many strings does a standard violin have?", "Quantas cordas tem um violino normal?", "4", "4", "6", "6", "5", "5", "8", "8"],
    ["A flute belongs to which instrument family?", "A flauta pertence a que família de instrumentos?", "woodwind", "sopros de madeira", "brass", "metais", "strings", "cordas", "percussion", "percussão"],
    ["A trumpet belongs to which instrument family?", "Um trompete pertence a que família?", "brass", "metais", "woodwind", "sopros de madeira", "strings", "cordas", "keyboard", "teclas"],
    ["Drums belong to which instrument family?", "A bateria pertence a que família?", "percussion", "percussão", "brass", "metais", "woodwind", "sopros", "strings", "cordas"],
    ["A violin belongs to which instrument family?", "Um violino pertence a que família?", "strings", "cordas", "brass", "metais", "percussion", "percussão", "woodwind", "sopros"],
    ["In a pop song, the part that repeats and is easy to remember is often the what?", "Numa canção pop, a parte que se repete e é fácil de lembrar é muitas vezes o quê?", "chorus", "refrão", "bridge only", "só a ponte", "key signature", "a armação de clave", "rest", "a pausa"],
    ["Tempo in music means what?", "Tempo, em música, quer dizer o quê?", "the speed", "a velocidade", "the words", "a letra", "the album cover", "a capa", "the volume only", "só o volume"],
    ["Melody means what?", "Melodia quer dizer o quê?", "the main tune", "a linha principal da música", "the drum pattern only", "só o ritmo da bateria", "the price of a ticket", "o preço do bilhete", "the lights", "as luzes"],
    ["Rhythm means what?", "Ritmo quer dizer o quê?", "the pattern of sounds in time", "o padrão dos sons no tempo", "the colour of the stage", "a cor do palco", "the singer's shoes", "os sapatos do cantor", "the language of the words only", "só a língua da letra"],
    ["A duet is performed by how many main singers or players?", "Um dueto é feito por quantos cantores ou músicos principais?", "two", "dois", "one", "um", "four", "quatro", "eight", "oito"],
    ["A cappella means singing how?", "Cantar a cappella quer dizer cantar como?", "without instruments", "sem instrumentos", "only with a full orchestra", "só com orquestra", "only in a whisper", "só a sussurrar", "only in Latin", "só em latim"],
    ["In music, the dynamic piano means what?", "Em música, a dinâmica piano quer dizer o quê?", "soft", "suave", "very fast", "muito rápido", "very loud", "muito forte", "out of tune", "desafinado"],
    ["Forte in music means what?", "Forte, em música, quer dizer o quê?", "loud", "forte", "soft", "suave", "slow", "lento", "silent", "em silêncio"],
    ["A crescendo means the music does what?", "Um crescendo quer dizer que a música faz o quê?", "gradually gets louder", "fica gradualmente mais forte", "stops suddenly", "para de repente", "changes language", "muda de língua", "gets slower only", "fica só mais lenta"],
    ["The Beatles were from which city?", "Os Beatles eram de que cidade?", "Liverpool", "Liverpool", "London", "Londres", "Manchester", "Manchester", "Dublin", "Dublim"],
    ["Which of these was a Beatle?", "Qual destes foi um Beatle?", "Paul McCartney", "Paul McCartney", "Freddie Mercury", "Freddie Mercury", "Elton John", "Elton John", "Mick Jagger", "Mick Jagger"],
    ["Which of these people was the Beatles' drummer?", "Qual destas pessoas foi o baterista dos Beatles?", "Ringo Starr", "Ringo Starr", "Brian May", "Brian May", "Phil Collins", "Phil Collins", "Sting", "Sting"],
    ["John Lennon was in which band?", "John Lennon esteve em que banda?", "The Beatles", "os Beatles", "Queen", "Queen", "ABBA", "ABBA", "The Rolling Stones", "os Rolling Stones"],
    ["George Harrison was in which band?", "George Harrison esteve em que banda?", "The Beatles", "os Beatles", "Coldplay", "Coldplay", "U2", "U2", "Nirvana", "Nirvana"],
    ["Freddie Mercury was the lead singer of which band?", "Freddie Mercury foi o vocalista de que banda?", "Queen", "Queen", "The Beatles", "os Beatles", "ABBA", "ABBA", "Pink Floyd", "Pink Floyd"],
    ["ABBA are from which country?", "Os ABBA são de que país?", "Sweden", "Suécia", "Portugal", "Portugal", "Australia", "Austrália", "Canada", "Canadá"],
    ["Beethoven was a composer from which tradition?", "Beethoven foi um compositor de que tradição?", "German-speaking Europe", "a Europa de língua alemã", "Japan", "o Japão", "Brazil", "o Brasil", "Egypt", "o Egito"],
    ["Mozart was born in which city?", "Mozart nasceu em que cidade?", "Salzburg", "Salzburgo", "Lisbon", "Lisboa", "Paris", "Paris", "Rome", "Roma"],
    ["Vivaldi's famous set of concertos is called what?", "O conjunto famoso de concertos de Vivaldi chama-se o quê?", "The Four Seasons", "As Quatro Estações", "The Four Friends", "Os Quatro Amigos", "The Four Oceans", "Os Quatro Oceanos", "The Four Corners", "Os Quatro Cantos"],
    ["A choir is a group of people who do what?", "Um coro é um grupo de pessoas que faz o quê?", "sing together", "cantam juntas", "only play drums", "só tocam bateria", "only dance silently", "só dançam em silêncio", "paint", "pintam"],
    ["A standard modern piano has how many keys?", "Um piano moderno normal tem quantas teclas?", "88", "88", "61", "61", "12", "12", "52", "52"],
    ["How many musicians are in a string quartet?", "Quantos músicos tem um quarteto de cordas?", "4", "4", "2", "2", "3", "3", "8", "8"],
    ["The person who leads an orchestra with a baton is the what?", "Quem dirige uma orquestra com uma batuta é o quê?", "conductor", "maestro", "goalkeeper", "guarda-redes", "caddie", "caddie", "editor", "editor"],
    ["A bridge in a song is usually what?", "A ponte, numa canção, é normalmente o quê?", "a contrasting section", "uma secção diferente", "the album title", "o título do álbum", "the drummer's chair", "a cadeira do baterista", "the ticket price", "o preço do bilhete"],
  ];
  for (const row of music) {
    add("teen", "music", row[0], row[1], row[2], row[3], row[4], row[5], row[6], row[7], row[8], row[9], "Look up this music fact.", "Procura este facto de música.");
  }

  return rows;
}
