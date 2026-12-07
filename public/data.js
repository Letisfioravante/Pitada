export const categories = [
  ['Todas','grid'], ['Até 30 min','clock'], ['Almoço e jantar','pot'],
  ['Café e lanche','cup'], ['Vegetarianas','leaf']
];

export const recipes = [
  {
    id:'macarrao', title:'Macarrão com molho de tomate', category:'Almoço e jantar', time:25, servings:4, cost:4.5, vegetarian:true, photo:'macarrao.jpg',
    credit:'https://www.pexels.com/photo/delicious-spaghetti-with-tomato-sauce-and-basil-36430172/',
    description:'Um molho caseiro de tomate e alho vira jantar com poucos ingredientes.',
    ingredients:[[350,'g de espaguete'],[5,'tomates maduros'],[2,'dentes de alho'],[1,'colher de sopa de azeite'],[null,'Sal e manjericão a gosto']],
    steps:['Cozinhe o espaguete em água salgada pelo tempo indicado na embalagem. Reserve um pouco da água antes de escorrer.','Pique os tomates e o alho. Refogue o alho no azeite e junte os tomates e uma pitada de sal.','Deixe cozinhar por 12 a 15 minutos, mexendo de vez em quando, até formar um molho.','Misture o macarrão ao molho. Se precisar, adicione um pouco da água reservada. Finalize com manjericão.']
  },
  {
    id:'omelete', title:'Omelete de tomate e ervas', category:'Almoço e jantar', time:15, servings:2, cost:3.7, vegetarian:true, photo:'omelete.jpg',
    credit:'https://www.pexels.com/photo/selective-focus-photography-of-omelette-with-toppings-1437268/',
    description:'Uma omelete macia para um almoço rápido. Use as ervas que tiver em casa.',
    ingredients:[[4,'ovos'],[1,'tomate'],[1,'colher de sopa de óleo'],[null,'Sal, pimenta e cheiro-verde a gosto']],
    steps:['Bata os ovos com um garfo e tempere com sal e pimenta.','Pique o tomate e o cheiro-verde. Refogue o tomate por 2 minutos na frigideira com o óleo.','Despeje os ovos e cozinhe em fogo baixo até firmar. Finalize com cheiro-verde, dobre e sirva.']
  },
  {
    id:'panqueca', title:'Panqueca de banana e aveia', category:'Café e lanche', time:20, servings:2, cost:3.2, vegetarian:true, photo:'panqueca.jpg', credit:'https://www.pexels.com/photo/photo-of-pancakes-with-sliced-banana-on-white-ceramic-plate-4725662/',
    description:'Um jeito simples de aproveitar bananas maduras no café da manhã.',
    ingredients:[[2,'bananas maduras'],[2,'ovos'],[4,'colheres de sopa de aveia'],[1,'colher de chá de óleo'],[null,'Canela a gosto']],
    steps:['Amasse uma banana e reserve a outra para servir. Misture a banana amassada, os ovos, a aveia e a canela.','Unte uma frigideira e aqueça em fogo médio-baixo. Coloque uma porção pequena de massa por vez.','Vire quando as bordas firmarem e doure o outro lado. Sirva com a banana reservada em rodelas.']
  },
  {
    id:'sopa', title:'Sopa simples de legumes', category:'Almoço e jantar', time:40, servings:4, cost:4.1, vegetarian:true, photo:'sopa.jpg', credit:'https://www.pexels.com/photo/delicious-vegetable-soup-in-rustic-setting-32795463/',
    description:'Uma sopa de uma panela só. Funciona com os legumes que você já tem na geladeira.',
    ingredients:[[2,'batatas'],[2,'cenouras'],[1,'abobrinha'],[1,'cebola'],[1,'litro de água'],[1,'colher de sopa de óleo'],[null,'Sal e cheiro-verde a gosto']],
    steps:['Pique a cebola e corte os legumes em cubos.','Refogue a cebola no óleo. Junte a água, a batata e a cenoura e cozinhe por 15 minutos após ferver.','Adicione a abobrinha, tempere com sal e cozinhe até os legumes ficarem macios. Finalize com cheiro-verde.']
  },
  {
    id:'bolo', title:'Bolo de chocolate caseiro', category:'Café e lanche', time:50, servings:8, cost:2.6, vegetarian:true, photo:'bolo.jpg', credit:'https://www.pexels.com/photo/nutty-chocolate-loaf-on-black-metal-grill-9810299/',
    description:'Um bolo simples, feito à mão, para dividir no café da tarde.',
    ingredients:[[2,'ovos'],[1,'xícara de açúcar'],[0.5,'xícara de óleo'],[1,'xícara de leite'],[0.5,'xícara de cacau em pó'],[2,'xícaras de farinha de trigo'],[1,'colher de sopa de fermento químico']],
    steps:['Preaqueça o forno a 180 °C e unte uma forma pequena.','Misture os ovos, o açúcar, o óleo e o leite. Acrescente o cacau e a farinha e mexa até incorporar.','Misture o fermento por último. Asse por cerca de 35 minutos, até um palito sair limpo.']
  },
  {
    id:'arroz-ovo', title:'Arroz de frigideira com ovo', category:'Almoço e jantar', time:15, servings:2, cost:3.4, vegetarian:true,
    photo:'arroz-ovo.jpg', credit:'https://www.pexels.com/photo/fried-egg-on-fried-rice-with-cucumber-slices-9980875/',
    description:'Aproveite arroz já cozido para montar um prato rápido com ovo e cenoura.',
    ingredients:[[2,'xícaras de arroz cozido'],[2,'ovos'],[1,'cenoura pequena'],[2,'cebolinhas'],[1,'colher de sopa de óleo'],[null,'Sal a gosto']],
    steps:['Rale a cenoura e pique a cebolinha. Salteie a cenoura no óleo por 2 minutos.','Junte o arroz e mexa até ficar bem quente. Acerte o sal e finalize com a cebolinha.','Em outra frigideira, frite os ovos até a clara e a gema firmarem. Sirva um sobre cada porção de arroz.']
  },
  {
    id:'lentilha', title:'Lentilha ensopada com pimentão', category:'Almoço e jantar', time:35, servings:4, cost:3.6, vegetarian:true,
    photo:'lentilha.jpg', credit:'https://www.pexels.com/photo/rustic-lentil-stew-with-red-bell-peppers-35646479/',
    description:'Lentilha macia e caldo espesso para servir com o arroz de todo dia.',
    ingredients:[[1,'xícara de lentilha seca'],[1,'pimentão vermelho'],[1,'cebola'],[2,'dentes de alho'],[3,'xícaras de água'],[1,'colher de sopa de óleo'],[null,'Sal e cominho a gosto']],
    steps:['Lave a lentilha. Pique a cebola, o alho e o pimentão.','Refogue os temperos e o pimentão no óleo. Adicione a lentilha, a água e uma pitada de cominho.','Cozinhe com a tampa entreaberta até a lentilha ficar macia, cerca de 25 minutos. Acerte o sal e sirva.']
  },
  {
    id:'batata-rustica', title:'Batata rústica de forno', category:'Almoço e jantar', time:40, servings:3, cost:2.8, vegetarian:true,
    photo:'batata-rustica.jpg', credit:'https://www.pexels.com/photo/roasted-potato-wedges-with-herbs-on-baking-tray-38950968/',
    description:'Dourada por fora e macia por dentro, com a casca e tudo.',
    ingredients:[[600,'g de batata'],[2,'colheres de sopa de óleo'],[1,'colher de chá de páprica'],[null,'Sal e alecrim a gosto']],
    steps:['Aqueça o forno a 220 °C. Lave e seque as batatas e corte em gomos do mesmo tamanho.','Misture os gomos com o óleo, a páprica, o sal e o alecrim. Espalhe em uma assadeira, deixando espaço entre eles.','Asse por 30 a 35 minutos, virando na metade do tempo, até os gomos dourarem.']
  },
  {
    id:'milho', title:'Milho cozido com manteiga', category:'Café e lanche', time:25, servings:4, cost:3.1, vegetarian:true,
    photo:'milho.jpg', credit:'https://www.pexels.com/photo/close-up-photo-of-boiled-corns-6194144/',
    description:'Lanche de feira com milho fresco, manteiga e uma pitada de sal.',
    ingredients:[[4,'espigas de milho fresco'],[1,'colher de sopa de manteiga'],[null,'Água para cobrir e sal a gosto']],
    steps:['Retire a palha e os fios. Lave as espigas e corte ao meio se precisar acomodá-las na panela.','Cubra com água e cozinhe em fogo médio até os grãos amaciarem, começando a testar após 15 minutos de fervura.','Escorra, espalhe a manteiga sobre o milho quente e tempere com sal.']
  },
  {
    id:'mingau', title:'Mingau de aveia, banana e canela', category:'Café e lanche', time:10, servings:2, cost:2.9, vegetarian:true,
    photo:'mingau.jpg', credit:'https://www.pexels.com/photo/delicious-banana-cinnamon-oatmeal-breakfast-bowl-28792769/',
    description:'Um café da manhã cremoso que já fica doce com a banana madura.',
    ingredients:[[1,'banana madura'],[5,'colheres de sopa de aveia'],[2,'xícaras de leite'],[null,'Canela a gosto']],
    steps:['Coloque o leite e a aveia em uma panela pequena. Cozinhe em fogo médio, mexendo por 4 a 6 minutos.','Amasse metade da banana e misture ao mingau quando começar a engrossar.','Sirva com a outra metade em rodelas e uma pitada de canela.']
  },
  {
    id:'torrada-ovo', title:'Torrada com ovos mexidos', category:'Café e lanche', time:12, servings:2, cost:3.3, vegetarian:true,
    photo:'torrada-ovo.jpg', credit:'https://www.pexels.com/photo/gourmet-scrambled-egg-and-red-pepper-toast-35672964/',
    description:'Pão crocante e ovos cremosos para começar o dia ou matar a fome à tarde.',
    ingredients:[[4,'fatias de pão'],[3,'ovos'],[1,'colher de chá de manteiga'],[null,'Sal, pimenta e cheiro-verde a gosto']],
    steps:['Doure o pão dos dois lados em uma frigideira. Reserve.','Bata os ovos com uma pitada de sal. Derreta a manteiga em fogo baixo e adicione os ovos.','Mexa até firmarem, retire do fogo e distribua sobre as torradas. Finalize com cheiro-verde.']
  },
  {
    id:'frango-arroz', title:'Arroz com frango de uma panela', category:'Almoço e jantar', time:45, servings:4, cost:6.9, vegetarian:false,
    photo:'frango-arroz.jpg', credit:'https://www.pexels.com/photo/chicken-with-rice-21822134/',
    description:'Arroz cozido no refogado de frango e cenoura, com sabor e pouca louça.',
    ingredients:[[450,'g de frango em cubos'],[1.5,'xícara de arroz cru'],[1,'cenoura'],[1,'cebola'],[2,'dentes de alho'],[3,'xícaras de água quente'],[1,'colher de sopa de óleo'],[null,'Sal e páprica a gosto']],
    steps:['Tempere o frango com sal e páprica. Doure os cubos no óleo em uma panela grande.','Adicione a cebola, o alho e a cenoura picados. Refogue, junte o arroz e misture por 1 minuto.','Adicione a água. Cozinhe em fogo baixo, com a tampa entreaberta, até o arroz ficar macio e o frango atingir 74 °C no centro. Deixe descansar 5 minutos.']
  },
  {
    id:'pure-batata', title:'Purê de batata cremoso', category:'Almoço e jantar', time:25, servings:4, cost:2.6, vegetarian:true,
    photo:'pure-batata.jpg', credit:'https://www.pexels.com/photo/creamy-mashed-potatoes-with-green-onions-30635679/',
    description:'Um acompanhamento simples que vai bem com frango, legumes ou lentilha.',
    ingredients:[[700,'g de batata'],[0.5,'xícara de leite'],[1,'colher de sopa de manteiga'],[null,'Sal e cebolinha a gosto']],
    steps:['Descasque as batatas, corte em cubos e cozinhe em água salgada até ficarem macias.','Escorra e amasse enquanto estão quentes.','Leve ao fogo baixo com a manteiga e adicione leite aos poucos até obter a textura desejada. Finalize com cebolinha.']
  },
  {
    id:'salada-grao', title:'Salada de grão-de-bico', category:'Almoço e jantar', time:15, servings:4, cost:4.7, vegetarian:true,
    photo:'salada-grao.jpg', credit:'https://www.pexels.com/photo/food-in-a-bowl-6750382/',
    description:'Boa para levar na marmita, feita com grão-de-bico já cozido e legumes frescos.',
    ingredients:[[2,'xícaras de grão-de-bico cozido'],[1,'pepino'],[2,'tomates'],[0.5,'cebola roxa'],[1,'limão'],[1,'colher de sopa de azeite'],[null,'Sal e cheiro-verde a gosto']],
    steps:['Escorra o grão-de-bico. Pique o pepino, os tomates, a cebola e o cheiro-verde.','Misture tudo e tempere com o suco de limão, o azeite e o sal.','Deixe descansar por 10 minutos na geladeira, se tiver tempo, para apurar o tempero.']
  },
  {
    id:'beterraba', title:'Salada de beterraba com limão', category:'Almoço e jantar', time:35, servings:4, cost:2.5, vegetarian:true,
    photo:'beterraba.jpg', credit:'https://www.pexels.com/photo/close-up-shot-of-beetroot-salad-8696556/',
    description:'Beterraba macia com um molho simples e fresco de limão.',
    ingredients:[[3,'beterrabas médias'],[1,'limão'],[1,'colher de sopa de azeite'],[null,'Sal e salsinha a gosto']],
    steps:['Descasque as beterrabas e corte em cubos. Cozinhe em água até o garfo entrar com facilidade, cerca de 20 minutos.','Escorra, deixe esfriar e misture com o azeite, o suco de limão e o sal.','Finalize com salsinha picada e sirva fria ou em temperatura ambiente.']
  },
  {
    id:'batata-doce', title:'Batata-doce assada com páprica', category:'Almoço e jantar', time:35, servings:4, cost:2.8, vegetarian:true,
    photo:'batata-doce.jpg', credit:'https://www.pexels.com/photo/bowl-of-delicious-baked-sweet-potatoes-5612346/',
    description:'Cubinhos de batata-doce dourados, bons para acompanhar o almoço ou beliscar.',
    ingredients:[[650,'g de batata-doce'],[1.5,'colher de sopa de óleo'],[1,'colher de chá de páprica'],[null,'Sal e pimenta a gosto']],
    steps:['Preaqueça o forno a 220 °C. Lave a batata-doce e corte em cubos de aproximadamente 2 cm.','Tempere com o óleo, a páprica, o sal e a pimenta. Espalhe os cubos em uma assadeira.','Asse por 25 a 30 minutos, mexendo uma vez, até ficarem macios e dourados.']
  },
  {
    id:'biscoito-aveia', title:'Biscoito de banana e aveia', category:'Café e lanche', time:25, servings:6, cost:1.8, vegetarian:true,
    photo:'biscoito-aveia.jpg', credit:'https://www.pexels.com/photo/homemade-oat-cookies-10781680/',
    description:'Bananas maduras viram biscoitos macios para o café ou a lancheira.',
    ingredients:[[2,'bananas maduras'],[1.25,'xícara de aveia em flocos'],[0.5,'colher de chá de canela'],[null,'Óleo para untar']],
    steps:['Preaqueça o forno a 180 °C. Amasse as bananas e misture com a aveia e a canela.','Forme 12 porções, achate levemente e coloque em uma assadeira untada.','Asse por 15 a 18 minutos. Deixe esfriar na assadeira por alguns minutos para firmarem.']
  },
  {
    id:'rabanada', title:'Rabanada rápida de frigideira', category:'Café e lanche', time:20, servings:3, cost:2.9, vegetarian:true,
    photo:'rabanada.jpg', credit:'https://www.pexels.com/photo/french-toasts-with-cinnamon-15820912/',
    description:'Uma forma de aproveitar pão amanhecido com leite e canela.',
    ingredients:[[6,'fatias grossas de pão amanhecido'],[2,'ovos'],[0.75,'xícara de leite'],[1,'colher de sopa de manteiga'],[2,'colheres de sopa de açúcar'],[null,'Canela a gosto']],
    steps:['Bata os ovos com o leite e um pouco de canela. Passe rapidamente as fatias na mistura.','Derreta um pouco da manteiga em uma frigideira e doure as fatias dos dois lados, em fogo médio.','Misture o açúcar com mais canela e polvilhe sobre as fatias ainda quentes.']
  },
  {
    id:'salada-pepino', title:'Salada de pepino e tomate', category:'Almoço e jantar', time:10, servings:4, cost:2.4, vegetarian:true,
    photo:'salada-pepino.jpg', credit:'https://www.pexels.com/photo/vibrant-vegetable-salad-with-cucumbers-and-tomatoes-37296768/',
    description:'Um acompanhamento fresco com molho de limão e hortelã.',
    ingredients:[[1,'pepino grande'],[3,'tomates'],[1,'limão'],[1,'colher de sopa de azeite'],[null,'Sal e hortelã a gosto']],
    steps:['Lave o pepino e os tomates e corte em pedaços do mesmo tamanho.','Pique a hortelã e misture com o limão, o azeite e o sal.','Tempere a salada na hora de servir para manter o pepino crocante.']
  },
  {
    id:'legumes-forno', title:'Legumes de forno em uma assadeira', category:'Almoço e jantar', time:40, servings:4, cost:3.8, vegetarian:true,
    photo:'legumes-forno.jpg', credit:'https://www.pexels.com/photo/delicious-roasted-vegetables-in-baking-tray-32659125/',
    description:'Misture os legumes que tiver à mão e deixe o forno fazer o resto.',
    ingredients:[[2,'batatas'],[2,'cenouras'],[1,'abobrinha'],[1,'cebola roxa'],[2,'colheres de sopa de óleo'],[null,'Orégano, sal e pimenta a gosto']],
    steps:['Aqueça o forno a 220 °C. Corte a batata e a cenoura em pedaços pequenos, tempere com metade do óleo e asse por 15 minutos.','Corte a abobrinha em pedaços maiores e a cebola em gomos. Misture com o óleo restante, sal, pimenta e orégano.','Junte tudo na assadeira e asse por mais 15 a 20 minutos, até os legumes dourarem.']
  },
  {
    id:'vinagrete', title:'Vinagrete de tomate e cebola', category:'Almoço e jantar', time:10, servings:6, cost:1.7, vegetarian:true,
    photo:'vinagrete.jpg', credit:'https://www.pexels.com/photo/a-close-up-shot-of-a-delicious-pico-de-gallo-6089619/',
    description:'O clássico para acompanhar feijão, mandioca ou pão com ovo.',
    ingredients:[[3,'tomates'],[1,'cebola pequena'],[3,'colheres de sopa de vinagre'],[2,'colheres de sopa de óleo'],[null,'Sal e cheiro-verde a gosto']],
    steps:['Pique os tomates, a cebola e o cheiro-verde em pedaços pequenos.','Misture com o vinagre, o óleo e uma pitada de sal.','Prove e ajuste o tempero. Sirva na hora ou deixe gelar por 15 minutos.']
  },
  {
    id:'pipoca', title:'Pipoca de panela com páprica', category:'Café e lanche', time:10, servings:4, cost:1.4, vegetarian:true,
    photo:'pipoca.jpg', credit:'https://www.pexels.com/photo/close-up-photo-of-a-bowl-of-popcorn-6422042/',
    description:'Pipoca crocante com um tempero simples para dividir.',
    ingredients:[[0.5,'xícara de milho para pipoca'],[2,'colheres de sopa de óleo'],[0.5,'colher de chá de páprica doce'],[null,'Sal a gosto']],
    steps:['Aqueça o óleo com três grãos de milho em uma panela grande tampada.','Quando os grãos estourarem, adicione o restante e tampe. Sacuda a panela de vez em quando e desligue quando os estouros ficarem espaçados.','Transfira para uma tigela e misture com o sal e a páprica.']
  },
  {
    id:'creme-abobora', title:'Creme de abóbora com alho', category:'Almoço e jantar', time:30, servings:4, cost:3.5, vegetarian:true,
    photo:'creme-abobora.jpg', credit:'https://www.pexels.com/photo/pumpkin-soup-dish-in-ceramic-bowl-6072108/',
    description:'Um creme encorpado feito com poucos ingredientes.',
    ingredients:[[650,'g de abóbora descascada'],[1,'cebola'],[2,'dentes de alho'],[3,'xícaras de água'],[1,'colher de sopa de óleo'],[null,'Sal, pimenta e cheiro-verde a gosto']],
    steps:['Corte a abóbora em cubos e pique a cebola e o alho. Refogue os temperos no óleo até perfumar.','Acrescente a abóbora e a água. Ferva até a abóbora ficar bem macia, cerca de 20 minutos.','Triture com um mixer na panela, ou deixe amornar antes de usar o liquidificador. Ajuste a textura com água, tempere e finalize com cheiro-verde.']
  },
  {
    id:'macarrao-alho', title:'Macarrão alho e óleo', category:'Almoço e jantar', time:18, servings:4, cost:3.2, vegetarian:true,
    photo:'macarrao-alho.jpg', credit:'https://www.pexels.com/photo/spaghetti-aglio-e-olio-with-chopped-basil-on-white-plate-11654236/',
    description:'Espaguete, bastante alho e uma boa pitada de salsinha.',
    ingredients:[[400,'g de espaguete'],[6,'dentes de alho'],[4,'colheres de sopa de óleo ou azeite'],[null,'Sal, salsinha e pimenta a gosto']],
    steps:['Cozinhe o espaguete em água salgada conforme a embalagem. Reserve meia xícara da água e escorra.','Fatie o alho e aqueça com o óleo em fogo baixo até dourar levemente.','Junte o macarrão e um pouco da água reservada. Misture até o molho envolver os fios e finalize com salsinha.']
  },
  {
    id:'iogurte-banana', title:'Iogurte com banana e aveia tostada', category:'Café e lanche', time:10, servings:2, cost:3.9, vegetarian:true,
    photo:'iogurte-banana.jpg', credit:'https://www.pexels.com/photo/healthy-granola-yogurt-bowl-with-banana-slices-35663668/',
    description:'Um lanche gelado com aveia crocante feita na frigideira.',
    ingredients:[[340,'g de iogurte natural'],[2,'bananas'],[4,'colheres de sopa de aveia em flocos'],[null,'Canela a gosto']],
    steps:['Toste a aveia em frigideira seca, mexendo sempre, até ficar dourada e perfumada. Deixe esfriar.','Divida o iogurte em duas tigelas e corte as bananas em rodelas.','Cubra com as bananas, a aveia e a canela. Sirva logo para manter a aveia crocante.']
  },
  {
    id:"receita-53076", title:"Pão dourado com omelete dobrada", category:"Café e lanche", time:12, servings:2, cost:2.9, vegetarian:true, photo:"receita-53076.jpg", credit:"https://www.themealdb.com/meal/53076", creditName:"Foto no TheMealDB",
    ingredients:[[4,"fatias de pão"],[3,"ovos"],[1,"colher de chá de manteiga"],[null,"Sal e pimenta a gosto"]],
    steps:["Bata os ovos com sal e pimenta e despeje numa frigideira untada.","Apoie o pão sobre os ovos ainda úmidos. Quando firmarem, vire e dobre as bordas da omelete sobre o pão.","Doure os dois lados e corte ao meio."]
  },
  {
    id:"receita-52965", title:"Batatas de café da manhã com bacon", category:"Café e lanche", time:30, servings:4, cost:4.1, vegetarian:false, photo:"receita-52965.jpg", credit:"https://www.themealdb.com/meal/52965", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de batata"],[80,"g de bacon"],[2,"dentes de alho"],[1,"colher de sopa de óleo"],[null,"Sal e salsinha a gosto"]],
    steps:["Corte a batata em cubos e ferva por 6 minutos. Escorra e seque.","Doure o bacon em uma frigideira grande. Junte a batata e deixe formar uma crosta antes de mexer.","Acrescente o alho picado no último minuto. Finalize com salsinha."]
  },
  {
    id:"receita-53379", title:"Minipanquecas holandesas", category:"Café e lanche", time:45, servings:6, cost:2.5, vegetarian:true, photo:"receita-53379.jpg", credit:"https://www.themealdb.com/meal/53379", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de farinha de trigo"],[0.5,"xícara de farinha integral"],[1,"xícara de leite morno"],[1,"ovo"],[1,"colher de chá de fermento biológico seco"],[2,"colheres de sopa de açúcar"],[null,"Manteiga para untar"]],
    steps:["Misture leite, fermento, açúcar, ovo e as farinhas até obter uma massa lisa. Descanse por 25 minutos.","Unte uma frigideira e pingue pequenas porções com uma colher.","Cozinhe em fogo médio-baixo e vire quando surgirem bolhas. Polvilhe um pouco de açúcar para servir."]
  },
  {
    id:"receita-52967", title:"Mandazi de leite", category:"Café e lanche", time:35, servings:8, cost:1.9, vegetarian:true, photo:"receita-52967.jpg", credit:"https://www.themealdb.com/meal/52967", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de farinha de trigo"],[0.25,"xícara de açúcar"],[1,"ovo"],[0.5,"xícara de leite"],[2,"colheres de chá de fermento químico"],[null,"Óleo para fritar"]],
    steps:["Misture os secos. Junte o ovo e acrescente o leite aos poucos até formar uma massa macia.","Abra a massa com cerca de 1 cm de espessura e corte em triângulos.","Frite poucas unidades por vez em óleo a cerca de 170 °C até dourar dos dois lados. Escorra antes de servir."]
  },
  {
    id:"receita-53363", title:"Mingau de fubá com leite de coco", category:"Café e lanche", time:20, servings:4, cost:2.8, vegetarian:true, photo:"receita-53363.jpg", credit:"https://www.themealdb.com/meal/53363", creditName:"Foto no TheMealDB",
    ingredients:[[0.5,"xícara de fubá fino"],[2,"xícaras de água"],[200,"ml de leite de coco"],[3,"colheres de sopa de leite condensado"],[null,"Canela e noz-moscada a gosto"]],
    steps:["Dissolva o fubá na água fria e adicione o leite de coco.","Cozinhe em fogo baixo por 12 a 15 minutos, mexendo para não empelotar.","Adicione o leite condensado e finalize com canela e noz-moscada."]
  },
  {
    id:"receita-53331", title:"Panqueca de aveia com morango", category:"Café e lanche", time:18, servings:3, cost:3.6, vegetarian:true, photo:"receita-53331.jpg", credit:"https://www.themealdb.com/meal/53331", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de aveia moída"],[0.75,"xícara de leite"],[1,"ovo"],[1,"colher de chá de fermento químico"],[1,"colher de sopa de açúcar"],[100,"g de morango"],[null,"Óleo para untar"]],
    steps:["Misture o ovo, o leite, a aveia e o açúcar. Incorpore o fermento por último.","Em frigideira untada, doure pequenas porções dos dois lados.","Sirva com os morangos lavados e fatiados."]
  },
  {
    id:"receita-53138", title:"Alfajor de doce de leite", category:"Café e lanche", time:60, servings:12, cost:2.6, vegetarian:true, photo:"receita-53138.jpg", credit:"https://www.themealdb.com/meal/53138", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de amido de milho"],[0.75,"xícara de farinha de trigo"],[100,"g de manteiga"],[0.5,"xícara de açúcar"],[2,"gemas"],[180,"g de doce de leite"],[null,"Coco ralado a gosto"]],
    steps:["Bata a manteiga com o açúcar. Junte as gemas, a farinha e o amido. Gele por 20 minutos.","Abra a massa, corte em discos e asse a 170 °C por 10 a 12 minutos. Deixe esfriar.","Una os discos com doce de leite e passe as bordas no coco."]
  },
  {
    id:"receita-53111", title:"Biscoito crocante de aveia e coco", category:"Café e lanche", time:30, servings:10, cost:1.7, vegetarian:true, photo:"receita-53111.jpg", credit:"https://www.themealdb.com/meal/53111", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de aveia em flocos"],[0.5,"xícara de coco ralado"],[0.75,"xícara de farinha"],[75,"g de manteiga"],[0.5,"xícara de açúcar"],[2,"colheres de sopa de mel"],[0.5,"colher de chá de bicarbonato"]],
    steps:["Misture os secos. Derreta a manteiga com o mel e incorpore.","Faça pequenas bolas e achate sobre uma assadeira forrada, deixando espaço entre elas.","Asse a 170 °C por 12 a 15 minutos. Espere esfriar para ficarem crocantes."]
  },
  {
    id:"receita-53380", title:"Bolo de maçã e canela", category:"Café e lanche", time:55, servings:8, cost:2.5, vegetarian:true, photo:"receita-53380.jpg", credit:"https://www.themealdb.com/meal/53380", creditName:"Foto no TheMealDB",
    ingredients:[[2,"maçãs"],[2,"ovos"],[0.75,"xícara de açúcar"],[0.5,"xícara de óleo"],[1.5,"xícara de farinha"],[1,"colher de sopa de fermento"],[1,"colher de chá de canela"]],
    steps:["Bata os ovos com o açúcar e o óleo. Misture a farinha e a canela.","Junte uma maçã em cubos e o fermento. Coloque em forma untada e cubra com a outra maçã fatiada.","Asse a 180 °C por 35 a 40 minutos, até o palito sair limpo."]
  },
  {
    id:"receita-53522", title:"Arroz-doce de canela", category:"Café e lanche", time:45, servings:6, cost:2.6, vegetarian:true, photo:"receita-53522.jpg", credit:"https://www.themealdb.com/meal/53522", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de arroz cru"],[2,"xícaras de água"],[3,"xícaras de leite"],[0.5,"xícara de açúcar"],[1,"pau de canela"],[1,"pitada de sal"]],
    steps:["Cozinhe o arroz com a água, a canela e o sal até os grãos amaciarem.","Junte o leite e o açúcar. Cozinhe em fogo baixo, mexendo, até ficar cremoso.","Retire a canela em pau. Sirva morno ou gelado."]
  },
  {
    id:"receita-53425", title:"Pudim de tapioca com banana e coco", category:"Café e lanche", time:30, servings:6, cost:2.8, vegetarian:true, photo:"receita-53425.jpg", credit:"https://www.themealdb.com/meal/53425", creditName:"Foto no TheMealDB",
    ingredients:[[0.5,"xícara de pérolas pequenas de tapioca"],[2,"xícaras de água"],[200,"ml de leite de coco"],[3,"bananas"],[3,"colheres de sopa de açúcar"],[1,"pitada de sal"]],
    steps:["Cozinhe as pérolas em água, mexendo, até ficarem quase transparentes.","Junte o leite de coco, o açúcar, o sal e as bananas em rodelas.","Ferva suavemente por mais 4 minutos e sirva morno ou frio."]
  },
  {
    id:"receita-53485", title:"Bolo de cenoura com calda de cacau", category:"Café e lanche", time:60, servings:10, cost:2.4, vegetarian:true, photo:"receita-53485.jpg", credit:"https://www.themealdb.com/meal/53485", creditName:"Foto no TheMealDB",
    ingredients:[[250,"g de cenoura"],[3,"ovos"],[0.75,"xícara de óleo"],[1.25,"xícara de açúcar"],[2,"xícaras de farinha"],[1,"colher de sopa de fermento"],[4,"colheres de sopa de cacau"],[0.5,"xícara de leite"],[4,"colheres de sopa de açúcar para a calda"]],
    steps:["Bata cenoura, ovos, óleo e a primeira porção de açúcar no liquidificador. Misture com farinha e fermento.","Asse em forma untada a 180 °C por 35 a 40 minutos, até o palito sair limpo.","Ferva leite, cacau e o açúcar da calda até reduzir ligeiramente. Regue o bolo morno."]
  },
  {
    id:"receita-53475", title:"Brigadeiro de panela", category:"Café e lanche", time:45, servings:15, cost:1.5, vegetarian:true, photo:"receita-53475.jpg", credit:"https://www.themealdb.com/meal/53475", creditName:"Foto no TheMealDB",
    ingredients:[[395,"g de leite condensado"],[2,"colheres de sopa de cacau"],[1,"colher de sopa de manteiga"],[3,"colheres de sopa de coco ralado"],[3,"colheres de sopa de amendoim torrado picado"]],
    steps:["Misture leite condensado, cacau e manteiga. Cozinhe em fogo baixo, mexendo, até aparecer o fundo da panela.","Transfira para um prato untado e deixe esfriar antes de enrolar.","Passe as bolinhas no coco ou no amendoim."]
  },
  {
    id:"receita-52792", title:"Pudim de pão com passas", category:"Café e lanche", time:55, servings:8, cost:2.5, vegetarian:true, photo:"receita-52792.jpg", credit:"https://www.themealdb.com/meal/52792", creditName:"Foto no TheMealDB",
    ingredients:[[5,"fatias de pão amanhecido"],[2,"ovos"],[2,"xícaras de leite"],[0.5,"xícara de açúcar"],[0.3,"xícara de uvas-passas"],[1,"colher de sopa de manteiga"],[null,"Canela a gosto"]],
    steps:["Unte a forma e arrume o pão em camadas com as passas.","Bata ovos, leite, açúcar e canela. Despeje sobre o pão e deixe absorver por 10 minutos.","Asse a 175 °C por 30 a 35 minutos, até o centro firmar."]
  },
  {
    id:"receita-53508", title:"Bolo úmido de mandioca e coco", category:"Café e lanche", time:70, servings:10, cost:2.8, vegetarian:true, photo:"receita-53508.jpg", credit:"https://www.themealdb.com/meal/53508", creditName:"Foto no TheMealDB",
    ingredients:[[500,"g de mandioca mansa ralada"],[200,"ml de leite de coco"],[2,"ovos"],[0.75,"xícara de açúcar mascavo"],[2,"colheres de sopa de manteiga"],[null,"Canela a gosto"]],
    steps:["Aqueça o forno a 180 °C. Misture ovos, açúcar e manteiga, depois acrescente mandioca, leite de coco e canela.","Coloque a massa em forma untada e espalhe por igual.","Asse por 45 a 55 minutos, até dourar e firmar no centro. Deixe esfriar antes de cortar."]
  },
  {
    id:"receita-52853", title:"Mousse de abacate com chocolate", category:"Café e lanche", time:40, servings:4, cost:3.7, vegetarian:true, photo:"receita-52853.jpg", credit:"https://www.themealdb.com/meal/52853", creditName:"Foto no TheMealDB",
    ingredients:[[1,"abacate pequeno maduro"],[1,"banana madura"],[2,"colheres de sopa de cacau"],[1,"colher de sopa de mel"],[1,"colher de chá de suco de limão"]],
    steps:["Bata a polpa do abacate com a banana, o cacau, o mel e o limão.","Se estiver difícil de bater, adicione um pouco de água gelada. Ajuste a doçura a gosto.","Divida em potes e leve à geladeira por 30 minutos."]
  },
  {
    id:"receita-53153", title:"Churros com açúcar e canela", category:"Café e lanche", time:40, servings:8, cost:2.2, vegetarian:true, photo:"receita-53153.jpg", credit:"https://www.themealdb.com/meal/53153", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de água"],[2,"colheres de sopa de manteiga"],[1,"xícara de farinha de trigo"],[2,"colheres de sopa de açúcar para a massa"],[0.5,"xícara de açúcar para finalizar"],[1,"colher de chá de canela"],[null,"Óleo para fritar"]],
    steps:["Ferva a água com a manteiga e o açúcar da massa. Adicione a farinha de uma vez e mexa até soltar do fundo.","Deixe amornar e modele tiras finas com bico estrelado, sem deixar bolhas de ar na massa.","Frite pequenas porções em óleo a 170 °C até dourarem, escorra e passe no açúcar com canela."]
  },
  {
    id:"receita-53351", title:"Bolinho jamaicano de banana", category:"Café e lanche", time:20, servings:6, cost:1.7, vegetarian:true, photo:"receita-53351.jpg", credit:"https://www.themealdb.com/meal/53351", creditName:"Foto no TheMealDB",
    ingredients:[[3,"bananas maduras"],[0.75,"xícara de farinha"],[1,"colher de sopa de açúcar mascavo"],[0.5,"colher de chá de canela"],[null,"Óleo para dourar"]],
    steps:["Amasse as bananas e misture com açúcar, canela e farinha até formar uma massa espessa.","Pingue colheradas em uma frigideira com uma fina camada de óleo quente.","Doure dos dois lados em fogo médio e escorra em papel."]
  },
  {
    id:"receita-53333", title:"Mousse de maracujá de geladeira", category:"Café e lanche", time:130, servings:6, cost:3.8, vegetarian:true, photo:"receita-53333.jpg", credit:"https://www.themealdb.com/meal/53333", creditName:"Foto no TheMealDB",
    ingredients:[[395,"g de leite condensado"],[200,"g de creme de leite"],[0.5,"xícara de suco concentrado de maracujá"],[1,"maracujá para a cobertura"]],
    steps:["Bata o leite condensado, o creme de leite e o suco até engrossar ligeiramente.","Distribua em taças e gele por pelo menos 2 horas.","Finalize com a polpa fresca do maracujá."]
  },
  {
    id:"receita-52958", title:"Biscoito de pasta de amendoim", category:"Café e lanche", time:25, servings:10, cost:2.1, vegetarian:true, photo:"receita-52958.jpg", credit:"https://www.themealdb.com/meal/52958", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de pasta de amendoim"],[0.5,"xícara de açúcar"],[1,"ovo"]],
    steps:["Misture os três ingredientes até a massa ficar uniforme.","Modele bolinhas e achate com um garfo sobre uma forma forrada.","Asse a 175 °C por 10 a 12 minutos. Deixe firmar na assadeira antes de retirar."]
  },
  {
    id:"receita-53476", title:"Pão de queijo caseiro", category:"Café e lanche", time:45, servings:10, cost:3.1, vegetarian:true, photo:"receita-53476.jpg", credit:"https://www.themealdb.com/meal/53476", creditName:"Foto no TheMealDB",
    ingredients:[[250,"g de polvilho azedo"],[125,"ml de leite"],[45,"ml de óleo"],[1,"ovo"],[100,"g de queijo meia-cura ralado"],[0.5,"colher de chá de sal"]],
    steps:["Ferva o leite com óleo e sal e despeje sobre o polvilho. Misture e espere amornar.","Junte o ovo e o queijo e amasse. Modele bolinhas com as mãos untadas.","Asse em forno preaquecido a 200 °C por 20 a 25 minutos."]
  },
  {
    id:"receita-53139", title:"Fainá de grão-de-bico", category:"Café e lanche", time:55, servings:8, cost:2.3, vegetarian:true, photo:"receita-53139.jpg", credit:"https://www.themealdb.com/meal/53139", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de farinha de grão-de-bico"],[1.5,"xícara de água"],[2,"colheres de sopa de azeite"],[0.5,"colher de chá de sal"],[null,"Pimenta-do-reino a gosto"]],
    steps:["Bata a farinha com água e sal. Descanse por 25 minutos e retire a espuma da superfície.","Unte uma assadeira baixa com o azeite e aqueça no forno a 220 °C.","Espalhe uma camada fina da massa na forma quente. Asse por 18 a 22 minutos e finalize com pimenta."]
  },
  {
    id:"receita-53272", title:"Pão chato de frigideira", category:"Café e lanche", time:60, servings:6, cost:1.4, vegetarian:true, photo:"receita-53272.jpg", credit:"https://www.themealdb.com/meal/53272", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de farinha de trigo"],[0.75,"xícara de água morna"],[1,"colher de chá de fermento biológico seco"],[1,"colher de chá de açúcar"],[0.5,"colher de chá de sal"],[1,"colher de sopa de óleo"]],
    steps:["Misture e sove até a massa ficar lisa. Cubra e deixe crescer por 35 minutos.","Divida em discos finos sobre a bancada enfarinhada.","Doure em frigideira quente por cerca de 2 minutos de cada lado. Abafe em um pano limpo."]
  },
  {
    id:"receita-52970", title:"Bolo tunisiano de laranja", category:"Café e lanche", time:50, servings:8, cost:2.3, vegetarian:true, photo:"receita-52970.jpg", credit:"https://www.themealdb.com/meal/52970", creditName:"Foto no TheMealDB",
    ingredients:[[2,"laranjas"],[3,"ovos"],[0.75,"xícara de açúcar"],[0.5,"xícara de óleo"],[1.5,"xícara de farinha de trigo"],[1,"colher de sopa de fermento"]],
    steps:["Raspe a casca de uma laranja e esprema as duas. Bata os ovos com o açúcar e o óleo.","Misture as raspas, meia xícara de suco e a farinha. Incorpore o fermento.","Asse em forma untada a 180 °C por 30 a 35 minutos."]
  },
  {
    id:"receita-53322", title:"Pudim de leite caramelizado", category:"Café e lanche", time:240, servings:8, cost:2.7, vegetarian:true, photo:"receita-53322.jpg", credit:"https://www.themealdb.com/meal/53322", creditName:"Foto no TheMealDB",
    ingredients:[[500,"ml de leite integral"],[4,"ovos"],[0.5,"xícara de açúcar para o pudim"],[0.75,"xícara de açúcar para o caramelo"],[1,"colher de chá de baunilha"]],
    steps:["Derreta o açúcar do caramelo até ficar âmbar e cubra o fundo da forma, tomando cuidado com o calor.","Misture leite, ovos, açúcar restante e baunilha sem bater demais. Despeje sobre o caramelo.","Asse em banho-maria a 160 °C até firmar nas bordas, cerca de 50 minutos. Esfrie e gele antes de desenformar."]
  },
  {
    id:"receita-53050", title:"Frango assado com coco e especiarias", category:"Almoço e jantar", time:55, servings:4, cost:7.2, vegetarian:false, photo:"receita-53050.jpg", credit:"https://www.themealdb.com/meal/53050", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de sobrecoxa"],[200,"ml de leite de coco"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de chá de cúrcuma"],[1,"colher de chá de cominho"],[null,"Sal e limão a gosto"]],
    steps:["Bata a cebola, o alho, as especiarias e metade do leite de coco. Tempere o frango com a mistura.","Asse a 210 °C por 35 a 45 minutos, até atingir 74 °C no centro.","Ferva o leite de coco restante com limão e sal até reduzir um pouco e regue o frango."]
  },
  {
    id:"receita-53453", title:"Curry bengali de frango com batatas", category:"Almoço e jantar", time:40, servings:4, cost:6.8, vegetarian:false, photo:"receita-53453.jpg", credit:"https://www.themealdb.com/meal/53453", creditName:"Foto no TheMealDB",
    ingredients:[[450,"g de frango em cubos"],[2,"batatas"],[2,"tomates"],[1,"cebola"],[2,"dentes de alho"],[2,"colheres de chá de curry"],[1,"colher de sopa de óleo"]],
    steps:["Doure o frango no óleo. Junte cebola, alho e curry e refogue até perfumar.","Acrescente os tomates picados, as batatas e água suficiente para o molho.","Tampe e cozinhe até as batatas amaciarem e o frango atingir 74 °C."]
  },
  {
    id:"receita-52940", title:"Frango caribenho ensopado", category:"Almoço e jantar", time:45, servings:4, cost:7.2, vegetarian:false, photo:"receita-52940.jpg", credit:"https://www.themealdb.com/meal/52940", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de frango em pedaços"],[2,"tomates"],[1,"cebola"],[1,"cenoura"],[1,"pimentão"],[1,"colher de sopa de molho de soja"],[100,"ml de leite de coco"],[1,"ramo de tomilho"]],
    steps:["Doure o frango em uma panela com um fio de óleo.","Refogue a cebola, o pimentão e a cenoura. Junte tomate, molho de soja, leite de coco e tomilho.","Cozinhe tampado até o molho encorpar e o frango atingir 74 °C no centro."]
  },
  {
    id:"receita-52846", title:"Frango cremoso com cogumelos e batata", category:"Almoço e jantar", time:60, servings:4, cost:8.3, vegetarian:false, photo:"receita-52846.jpg", credit:"https://www.themealdb.com/meal/52846", creditName:"Foto no TheMealDB",
    ingredients:[[400,"g de frango em cubos"],[200,"g de cogumelos"],[500,"g de batata"],[1,"cebola"],[1,"colher de sopa de farinha"],[1,"colher de sopa de manteiga"],[1.5,"xícara de caldo"]],
    steps:["Doure o frango, a cebola e os cogumelos na manteiga. Polvilhe farinha e misture.","Adicione o caldo aos poucos e cozinhe até engrossar. Passe para uma travessa e cubra com batatas finas.","Asse a 200 °C até dourar, amaciar as batatas e atingir 74 °C no centro."]
  },
  {
    id:"receita-52934", title:"Frango basco com pimentão e tomate", category:"Almoço e jantar", time:50, servings:5, cost:7.4, vegetarian:false, photo:"receita-52934.jpg", credit:"https://www.themealdb.com/meal/52934", creditName:"Foto no TheMealDB",
    ingredients:[[750,"g de frango em pedaços"],[2,"pimentões"],[3,"tomates"],[1,"cebola"],[2,"dentes de alho"],[0.25,"xícara de azeitonas"],[1,"colher de chá de páprica"],[1,"colher de sopa de óleo"]],
    steps:["Doure o frango no óleo e reserve. Refogue cebola, alho e pimentões na mesma panela.","Junte tomates, azeitonas e páprica. Devolva o frango e adicione um pouco de água.","Cozinhe em fogo baixo até o molho reduzir e o centro do frango chegar a 74 °C."]
  },
  {
    id:"receita-52956", title:"Canja asiática de arroz e gengibre", category:"Almoço e jantar", time:55, servings:4, cost:5.6, vegetarian:false, photo:"receita-52956.jpg", credit:"https://www.themealdb.com/meal/52956", creditName:"Foto no TheMealDB",
    ingredients:[[300,"g de frango"],[0.75,"xícara de arroz"],[1.5,"litro de água"],[1,"pedaço pequeno de gengibre"],[3,"cebolinhas"],[null,"Sal a gosto"]],
    steps:["Cozinhe o frango com gengibre e água até atingir 74 °C. Retire os pedaços e desfie.","Adicione o arroz ao caldo e cozinhe em fogo baixo até os grãos abrirem e engrossarem a canja.","Volte com o frango, acerte o sal e sirva com cebolinha."]
  },
  {
    id:"receita-52850", title:"Cuscuz marroquino de frango e grão-de-bico", category:"Almoço e jantar", time:30, servings:4, cost:7.8, vegetarian:false, photo:"receita-52850.jpg", credit:"https://www.themealdb.com/meal/52850", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de cuscuz marroquino"],[350,"g de frango em cubos"],[1,"xícara de grão-de-bico cozido"],[1,"cebola"],[1,"colher de chá de páprica"],[1,"xícara de caldo quente"],[null,"Coentro a gosto"]],
    steps:["Hidrate o cuscuz com o caldo, conforme a embalagem, e solte com um garfo.","Doure cebola e frango. Tempere com páprica e cozinhe até o frango atingir 74 °C.","Misture o grão-de-bico, aqueça bem e junte ao cuscuz com coentro."]
  },
  {
    id:"receita-53367", title:"Arroz frito de frango com gengibre", category:"Almoço e jantar", time:25, servings:4, cost:5.8, vegetarian:false, photo:"receita-53367.jpg", credit:"https://www.themealdb.com/meal/53367", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de arroz cozido"],[300,"g de frango em cubos"],[2,"ovos"],[1,"cenoura"],[0.5,"xícara de ervilha"],[2,"colheres de sopa de molho de soja"],[null,"Gengibre e cebolinha a gosto"]],
    steps:["Refogue o frango em fogo alto até atingir 74 °C. Reserve e mexa os ovos na mesma frigideira.","Junte cenoura em cubos, ervilha e gengibre. Acrescente o arroz e mexa até ficar bem quente.","Devolva o frango, adicione o molho de soja e finalize com cebolinha."]
  },
  {
    id:"receita-53531", title:"Coxas de frango ao molho de laranja", category:"Almoço e jantar", time:45, servings:4, cost:6.8, vegetarian:false, photo:"receita-53531.jpg", credit:"https://www.themealdb.com/meal/53531", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de coxa de frango"],[1,"xícara de suco de laranja"],[1,"cebola"],[1,"pimentão"],[2,"dentes de alho"],[1,"colher de sopa de óleo"],[null,"Sal e pimenta a gosto"]],
    steps:["Doure as coxas dos dois lados. Refogue cebola, alho e pimentão na mesma panela.","Junte o suco, tampe e cozinhe até o frango atingir 74 °C no centro.","Retire a tampa nos últimos minutos para reduzir o molho."]
  },
  {
    id:"receita-53455", title:"Patê caseiro de fígado de frango", category:"Almoço e jantar", time:90, servings:8, cost:2.6, vegetarian:false, photo:"receita-53455.jpg", credit:"https://www.themealdb.com/meal/53455", creditName:"Foto no TheMealDB",
    ingredients:[[350,"g de fígado de frango"],[1,"cebola"],[2,"dentes de alho"],[40,"g de manteiga"],[2,"colheres de sopa de leite"],[null,"Sal e mostarda a gosto"]],
    steps:["Refogue cebola e alho em parte da manteiga. Junte o fígado e cozinhe até o centro dos pedaços atingir 74 °C.","Bata com o restante da manteiga, o leite, a mostarda e o sal.","Transfira para uma tigela, cubra e leve à geladeira por pelo menos uma hora."]
  },
  {
    id:"receita-52920", title:"Frango Marengo com tomate e azeitona", category:"Almoço e jantar", time:45, servings:4, cost:7.7, vegetarian:false, photo:"receita-52920.jpg", credit:"https://www.themealdb.com/meal/52920", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de coxa de frango"],[300,"g de tomate triturado"],[150,"g de cogumelo"],[0.25,"xícara de azeitona preta"],[1,"colher de sopa de óleo"],[null,"Salsinha e sal a gosto"]],
    steps:["Doure o frango no óleo. Junte os cogumelos fatiados e mexa até começarem a dourar.","Adicione tomate triturado e azeitonas e cozinhe tampado até o frango chegar a 74 °C.","Destampe para apurar o molho e finalize com salsinha."]
  },
  {
    id:"receita-52879", title:"Escondidinho de frango com cobertura dourada", category:"Almoço e jantar", time:60, servings:5, cost:6.3, vegetarian:false, photo:"receita-52879.jpg", credit:"https://www.themealdb.com/meal/52879", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de batata"],[350,"g de frango já cozido e desfiado"],[1,"cenoura"],[1,"cebola"],[0.5,"xícara de molho de tomate"],[0.5,"xícara de leite"],[60,"g de queijo ralado"],[1,"colher de sopa de manteiga"]],
    steps:["Cozinhe a batata, amasse e misture com leite e manteiga.","Refogue cenoura e cebola. Incorpore frango e molho e aqueça bem.","Monte o recheio com purê e queijo por cima. Gratine a 210 °C até dourar e borbulhar no centro."]
  },
  {
    id:"receita-53530", title:"Frango cremoso à mostarda", category:"Almoço e jantar", time:35, servings:4, cost:7.5, vegetarian:false, photo:"receita-53530.jpg", credit:"https://www.themealdb.com/meal/53530", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de coxa de frango desossada"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de sopa de mostarda"],[150,"g de creme de leite"],[0.5,"xícara de caldo"],[1,"colher de sopa de óleo"]],
    steps:["Doure o frango no óleo. Adicione cebola e alho e refogue.","Junte caldo e mostarda e cozinhe até o frango atingir 74 °C.","Baixe o fogo, incorpore o creme e deixe aquecer sem ferver forte."]
  },
  {
    id:"receita-53143", title:"Frango espanhol com feijão branco", category:"Almoço e jantar", time:45, servings:5, cost:7.2, vegetarian:false, photo:"receita-53143.jpg", credit:"https://www.themealdb.com/meal/53143", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de sobrecoxa"],[2,"xícaras de feijão branco cozido"],[1,"pimentão"],[2,"tomates"],[1,"cebola"],[80,"g de linguiça defumada"],[null,"Páprica e salsinha a gosto"]],
    steps:["Doure a linguiça e o frango. Junte cebola, pimentão e páprica.","Acrescente tomates picados e um pouco de água. Cozinhe até o frango atingir 74 °C.","Junte o feijão escorrido e ferva alguns minutos. Sirva com salsinha."]
  },
  {
    id:"receita-53557", title:"Asinhas crocantes de forno", category:"Almoço e jantar", time:50, servings:4, cost:6.6, vegetarian:false, photo:"receita-53557.jpg", credit:"https://www.themealdb.com/meal/53557", creditName:"Foto no TheMealDB",
    ingredients:[[800,"g de asa de frango"],[3,"colheres de sopa de amido de mandioca ou de milho"],[1,"colher de chá de alho em pó"],[1,"colher de chá de cúrcuma"],[1,"colher de sopa de óleo"],[null,"Sal e pimenta a gosto"]],
    steps:["Seque bem as asinhas. Tempere e envolva no óleo e no amido, retirando o excesso.","Distribua em assadeira, sem amontoar, e asse a 220 °C.","Vire na metade e continue até dourar e atingir 74 °C perto do osso, sem encostá-lo."]
  },
  {
    id:"receita-53345", title:"Curry jamaicano de sobrecoxa", category:"Almoço e jantar", time:45, servings:4, cost:6.9, vegetarian:false, photo:"receita-53345.jpg", credit:"https://www.themealdb.com/meal/53345", creditName:"Foto no TheMealDB",
    ingredients:[[650,"g de sobrecoxa"],[2,"batatas"],[1,"cebola"],[1,"pimentão verde"],[2,"dentes de alho"],[1,"colher de sopa de curry"],[null,"Tomilho e sal a gosto"]],
    steps:["Aqueça um fio de óleo e misture o curry por alguns segundos. Doure o frango nesse tempero.","Adicione cebola, alho, pimentão e batata em cubos. Junte água até metade dos ingredientes.","Cozinhe tampado até a batata ficar macia e o frango atingir 74 °C. Acerte o sal."]
  },
  {
    id:"receita-53020", title:"Caldo polonês de frango e alho-poró", category:"Almoço e jantar", time:80, servings:6, cost:4.8, vegetarian:false, photo:"receita-53020.jpg", credit:"https://www.themealdb.com/meal/53020", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de coxa de frango"],[2,"cenouras"],[1,"cebola"],[1,"alho-poró"],[1,"talo de salsão"],[2,"litros de água"],[null,"Louro e salsinha a gosto"]],
    steps:["Cubra o frango com água fria, leve a ferver e retire a espuma da superfície.","Junte os legumes e o louro. Cozinhe em fogo baixo até o caldo ganhar sabor e o frango atingir pelo menos 74 °C.","Coe parte do caldo, desfie o frango e sirva com cenoura e salsinha."]
  },
  {
    id:"receita-53264", title:"Espetinho de frango com páprica defumada", category:"Almoço e jantar", time:35, servings:4, cost:6.8, vegetarian:false, photo:"receita-53264.jpg", credit:"https://www.themealdb.com/meal/53264", creditName:"Foto no TheMealDB",
    ingredients:[[550,"g de sobrecoxa desossada"],[2,"dentes de alho"],[1,"colher de chá de páprica defumada"],[1,"colher de chá de cominho"],[1,"colher de sopa de vinagre"],[1,"colher de sopa de óleo"],[null,"Sal a gosto"]],
    steps:["Corte o frango em cubos e tempere com alho, páprica, cominho, vinagre, óleo e sal.","Monte os espetos, sem apertar demais os cubos.","Doure em chapa quente, virando os lados até o centro dos cubos atingir 74 °C."]
  },
  {
    id:"receita-53376", title:"Frango agridoce com abacaxi", category:"Almoço e jantar", time:35, servings:4, cost:7.7, vegetarian:false, photo:"receita-53376.jpg", credit:"https://www.themealdb.com/meal/53376", creditName:"Foto no TheMealDB",
    ingredients:[[450,"g de frango em cubos"],[1,"xícara de abacaxi"],[1,"pimentão"],[2,"colheres de sopa de amido"],[3,"colheres de sopa de ketchup"],[2,"colheres de sopa de vinagre"],[1,"colher de sopa de açúcar"],[null,"Gengibre a gosto"]],
    steps:["Envolva o frango em parte do amido e doure em óleo até atingir 74 °C. Reserve.","Salteie pimentão, gengibre e abacaxi. Junte ketchup, vinagre, açúcar e meia xícara de água.","Engrosse com o amido restante dissolvido em água fria e misture o frango."]
  },
  {
    id:"receita-53287", title:"Frango marroquino com batata-doce", category:"Almoço e jantar", time:55, servings:5, cost:6.9, vegetarian:false, photo:"receita-53287.jpg", credit:"https://www.themealdb.com/meal/53287", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de sobrecoxa"],[400,"g de batata-doce"],[2,"cenouras"],[1,"cebola"],[0.25,"xícara de passas"],[1,"colher de chá de cúrcuma"],[1,"colher de chá de cominho"],[1,"xícara de caldo"]],
    steps:["Doure o frango e refogue a cebola e as especiarias na mesma panela.","Junte caldo, batata-doce e cenoura. Tampe e cozinhe em fogo baixo até o frango chegar a 74 °C.","Adicione as passas no fim e ajuste o sal."]
  },
  {
    id:"receita-53327", title:"Frango venezuelano ao leite de coco", category:"Almoço e jantar", time:35, servings:4, cost:7.1, vegetarian:false, photo:"receita-53327.jpg", credit:"https://www.themealdb.com/meal/53327", creditName:"Foto no TheMealDB",
    ingredients:[[500,"g de frango em cubos"],[200,"ml de leite de coco"],[2,"tomates"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de chá de cominho"],[1,"colher de chá de cúrcuma"],[null,"Louro e sal a gosto"]],
    steps:["Doure o frango. Junte cebola, alho, cominho e cúrcuma e mexa até perfumar.","Adicione tomates picados, louro e leite de coco.","Cozinhe em fogo médio-baixo até o molho engrossar e o frango atingir 74 °C."]
  },
  {
    id:"receita-53232", title:"Salada vietnamita de frango e macarrão de arroz", category:"Almoço e jantar", time:30, servings:4, cost:7.3, vegetarian:false, photo:"receita-53232.jpg", credit:"https://www.themealdb.com/meal/53232", creditName:"Foto no TheMealDB",
    ingredients:[[200,"g de macarrão de arroz"],[300,"g de peito de frango"],[1,"cenoura"],[1,"pepino"],[1,"limão"],[1,"colher de sopa de molho de soja"],[2,"colheres de sopa de amendoim"],[null,"Hortelã a gosto"]],
    steps:["Cozinhe o frango até atingir 74 °C e desfie. Prepare o macarrão conforme a embalagem, escorra e deixe esfriar.","Corte a cenoura e o pepino em tiras e junte ao macarrão com o frango.","Tempere com limão e molho de soja e finalize com hortelã e amendoim."]
  },
  {
    id:"receita-53061", title:"Sardinha dourada na frigideira", category:"Almoço e jantar", time:20, servings:4, cost:5.9, vegetarian:false, photo:"receita-53061.jpg", credit:"https://www.themealdb.com/meal/53061", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de sardinha fresca limpa"],[0.5,"xícara de farinha de trigo"],[1,"limão"],[2,"colheres de sopa de óleo"],[null,"Sal a gosto"]],
    steps:["Seque as sardinhas e tempere com sal e metade do limão.","Passe na farinha e tire o excesso. Doure dos dois lados em frigideira com óleo até o peixe ficar opaco e se soltar em lascas, ou atingir 63 °C.","Sirva com o restante do limão em gomos."]
  },
  {
    id:"receita-52837", title:"Espaguete à putanesca de sardinha", category:"Almoço e jantar", time:25, servings:4, cost:5.4, vegetarian:false, photo:"receita-52837.jpg", credit:"https://www.themealdb.com/meal/52837", creditName:"Foto no TheMealDB",
    ingredients:[[350,"g de espaguete"],[2,"latas de sardinha"],[300,"g de tomate triturado"],[0.25,"xícara de azeitona preta"],[2,"dentes de alho"],[1,"colher de sopa de óleo"],[null,"Pimenta a gosto"]],
    steps:["Cozinhe o espaguete conforme a embalagem e reserve um pouco da água.","Doure o alho, junte tomate e azeitonas e deixe apurar. Acrescente as sardinhas em pedaços.","Misture o macarrão ao molho e ajuste a textura com a água do cozimento."]
  },
  {
    id:"receita-53181", title:"Feijão com frango, batata e linguiça", category:"Almoço e jantar", time:55, servings:6, cost:6.7, vegetarian:false, photo:"receita-53181.jpg", credit:"https://www.themealdb.com/meal/53181", creditName:"Foto no TheMealDB",
    ingredients:[[500,"g de coxa de frango"],[2,"xícaras de feijão cozido"],[2,"batatas"],[100,"g de linguiça defumada"],[1,"cebola"],[1,"xícara de espinafre"],[null,"Louro e páprica a gosto"]],
    steps:["Doure o frango e a linguiça. Refogue cebola e páprica.","Junte água, louro e batatas em cubos. Cozinhe até amaciar as batatas e o frango atingir 74 °C.","Adicione feijão e espinafre e cozinhe alguns minutos até o caldo encorpar."]
  },
  {
    id:"receita-52815", title:"Lentilha francesa com alho e tomilho", category:"Almoço e jantar", time:35, servings:4, cost:3.5, vegetarian:true, photo:"receita-52815.jpg", credit:"https://www.themealdb.com/meal/52815", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de lentilha verde"],[1,"cenoura"],[1,"cebola"],[2,"dentes de alho"],[1,"talo de salsão"],[3,"xícaras de água"],[null,"Tomilho e louro a gosto"]],
    steps:["Refogue cebola, alho, cenoura e salsão picados em um fio de azeite.","Junte lentilha lavada, água e ervas. Cozinhe em fogo baixo até os grãos amaciarem sem desmanchar.","Escorra o excesso, se necessário, e tempere com sal e azeite."]
  },
  {
    id:"receita-52969", title:"Ovos no molho de tomate e pimentão", category:"Almoço e jantar", time:30, servings:4, cost:3.8, vegetarian:true, photo:"receita-52969.jpg", credit:"https://www.themealdb.com/meal/52969", creditName:"Foto no TheMealDB",
    ingredients:[[4,"ovos"],[4,"tomates maduros"],[1,"pimentão vermelho"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de chá de cominho"],[1,"colher de chá de páprica"]],
    steps:["Refogue cebola, alho, pimentão e especiarias. Acrescente os tomates e cozinhe até o molho reduzir.","Abra espaços no molho e quebre um ovo em cada um.","Tampe e cozinhe em fogo baixo até as claras e gemas firmarem."]
  },
  {
    id:"receita-52915", title:"Omelete francesa de ervas", category:"Almoço e jantar", time:12, servings:2, cost:3.7, vegetarian:true, photo:"receita-52915.jpg", credit:"https://www.themealdb.com/meal/52915", creditName:"Foto no TheMealDB",
    ingredients:[[4,"ovos"],[1,"colher de sopa de manteiga"],[2,"colheres de sopa de queijo ralado"],[null,"Salsinha, cebolinha e sal a gosto"]],
    steps:["Bata os ovos com sal e aqueça a manteiga em frigideira antiaderente.","Despeje os ovos e mexa suavemente até começarem a firmar. Espalhe as ervas e o queijo.","Dobre quando o centro estiver cozido e sirva na hora."]
  },
  {
    id:"receita-53521", title:"Feijão chileno com milho e abóbora", category:"Almoço e jantar", time:40, servings:5, cost:4.2, vegetarian:true, photo:"receita-53521.jpg", credit:"https://www.themealdb.com/meal/53521", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão branco cozido"],[400,"g de abóbora"],[1,"xícara de milho"],[1,"cebola"],[2,"xícaras de caldo de legumes"],[2,"dentes de alho"],[null,"Manjericão a gosto"]],
    steps:["Refogue cebola e alho. Junte os cubos de abóbora e o caldo e cozinhe até amaciar.","Amasse alguns cubos na panela e adicione o feijão e o milho.","Ferva por 8 minutos e finalize com manjericão."]
  },
  {
    id:"receita-53383", title:"Lámen rápido com ovo cozido", category:"Almoço e jantar", time:20, servings:2, cost:4.5, vegetarian:true, photo:"receita-53383.jpg", credit:"https://www.themealdb.com/meal/53383", creditName:"Foto no TheMealDB",
    ingredients:[[150,"g de macarrão para lámen"],[2,"ovos"],[3,"xícaras de caldo de legumes"],[2,"colheres de sopa de molho de soja"],[2,"cebolinhas"],[null,"Molho de pimenta a gosto"]],
    steps:["Ferva os ovos por 10 minutos, resfrie, descasque e corte ao meio.","Cozinhe o macarrão no caldo com molho de soja, pelo tempo indicado na embalagem.","Sirva em tigelas e cubra com ovo, cebolinha e pimenta a gosto."]
  },
  {
    id:"receita-53252", title:"Arroz turco com cabelo de anjo", category:"Almoço e jantar", time:25, servings:4, cost:2.4, vegetarian:true, photo:"receita-53252.jpg", credit:"https://www.themealdb.com/meal/53252", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de arroz"],[0.5,"xícara de macarrão cabelo de anjo quebrado"],[2,"xícaras de caldo de legumes quente"],[1,"colher de sopa de manteiga"],[null,"Sal a gosto"]],
    steps:["Doure o macarrão na manteiga, mexendo para não queimar.","Adicione o arroz e refogue por um minuto. Acrescente caldo quente e confira o sal.","Cozinhe em fogo baixo até secar e deixe descansar tampado por 5 minutos."]
  },
  {
    id:"receita-53439", title:"Arepa simples de frigideira", category:"Almoço e jantar", time:25, servings:6, cost:1.9, vegetarian:true, photo:"receita-53439.jpg", credit:"https://www.themealdb.com/meal/53439", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de farinha de milho branca pré-cozida para arepas"],[2.5,"xícaras de água morna"],[1,"colher de chá de sal"],[null,"Óleo para untar"]],
    steps:["Dissolva o sal na água e adicione a farinha aos poucos. Misture e espere 5 minutos.","Modele discos com cerca de 1 cm de espessura.","Doure em frigideira untada por 5 a 7 minutos de cada lado. Sirva quente."]
  },
  {
    id:"receita-53094", title:"Baba ganoush de berinjela assada", category:"Almoço e jantar", time:50, servings:6, cost:3.1, vegetarian:true, photo:"receita-53094.jpg", credit:"https://www.themealdb.com/meal/53094", creditName:"Foto no TheMealDB",
    ingredients:[[2,"berinjelas"],[2,"colheres de sopa de tahine"],[1,"limão"],[1,"dente de alho"],[1,"colher de sopa de azeite"],[null,"Sal e salsinha a gosto"]],
    steps:["Fure as berinjelas e asse inteiras a 230 °C até a casca enrugar e a polpa ficar macia.","Deixe amornar, retire a polpa e escorra o excesso de líquido.","Amasse com tahine, alho, limão e sal. Finalize com azeite e salsinha."]
  },
  {
    id:"receita-53548", title:"Mandioca crocante de forno", category:"Almoço e jantar", time:50, servings:4, cost:3.4, vegetarian:true, photo:"receita-53548.jpg", credit:"https://www.themealdb.com/meal/53548", creditName:"Foto no TheMealDB",
    ingredients:[[650,"g de mandioca mansa descascada"],[2,"colheres de sopa de óleo"],[1,"colher de chá de páprica"],[null,"Sal e limão a gosto"]],
    steps:["Cozinhe a mandioca em água até ficar macia e descarte a água do cozimento.","Retire o fio central, corte em palitos e seque. Misture com óleo e páprica.","Asse a 220 °C por 20 a 25 minutos, virando uma vez. Tempere com sal e limão."]
  },
  {
    id:"receita-52914", title:"Batata laminada ao caldo e tomilho", category:"Almoço e jantar", time:65, servings:5, cost:2.9, vegetarian:true, photo:"receita-52914.jpg", credit:"https://www.themealdb.com/meal/52914", creditName:"Foto no TheMealDB",
    ingredients:[[700,"g de batata"],[2,"cebolas"],[350,"ml de caldo de legumes"],[1,"colher de sopa de azeite"],[null,"Tomilho e sal a gosto"]],
    steps:["Fatie batatas e cebolas finamente e monte camadas numa forma untada.","Tempere cada camada com tomilho e uma pitada de sal. Adicione o caldo até quase cobrir.","Asse a 190 °C por 45 a 50 minutos, até as batatas ficarem macias e o topo dourar."]
  },
  {
    id:"receita-53256", title:"Salada turca de iogurte com pepino", category:"Almoço e jantar", time:10, servings:4, cost:2.8, vegetarian:true, photo:"receita-53256.jpg", credit:"https://www.themealdb.com/meal/53256", creditName:"Foto no TheMealDB",
    ingredients:[[300,"g de iogurte natural"],[1,"pepino"],[1,"dente de alho"],[1,"colher de sopa de limão"],[1,"colher de sopa de azeite"],[null,"Hortelã e sal a gosto"]],
    steps:["Rale o pepino e esprema parte do líquido. Pique bem o alho.","Misture tudo com iogurte, limão, hortelã e sal.","Sirva gelado com um fio de azeite."]
  },
  {
    id:"receita-53364", title:"Repolho jamaicano com cenoura", category:"Almoço e jantar", time:25, servings:5, cost:2.1, vegetarian:true, photo:"receita-53364.jpg", credit:"https://www.themealdb.com/meal/53364", creditName:"Foto no TheMealDB",
    ingredients:[[0.5,"repolho"],[1,"cenoura"],[2,"tomates"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de sopa de óleo"],[null,"Tomilho e pimenta a gosto"]],
    steps:["Fatie repolho e cenoura. Refogue cebola, alho e pimenta no óleo.","Junte tomate, cenoura e tomilho e deixe formar um pouco de caldo.","Adicione o repolho e cozinhe tampado até amaciar levemente, mantendo a textura."]
  },
  {
    id:"receita-53269", title:"Homus de limão e alho", category:"Almoço e jantar", time:15, servings:6, cost:2.7, vegetarian:true, photo:"receita-53269.jpg", credit:"https://www.themealdb.com/meal/53269", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de grão-de-bico cozido"],[2,"colheres de sopa de tahine"],[1,"limão"],[1,"dente de alho"],[1,"colher de sopa de azeite"],[null,"Sal a gosto"]],
    steps:["Bata grão-de-bico, tahine, suco de limão, alho e sal no processador.","Acrescente água fria às colheradas até ficar cremoso.","Espalhe numa tigela e finalize com azeite."]
  },
  {
    id:"receita-53059", title:"Sopa de cogumelo e trigo-sarraceno", category:"Almoço e jantar", time:35, servings:4, cost:6.2, vegetarian:true, photo:"receita-53059.jpg", credit:"https://www.themealdb.com/meal/53059", creditName:"Foto no TheMealDB",
    ingredients:[[250,"g de cogumelos"],[0.5,"xícara de trigo-sarraceno"],[1,"cebola"],[2,"dentes de alho"],[1,"litro de caldo de legumes"],[2,"colheres de sopa de iogurte"],[null,"Louro e salsinha a gosto"]],
    steps:["Doure os cogumelos fatiados com a cebola e o alho.","Adicione o caldo, o louro e o trigo-sarraceno lavado. Cozinhe até os grãos ficarem macios.","Sirva com um pouco de iogurte e salsinha."]
  },
  {
    id:"receita-52925", title:"Sopa de ervilha partida com presunto", category:"Almoço e jantar", time:55, servings:5, cost:4.4, vegetarian:false, photo:"receita-52925.jpg", credit:"https://www.themealdb.com/meal/52925", creditName:"Foto no TheMealDB",
    ingredients:[[1.5,"xícara de ervilha partida seca"],[120,"g de presunto em cubos"],[1,"cenoura"],[1,"cebola"],[1,"talo de salsão"],[1.3,"litro de água"],[null,"Louro e pimenta a gosto"]],
    steps:["Lave a ervilha. Refogue cebola, cenoura, salsão e presunto em um fio de óleo.","Junte água, louro e ervilha e cozinhe até os grãos se desfazerem, mexendo de vez em quando.","Acerte o sal no fim e sirva com pão, se quiser."]
  },
  {
    id:"receita-53546", title:"Caldo de feijão preto com cominho", category:"Almoço e jantar", time:30, servings:4, cost:3.6, vegetarian:true, photo:"receita-53546.jpg", credit:"https://www.themealdb.com/meal/53546", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão preto cozido"],[1,"cebola roxa"],[2,"dentes de alho"],[1,"colher de chá de cominho"],[2,"xícaras de caldo de legumes"],[1,"limão"],[null,"Coentro a gosto"]],
    steps:["Refogue cebola e alho, depois junte cominho, feijão e caldo.","Ferva por 12 minutos. Triture parcialmente com um mixer para engrossar.","Finalize com suco de limão e coentro."]
  },
  {
    id:"receita-52841", title:"Sopa cremosa de tomate e batata", category:"Almoço e jantar", time:35, servings:4, cost:3.9, vegetarian:true, photo:"receita-52841.jpg", credit:"https://www.themealdb.com/meal/52841", creditName:"Foto no TheMealDB",
    ingredients:[[5,"tomates"],[1,"batata"],[1,"cebola"],[1,"cenoura"],[3,"xícaras de caldo de legumes"],[0.5,"xícara de leite"],[1,"colher de sopa de azeite"]],
    steps:["Refogue os legumes picados no azeite. Cubra com o caldo e cozinhe até a batata amaciar.","Bata com um mixer até ficar liso. Adicione o leite e aqueça sem deixar ferver forte.","Ajuste o sal e sirva."]
  },
  {
    id:"receita-53484", title:"Salada de palmito com tomate", category:"Almoço e jantar", time:10, servings:4, cost:5.4, vegetarian:true, photo:"receita-53484.jpg", credit:"https://www.themealdb.com/meal/53484", creditName:"Foto no TheMealDB",
    ingredients:[[250,"g de palmito em conserva escorrido"],[200,"g de tomate-cereja"],[2,"cebolinhas"],[1,"colher de sopa de vinagre"],[1,"colher de sopa de azeite"],[null,"Sal e salsinha a gosto"]],
    steps:["Corte o palmito em rodelas e os tomates ao meio.","Misture azeite, vinagre, salsinha e cebolinha.","Tempere a salada na hora de servir."]
  },
  {
    id:"receita-53092", title:"Vagem síria no azeite e alho", category:"Almoço e jantar", time:22, servings:4, cost:3.1, vegetarian:true, photo:"receita-53092.jpg", credit:"https://www.themealdb.com/meal/53092", creditName:"Foto no TheMealDB",
    ingredients:[[400,"g de vagem"],[3,"dentes de alho"],[2,"colheres de sopa de azeite"],[0.5,"xícara de água"],[null,"Sal e coentro a gosto"]],
    steps:["Limpe a vagem e corte em pedaços. Doure levemente o alho no azeite.","Junte a vagem, sal e a água. Cozinhe tampado até a vagem ficar macia sem perder a textura.","Destampe para secar a água restante e finalize com coentro."]
  },
  {
    id:"receita-53288", title:"Salada argelina de pimentão assado", category:"Almoço e jantar", time:40, servings:4, cost:3.7, vegetarian:true, photo:"receita-53288.jpg", credit:"https://www.themealdb.com/meal/53288", creditName:"Foto no TheMealDB",
    ingredients:[[3,"pimentões verdes"],[2,"tomates"],[1,"cebola roxa"],[2,"dentes de alho"],[2,"colheres de sopa de azeite"],[null,"Sal e pimenta a gosto"]],
    steps:["Asse os pimentões a 230 °C até a pele empolar. Abafe por 5 minutos e retire pele e sementes.","Refogue cebola, alho e tomate até formar um molho espesso.","Misture as tiras de pimentão e sirva morno ou frio."]
  },
  {
    id:"receita-53536", title:"Feijão preto refogado com pimentões", category:"Almoço e jantar", time:30, servings:5, cost:3.8, vegetarian:true, photo:"receita-53536.jpg", credit:"https://www.themealdb.com/meal/53536", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão preto cozido"],[1,"cebola"],[1,"pimentão verde"],[1,"pimentão vermelho"],[2,"dentes de alho"],[1,"xícara de água"],[null,"Cominho e orégano a gosto"]],
    steps:["Refogue cebola e pimentões picados. Adicione alho, cominho e orégano.","Junte o feijão com água e ferva em fogo baixo até os sabores se misturarem.","Amasse alguns grãos para engrossar e acerte o sal."]
  },
  {
    id:"receita-53576", title:"Bolinho de cenoura e feijão", category:"Almoço e jantar", time:30, servings:6, cost:2.4, vegetarian:true, photo:"receita-53576.jpg", credit:"https://www.themealdb.com/meal/53576", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de feijão cozido escorrido"],[1,"cenoura"],[1,"dente de alho"],[0.5,"xícara de farinha de rosca"],[2,"colheres de sopa de óleo"],[null,"Tomilho, salsinha e sal a gosto"]],
    steps:["Amasse bem o feijão e misture com cenoura ralada, alho e ervas.","Adicione a farinha de rosca até dar liga. Modele bolinhos achatados.","Doure dos dois lados em frigideira untada, em fogo médio."]
  },
  {
    id:"receita-52870", title:"Tortilhas de grão-de-bico e páprica", category:"Almoço e jantar", time:25, servings:4, cost:4.9, vegetarian:true, photo:"receita-52870.jpg", credit:"https://www.themealdb.com/meal/52870", creditName:"Foto no TheMealDB",
    ingredients:[[8,"tortilhas pequenas"],[2,"xícaras de grão-de-bico cozido"],[1,"cebola roxa"],[2,"tomates"],[1,"abacate pequeno"],[1,"limão"],[1,"colher de chá de páprica"]],
    steps:["Salteie cebola e grão-de-bico com páprica e uma pitada de sal.","Pique os tomates e amasse o abacate com limão.","Aqueça as tortilhas e monte com o grão-de-bico, tomate e abacate."]
  },
  {
    id:"receita-53372", title:"Tomate com ovos mexidos à chinesa", category:"Almoço e jantar", time:15, servings:3, cost:3.4, vegetarian:true, photo:"receita-53372.jpg", credit:"https://www.themealdb.com/meal/53372", creditName:"Foto no TheMealDB",
    ingredients:[[4,"ovos"],[3,"tomates"],[2,"cebolinhas"],[1,"colher de sopa de óleo"],[1,"pitada de açúcar"],[null,"Sal e pimenta a gosto"]],
    steps:["Mexa os ovos batidos na frigideira até começarem a firmar e reserve.","Na mesma frigideira, doure os tomates em gomos com açúcar e sal até soltarem caldo.","Volte com os ovos, mexa até cozinhar por completo e finalize com cebolinha."]
  },
  {
    id:"receita-53532", title:"Creme de milho e batata", category:"Almoço e jantar", time:35, servings:4, cost:3.8, vegetarian:true, photo:"receita-53532.jpg", credit:"https://www.themealdb.com/meal/53532", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de milho"],[2,"batatas"],[1,"dente de alho"],[3,"xícaras de caldo de legumes"],[100,"ml de creme de leite"],[null,"Cebolinha e sal a gosto"]],
    steps:["Cozinhe batata, alho e metade do milho no caldo até amaciar.","Bata com um mixer. Junte o milho restante e cozinhe por mais 5 minutos.","Incorpore o creme de leite, ajuste o sal e sirva com cebolinha."]
  },
  {
    id:"receita-53486", title:"Sopa de feijão branco e cenoura", category:"Almoço e jantar", time:35, servings:5, cost:3.7, vegetarian:true, photo:"receita-53486.jpg", credit:"https://www.themealdb.com/meal/53486", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão branco cozido"],[2,"cenouras"],[1,"cebola"],[1,"pimentão"],[2,"colheres de sopa de extrato de tomate"],[4,"xícaras de água"],[null,"Tomilho e salsinha a gosto"]],
    steps:["Refogue a cebola, o pimentão e o extrato. Junte as cenouras em cubos, a água e o tomilho.","Cozinhe até a cenoura amaciar. Adicione o feijão e ferva por 8 minutos.","Amasse alguns grãos para engrossar e finalize com salsinha."]
  },
  {
    id:"receita-52955", title:"Sopa de ovo em fios e cogumelos", category:"Almoço e jantar", time:20, servings:4, cost:3.6, vegetarian:true, photo:"receita-52955.jpg", credit:"https://www.themealdb.com/meal/52955", creditName:"Foto no TheMealDB",
    ingredients:[[3,"ovos"],[1,"litro de caldo de legumes"],[100,"g de cogumelo"],[0.5,"xícara de ervilha"],[1,"colher de sopa de amido de milho"],[null,"Cebolinha e sal a gosto"]],
    steps:["Ferva o caldo com o cogumelo fatiado e a ervilha. Engrosse levemente com amido dissolvido em água fria.","Bata os ovos e despeje em fio no caldo quente, mexendo delicadamente.","Cozinhe até os fios de ovo firmarem e finalize com cebolinha."]
  },
  {
    id:"receita-53073", title:"Berinjela adobo com carne moída", category:"Almoço e jantar", time:30, servings:4, cost:5.8, vegetarian:false, photo:"receita-53073.jpg", credit:"https://www.themealdb.com/meal/53073", creditName:"Foto no TheMealDB",
    ingredients:[[2,"berinjelas"],[250,"g de carne suína moída"],[3,"dentes de alho"],[2,"colheres de sopa de molho de soja"],[2,"colheres de sopa de vinagre"],[1,"folha de louro"],[null,"Pimenta e óleo a gosto"]],
    steps:["Doure os pedaços de berinjela numa frigideira e reserve.","Na mesma frigideira, refogue alho e carne moída até atingir 71 °C. Adicione molho de soja, vinagre e louro.","Devolva a berinjela e cozinhe até o molho reduzir."]
  },
  {
    id:"receita-53254", title:"Pasta turca de tomate e pimentão", category:"Almoço e jantar", time:15, servings:6, cost:2.2, vegetarian:true, photo:"receita-53254.jpg", credit:"https://www.themealdb.com/meal/53254", creditName:"Foto no TheMealDB",
    ingredients:[[3,"tomates firmes"],[1,"pimentão vermelho"],[0.5,"cebola"],[1,"dente de alho"],[1,"colher de sopa de extrato de tomate"],[1,"colher de sopa de azeite"],[null,"Limão, pimenta e salsinha a gosto"]],
    steps:["Pique bem o tomate, pimentão, cebola e alho. Escorra o excesso de líquido do tomate.","Misture o extrato, azeite, limão e pimenta e incorpore aos legumes.","Finalize com salsinha e sirva com pão."]
  },
  {
    id:"receita-53266", title:"Falafel de grão-de-bico na frigideira", category:"Almoço e jantar", time:45, servings:6, cost:2.6, vegetarian:true, photo:"receita-53266.jpg", credit:"https://www.themealdb.com/meal/53266", creditName:"Foto no TheMealDB",
    ingredients:[[2,"xícaras de grão-de-bico cozido bem escorrido"],[1,"cebola pequena"],[2,"dentes de alho"],[1,"ovo"],[0.25,"xícara de farinha de rosca"],[1,"colher de chá de cominho"],[null,"Óleo, salsinha e sal a gosto"]],
    steps:["Triture o grão-de-bico, cebola, alho, cominho e salsinha em pulsos.","Misture ovo e farinha de rosca. Modele bolinhos achatados e gele por 15 minutos.","Doure os dois lados em frigideira untada, até o centro ficar firme e quente."]
  },
  {
    id:"receita-53025", title:"Favas egípcias com limão e cominho", category:"Almoço e jantar", time:20, servings:4, cost:3.7, vegetarian:true, photo:"receita-53025.jpg", credit:"https://www.themealdb.com/meal/53025", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de fava cozida"],[2,"dentes de alho"],[1,"limão"],[2,"colheres de sopa de azeite"],[1,"colher de chá de cominho"],[null,"Salsinha e sal a gosto"]],
    steps:["Aqueça a fava com um pouco da água do cozimento, alho e cominho.","Amasse parte dos grãos com um garfo, mantendo o restante inteiro.","Misture limão, azeite e salsinha e acerte o sal."]
  },
  {
    id:"receita-53541", title:"Gallo pinto de arroz e feijão", category:"Almoço e jantar", time:20, servings:4, cost:3.1, vegetarian:true, photo:"receita-53541.jpg", credit:"https://www.themealdb.com/meal/53541", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de arroz cozido"],[2,"xícaras de feijão preto cozido"],[1,"cebola"],[1,"pimentão vermelho"],[1,"colher de sopa de óleo"],[1,"colher de sopa de vinagre"],[null,"Cominho e coentro a gosto"]],
    steps:["Refogue cebola e pimentão no óleo. Junte feijão e um pouco do caldo.","Acrescente o arroz e mexa até aquecer bem e absorver o líquido.","Tempere com cominho, vinagre e coentro."]
  },
  {
    id:"receita-53027", title:"Koshari de lentilha, arroz e macarrão", category:"Almoço e jantar", time:45, servings:6, cost:3.8, vegetarian:true, photo:"receita-53027.jpg", credit:"https://www.themealdb.com/meal/53027", creditName:"Foto no TheMealDB",
    ingredients:[[0.75,"xícara de lentilha seca"],[1,"xícara de arroz"],[150,"g de macarrão curto"],[1,"xícara de grão-de-bico cozido"],[2,"cebolas"],[1,"xícara de molho de tomate"],[null,"Óleo e cominho a gosto"]],
    steps:["Cozinhe lentilha, arroz e macarrão separadamente até ficarem macios.","Fatie as cebolas e doure em óleo. Aqueça o molho de tomate com cominho.","Monte as porções com arroz, macarrão, lentilha e grão-de-bico. Finalize com molho e cebola."]
  },
  {
    id:"receita-52868", title:"Curry de feijão vermelho", category:"Almoço e jantar", time:30, servings:4, cost:4.1, vegetarian:true, photo:"receita-52868.jpg", credit:"https://www.themealdb.com/meal/52868", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão vermelho cozido"],[300,"g de tomate triturado"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de chá de gengibre"],[2,"colheres de chá de curry"],[1,"colher de sopa de óleo"]],
    steps:["Refogue cebola, alho e gengibre. Adicione o curry e misture até soltar o aroma.","Junte tomate e feijão e cozinhe em fogo baixo até engrossar.","Ajuste o sal e sirva com arroz, se quiser."]
  },
  {
    id:"receita-52973", title:"Sopa tunisiana de grão-de-bico", category:"Almoço e jantar", time:30, servings:4, cost:4.5, vegetarian:true, photo:"receita-52973.jpg", credit:"https://www.themealdb.com/meal/52973", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de grão-de-bico cozido"],[1,"cebola"],[3,"dentes de alho"],[1,"litro de caldo de legumes"],[1,"colher de chá de cominho"],[1,"limão"],[null,"Pimenta e pão amanhecido a gosto"]],
    steps:["Refogue cebola, alho e cominho. Adicione grão-de-bico, caldo e pimenta.","Ferva por 15 minutos e amasse parte dos grãos para dar corpo.","Coloque alguns cubos de pão nas tigelas, cubra com a sopa e finalize com limão."]
  },
  {
    id:"receita-53047", title:"Sopa marroquina de cenoura e cominho", category:"Almoço e jantar", time:30, servings:4, cost:2.9, vegetarian:true, photo:"receita-53047.jpg", credit:"https://www.themealdb.com/meal/53047", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de cenoura"],[1,"cebola"],[2,"dentes de alho"],[1,"colher de chá de cominho"],[3,"xícaras de caldo de legumes"],[1,"limão"],[1,"colher de sopa de azeite"]],
    steps:["Refogue cebola, alho e cominho no azeite.","Junte cenoura em rodelas e caldo. Cozinhe até a cenoura ficar bem macia.","Bata com um mixer e finalize com sal e limão a gosto."]
  },
  {
    id:"receita-53417", title:"Pão catalão com tomate e alho", category:"Café e lanche", time:10, servings:4, cost:2.1, vegetarian:true, photo:"receita-53417.jpg", credit:"https://www.themealdb.com/meal/53417", creditName:"Foto no TheMealDB",
    ingredients:[[4,"fatias de pão rústico"],[2,"tomates bem maduros"],[1,"dente de alho"],[1,"colher de sopa de azeite"],[null,"Sal a gosto"]],
    steps:["Toste o pão até ficar crocante.","Esfregue o alho cortado nas fatias e depois esfregue a metade de um tomate em cada uma.","Finalize com azeite e sal e sirva imediatamente."]
  },
  {
    id:"receita-53160", title:"Ovos com legumes à espanhola", category:"Almoço e jantar", time:40, servings:4, cost:4.5, vegetarian:true, photo:"receita-53160.jpg", credit:"https://www.themealdb.com/meal/53160", creditName:"Foto no TheMealDB",
    ingredients:[[4,"ovos"],[1,"berinjela"],[1,"abobrinha"],[1,"pimentão"],[3,"tomates"],[1,"cebola"],[2,"dentes de alho"],[null,"Orégano e sal a gosto"]],
    steps:["Refogue cebola, alho e pimentão. Junte berinjela e abobrinha em cubos.","Adicione os tomates picados e orégano. Cozinhe até os legumes ficarem macios e o molho reduzir.","Abra quatro espaços e quebre os ovos. Tampe e cozinhe até firmarem."]
  },
  {
    id:"receita-52908", title:"Ratatouille de panela", category:"Almoço e jantar", time:40, servings:5, cost:4.2, vegetarian:true, photo:"receita-52908.jpg", credit:"https://www.themealdb.com/meal/52908", creditName:"Foto no TheMealDB",
    ingredients:[[1,"berinjela"],[1,"abobrinha"],[1,"pimentão amarelo"],[4,"tomates"],[1,"cebola"],[2,"dentes de alho"],[2,"colheres de sopa de azeite"],[null,"Manjericão e sal a gosto"]],
    steps:["Corte os legumes em cubos. Doure berinjela e abobrinha separadamente e reserve.","Refogue cebola, alho e pimentão. Junte os tomates e deixe formar molho.","Devolva os legumes dourados e cozinhe por 10 minutos. Finalize com manjericão."]
  },
  {
    id:"receita-52811", title:"Ribollita de couve, feijão e pão", category:"Almoço e jantar", time:40, servings:6, cost:4.1, vegetarian:true, photo:"receita-52811.jpg", credit:"https://www.themealdb.com/meal/52811", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão branco cozido"],[2,"cenouras"],[1,"cebola"],[1,"maço pequeno de couve"],[300,"g de tomates picados"],[3,"fatias de pão amanhecido"],[1,"litro de caldo de legumes"],[null,"Alecrim a gosto"]],
    steps:["Refogue cebola, cenoura e alecrim. Junte tomate, feijão e caldo e cozinhe até a cenoura amaciar.","Adicione a couve e o pão em pedaços e cozinhe por mais 5 minutos.","Ajuste o sal e sirva com azeite, se quiser."]
  },
  {
    id:"receita-53038", title:"Purê irlandês de mostarda e cebolinha", category:"Almoço e jantar", time:25, servings:4, cost:2.9, vegetarian:true, photo:"receita-53038.jpg", credit:"https://www.themealdb.com/meal/53038", creditName:"Foto no TheMealDB",
    ingredients:[[650,"g de batata"],[0.5,"xícara de leite"],[1,"colher de sopa de manteiga"],[1,"colher de sopa de mostarda"],[3,"cebolinhas"],[null,"Sal a gosto"]],
    steps:["Cozinhe a batata até ficar bem macia, escorra e amasse.","Aqueça o leite com a cebolinha picada e junte à batata com manteiga.","Acrescente a mostarda aos poucos, prove o sal e sirva morno."]
  },
  {
    id:"receita-53374", title:"Berinjela picante com gengibre e molho de soja", category:"Almoço e jantar", time:25, servings:4, cost:4.1, vegetarian:true, photo:"receita-53374.jpg", credit:"https://www.themealdb.com/meal/53374", creditName:"Foto no TheMealDB",
    ingredients:[[2,"berinjelas"],[2,"dentes de alho"],[1,"colher de chá de gengibre ralado"],[2,"colheres de sopa de molho de soja"],[1,"colher de sopa de vinagre"],[1,"colher de chá de amido"],[null,"Pimenta e cebolinha a gosto"]],
    steps:["Doure os bastões de berinjela em uma frigideira quente, em etapas se necessário.","Refogue alho, gengibre e pimenta. Junte molho de soja, vinagre e amido dissolvido em meia xícara de água.","Volte com a berinjela e cozinhe até o molho envolver os pedaços."]
  },
  {
    id:"receita-53369", title:"Tofu macio com molho de gergelim", category:"Almoço e jantar", time:10, servings:3, cost:4.8, vegetarian:true, photo:"receita-53369.jpg", credit:"https://www.themealdb.com/meal/53369", creditName:"Foto no TheMealDB",
    ingredients:[[350,"g de tofu macio"],[2,"colheres de sopa de molho de soja"],[1,"colher de sopa de tahine"],[1,"colher de sopa de limão"],[2,"cebolinhas"],[null,"Gergelim a gosto"]],
    steps:["Escorra o tofu e coloque em um prato fundo.","Misture molho de soja, tahine, limão e um pouco de água até formar um molho fluido.","Regue o tofu e finalize com cebolinha e gergelim."]
  },
  {
    id:"receita-52784", title:"Chili de lentilha e abóbora", category:"Almoço e jantar", time:45, servings:6, cost:4.3, vegetarian:true, photo:"receita-52784.jpg", credit:"https://www.themealdb.com/meal/52784", creditName:"Foto no TheMealDB",
    ingredients:[[1,"xícara de lentilha seca"],[400,"g de abóbora"],[1,"cenoura"],[1,"cebola"],[300,"g de tomate triturado"],[3,"xícaras de água"],[1,"colher de chá de páprica defumada"],[null,"Cominho e pimenta a gosto"]],
    steps:["Refogue cebola, cenoura e especiarias. Junte tomate, lentilha e água.","Cozinhe por 15 minutos, adicione a abóbora em cubos e continue até a lentilha e a abóbora ficarem macias.","Ajuste o sal e deixe reduzir até ficar espesso."]
  },
  {
    id:"receita-52872", title:"Tortilha espanhola de batata e cebola", category:"Almoço e jantar", time:35, servings:5, cost:3.1, vegetarian:true, photo:"receita-52872.jpg", credit:"https://www.themealdb.com/meal/52872", creditName:"Foto no TheMealDB",
    ingredients:[[600,"g de batata"],[1,"cebola"],[5,"ovos"],[3,"colheres de sopa de azeite"],[null,"Sal a gosto"]],
    steps:["Corte as batatas em lâminas e cozinhe devagar no azeite com cebola até amaciar.","Misture com os ovos batidos e sal. Volte à frigideira untada em fogo baixo.","Vire com ajuda de um prato e termine de cozinhar até firmar no centro."]
  },
  {
    id:"receita-52849", title:"Canelone de espinafre e ricota", category:"Almoço e jantar", time:50, servings:5, cost:6.3, vegetarian:true, photo:"receita-52849.jpg", credit:"https://www.themealdb.com/meal/52849", creditName:"Foto no TheMealDB",
    ingredients:[[10,"tubos de canelone"],[250,"g de ricota"],[200,"g de espinafre"],[500,"ml de molho de tomate"],[80,"g de muçarela"],[1,"dente de alho"],[null,"Noz-moscada e sal a gosto"]],
    steps:["Refogue espinafre e alho, esprema o excesso de líquido e misture com ricota, sal e noz-moscada.","Recheie os canelones e cubra com molho em uma travessa. Distribua a muçarela por cima.","Asse conforme o tempo da massa, geralmente 30 a 35 minutos a 190 °C, até borbulhar."]
  },
  {
    id:"receita-52866", title:"Linguine com abóbora e alho assado", category:"Almoço e jantar", time:40, servings:4, cost:4.4, vegetarian:true, photo:"receita-52866.jpg", credit:"https://www.themealdb.com/meal/52866", creditName:"Foto no TheMealDB",
    ingredients:[[350,"g de linguine"],[450,"g de abóbora"],[4,"dentes de alho"],[2,"colheres de sopa de azeite"],[6,"folhas de sálvia"],[null,"Sal e pimenta a gosto"]],
    steps:["Asse a abóbora em cubos e os dentes de alho inteiros com azeite a 210 °C até amaciarem.","Cozinhe a massa e reserve um pouco da água. Amasse parte da abóbora com o alho e a água para fazer o molho.","Envolva o linguine, junte o restante da abóbora e finalize com sálvia."]
  },
  {
    id:"receita-53067", title:"Pimentão recheado com quinoa e feijão", category:"Almoço e jantar", time:45, servings:4, cost:5.6, vegetarian:true, photo:"receita-53067.jpg", credit:"https://www.themealdb.com/meal/53067", creditName:"Foto no TheMealDB",
    ingredients:[[4,"pimentões"],[1.5,"xícara de quinoa cozida"],[1,"xícara de feijão preto cozido"],[0.5,"xícara de milho"],[1,"xícara de molho de tomate"],[60,"g de queijo ralado"],[null,"Cominho e páprica a gosto"]],
    steps:["Corte a tampa dos pimentões e retire as sementes. Misture quinoa, feijão, milho, parte do molho e temperos.","Recheie e coloque numa travessa com o molho restante no fundo.","Cubra com queijo e asse a 195 °C por 25 a 30 minutos, até o pimentão ficar macio."]
  },
  {
    id:"receita-53075", title:"Omelete filipina de berinjela inteira", category:"Almoço e jantar", time:35, servings:2, cost:3.8, vegetarian:true, photo:"receita-53075.jpg", credit:"https://www.themealdb.com/meal/53075", creditName:"Foto no TheMealDB",
    ingredients:[[2,"berinjelas pequenas"],[3,"ovos"],[1,"colher de sopa de óleo"],[null,"Sal e cebolinha a gosto"]],
    steps:["Asse as berinjelas inteiras até amaciarem e a pele soltar. Retire a pele e achate a polpa com um garfo.","Bata os ovos com sal. Passe cada berinjela no ovo e leve a uma frigideira untada.","Doure dos dois lados até o ovo firmar e finalize com cebolinha."]
  },
  {
    id:"receita-52867", title:"Chili vegetariano de feijão e legumes assados", category:"Almoço e jantar", time:45, servings:6, cost:4.4, vegetarian:true, photo:"receita-52867.jpg", credit:"https://www.themealdb.com/meal/52867", creditName:"Foto no TheMealDB",
    ingredients:[[3,"xícaras de feijão vermelho cozido"],[1,"abobrinha"],[1,"pimentão"],[1,"cebola"],[350,"g de tomate triturado"],[1,"colher de sopa de óleo"],[null,"Cominho, páprica e pimenta a gosto"]],
    steps:["Misture abobrinha, pimentão e cebola em cubos com óleo e asse a 220 °C por 20 minutos.","Ferva o feijão com tomate, cominho, páprica e pimenta até encorpar.","Incorpore os legumes assados, acerte o sal e cozinhe por mais 5 minutos."]
  }
];
