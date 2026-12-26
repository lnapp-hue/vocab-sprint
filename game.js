/* ==== js/00-words.js ==== */

// ===== WORD LISTS: one block per unit. To add a unit, add its name to UNITS and its words to RAW. =====
// Format: English | German | Emoji | Unit | Example sentence with ___ (optional) | Extra (optional: opp:<opposite> or wf:<verb>)
// Irregular verbs from the boxes in the vocabulary list: infinitive | simple past | past participle | German | page of simple past | page of past participle | gap sentence (simple past) | gap sentence (present perfect)
const VRAW = `
be|was/were|been|sein|202|219|Yesterday I ___ (be) very tired.{was}|Have you ever ___ (be) to London?
throw|threw|thrown|werfen|204|220|Tom ___ (throw) the ball over the fence.|Oh no! Someone has ___ (throw) a stone at the window.
hear|heard|heard|hören|204|220|Last night I ___ (hear) a strange noise.|Have you ___ (hear) the news?
catch|caught|caught|fangen|204|224|The goalkeeper ___ (catch) the ball.|Look! The cat has ___ (catch) a mouse.
choose|chose|chosen|aussuchen, (aus)wählen|204|221|Yesterday I ___ (choose) a new book at the library.|Have you ___ (choose) a book yet?
go|went|gone|gehen|204|219|Last Saturday we ___ (go) to the cinema.|Mum isn’t here. She has ___ (go) to the shops.
make|made|made|machen; herstellen|204|219|Last week Mum ___ (make) a cake for my birthday.|Look, I have ___ (make) a cake for you!
say|said|said|sagen|204|231|“Hello!” she ___ (say) with a smile.|He has ___ (say) sorry three times.
see|saw|seen|sehen|204|219|Yesterday we ___ (see) a fox in the garden.|I have never ___ (see) a whale.
sit|sat|sat|sitzen; sich setzen|204|231|We ___ (sit) on the beach all afternoon.|I have just ___ (sit) down.
swim|swam|swum|schwimmen|204|231|Last summer I ___ (swim) in the sea every day.|Have you ever ___ (swim) in a lake?
take|took|taken|nehmen; bringen|204|220|Dad ___ (take) lots of photos on our holiday.|Who has ___ (take) my pen?
think|thought|thought|denken, glauben|204|231|At first I ___ (think) the test was easy.|I have ___ (think) about your idea.
write|wrote|written|schreiben|204|220|Emma ___ (write) a long letter to her grandma.|I have just ___ (write) an email to my friend.
come|came|come|kommen|204|219|My cousins ___ (come) to our party last Sunday.|Our new neighbours have ___ (come) to say hello.
do|did|done|tun, machen|204|219|I ___ (do) my homework after school yesterday.|I have already ___ (do) my homework.
fall|fell|fallen|fallen|204|219|Ben ___ (fall) off his bike last week.|Oh no, the vase has ___ (fall) off the table!
feel|felt|felt|fühlen; sich fühlen|204|226|After the race I ___ (feel) very tired.|I have never ___ (feel) so happy.
get|got|got|bekommen; werden|204|226|I ___ (get) a new phone for my birthday last year.|I have ___ (get) a new bike.
have|had|had|haben|204|219|We ___ (have) pizza for dinner last night.|We have ___ (have) a great day at the zoo.
know|knew|known|wissen; kennen|204|230|She ___ (know) all the answers in the quiz.|I have ___ (know) Lisa for five years.
leave|left||verlassen; zurücklassen|204|0|The train ___ (leave) at six o’clock this morning.|
run|ran|run|laufen, rennen|204|220|Jack ___ (run) to the bus stop because he was late.|I have ___ (run) all the way home.
send|sent|sent|schicken, senden|204|231|Last week Grandma ___ (send) me a postcard from Spain.|Have you ___ (send) the invitations yet?
sing|sang|sung|singen|204|231|The children ___ (sing) a song for their teacher.|Have you ever ___ (sing) in a choir?
win|won|won|gewinnen|204|220|Our team ___ (win) the match yesterday.|Great! Our team has ___ (win) the cup!
mean|meant|meant|bedeuten; meinen|205|230|I’m sorry. I ___ (mean) to call you yesterday.|
ring|rang|rung|klingeln, läuten|205|231|The phone ___ (ring) in the middle of the night.|Has the bell ___ (ring) yet?
hit|hit|hit|schlagen; treffen|205|221|Yesterday Tom ___ (hit) the ball very hard.|Ouch! The ball has ___ (hit) my head.
bring|brought|brought|(mit-, her)bringen|205|220|Lucy ___ (bring) her dog to the party.|I have ___ (bring) you some flowers.
find|found|found|finden|205|221|Last week I ___ (find) ten pounds in the street.|Hooray! I have ___ (find) my key!
give|gave|given|geben|205|226|My aunt ___ (give) me a T-shirt for my birthday.|Grandma has ___ (give) me some money.
grow|grew|grown|anbauen, anpflanzen; wachsen|205|223|Last year Grandpa ___ (grow) tomatoes in his garden.|Wow, you have ___ (grow) a lot this year!
hold|held|held|halten|205|230|The baby ___ (hold) my finger.|Have you ever ___ (hold) a snake?
meet|met|met|(sich) treffen|205|220|We ___ (meet) our friends at the park after school.|Have you ___ (meet) our new teacher?
put|put|put|legen, stellen|205|230|Yesterday I ___ (put) my keys on the table.|Where have you ___ (put) my glasses?
read|read|read|lesen|205|221|Last week I ___ (read) a great book about dragons.|I have ___ (read) all the books in this series.
tell|told|told|erzählen, berichten|205|219|Mia ___ (tell) me a funny story yesterday.|Have you ___ (tell) your parents about the trip?
bite|bit|bitten|beißen|206|224|The dog ___ (bite) the postman last week.|Help! A dog has ___ (bite) me!
buy|bought|bought|kaufen|207|220|Mum ___ (buy) some apples at the market yesterday.|Dad has just ___ (buy) a new car.
drink|drank|drunk|trinken|207|221|After the match I ___ (drink) a whole bottle of water.|Who has ___ (drink) all the milk?
eat|ate|eaten|essen|207|219|Last Sunday we ___ (eat) fish and chips at the beach.|Have you ever ___ (eat) sushi?
feed|fed|fed|füttern|207|220|This morning I ___ (feed) the cat before school.|Have you ___ (feed) the rabbits today?
forget|forgot|forgotten|vergessen|207|226|Oh no! I ___ (forget) my PE kit this morning.|Oh no, I have ___ (forget) my homework!
ride|rode|ridden|reiten; (Rad) fahren|207|221|Last weekend we ___ (ride) our bikes to the lake.|Have you ever ___ (ride) a horse?
sell|sold|sold|verkaufen|207|221|Tim ___ (sell) his old bike last month.|Tim has ___ (sell) his old bike.
speak|spoke|spoken|sprechen|207|231|Our new teacher ___ (speak) to us in English.|Have you ever ___ (speak) to a famous person?
understand|understood|understood|verstehen|207|231|I ___ (understand) everything in the lesson yesterday.|I haven’t ___ (understand) the question.
wake up|woke up|woken up|aufwachen|207|220|This morning I ___ (wake up) at six o’clock.|Shh! The baby has just ___ (wake up).
wear|wore|worn|tragen (Kleidung)|207|231|Yesterday Sophie ___ (wear) her new red dress.|I have never ___ (wear) a hat like that.
hang|hung|hung|hängen|208|230|Dad ___ (hang) the picture on the wall.|We have ___ (hang) the pictures on the wall.
lie|lay|lain|liegen|212|230|Last summer we ___ (lie) in the sun all day.|The cat has ___ (lie) in the sun all morning.
stick|stuck|stuck|stechen, stecken|212|231|Tom ___ (stick) a stamp on the letter.|I have ___ (stick) the photos in my diary.
shake|shook|shaken|schütteln|212|231|The teacher ___ (shake) her head and smiled.|Have you ___ (shake) the bottle?
stand|stood|stood|stehen|212|231|We ___ (stand) in the rain for an hour.|We have ___ (stand) in this line for an hour!
cost|cost|cost|kosten|214|224|My new shoes ___ (cost) forty euros.|This trip has ___ (cost) a lot of money.
break|broke|broken|(zer)brechen; kaputt machen|214|219|Max ___ (break) his arm last winter.|Oh no! I have ___ (break) my glasses.
fight|fought|fought|kämpfen|215|226|The two cats ___ (fight) in the garden last night.|The two brothers have never ___ (fight).
cut|cut|cut|schneiden|217|224|I ___ (cut) my finger with a knife yesterday.|Ouch! I have ___ (cut) my finger.
begin|began|begun|beginnen, anfangen|218|224|The film ___ (begin) at eight o’clock last night.|Hurry up! The film has already ___ (begin).
hide|hid|hidden|(sich) verstecken|219|219|The children ___ (hide) behind the tree.|Where have you ___ (hide) the presents?
show|showed|shown|zeigen|221|221|Lena ___ (show) me her new puppy yesterday.|Has Lena ___ (show) you her new puppy?
sleep|slept|slept|schlafen|221|221|I ___ (sleep) for ten hours last night.|I haven’t ___ (sleep) well this week.
hurt|hurt|hurt|wehtun; verletzen|221|221|I ___ (hurt) my knee in the PE lesson.|Have you ___ (hurt) your leg?
light|lit|lit|anzünden|223|223|Dad ___ (light) the candles on the cake.|Dad has ___ (light) the fire.
blow out|blew out|blown out|auspusten, ausblasen|223|223|Anna ___ (blow out) all the candles on her cake.|She has ___ (blow out) all the candles.
draw|drew|drawn|zeichnen|224|224|Yesterday Paul ___ (draw) a picture of his dog.|Look, I have ___ (draw) a picture of you!
drive|drove|driven|(Auto) fahren|224|224|Last summer we ___ (drive) to Italy.|Has your mum ever ___ (drive) a bus?
fly|flew|flown|fliegen|225|225|Two years ago we ___ (fly) to New York.|Have you ever ___ (fly) in a plane?
become|became|become|werden|226|226|Last year my sister ___ (become) a teacher.|My brother has ___ (become) a doctor.
pay|paid|paid|bezahlen|231|231|Dad ___ (pay) for the tickets.|Have you ___ (pay) for the tickets?
`;
const VERBS = VRAW.trim().split("\n").map(l => { const [inf,past,pp,de,vp,vpp,sp,spp]=l.split("|"); return {inf,past,pp,de,vp:+vp,vpp:+vpp,sp,spp}; });
const VFORMS = {past:{name:"Simple past", ico:"⏮️", ex:"go → went", desc:"The 2nd form: go → went. Yesterday I went to school."},
                pp:{name:"Present perfect", ico:"✅", ex:"go → gone", desc:"The 3rd form: go → gone. I have never been to London."},
                both:{name:"Both", ico:"🔁", ex:"went · gone", desc:"Simple past and present perfect mixed: go – went – gone."}};
const VTYPES = {easy:["vTf","vMc","vGap","vTf","vMc","vRow","vGap","vTf","vMc","vGap"],
                normal:["vMc","vGap","vType","vTf","vGapType","vMc","vRow","vGap","vType","vGapType"],
                hard:["vGapType","vType","vGapType","vGap","vGapType","vType","vRow","vGapType","vType","vMc"]};
let topic = ["verbs","test","listen"].includes(store("vs6_topic")) ? store("vs6_topic") : "vocab", vform = VFORMS[store("vs6_vform")] ? store("vs6_vform") : "past";
const UNITS = {1:"In the summer holidays", 2:"A school day", 3:"Out and about", 4:"On Dartmoor", 5:"Celebrate!"};
const RAW = `summer|Sommer|☀️|1|8|201|In ___ we go swimming every day.
grandparents|Großeltern|👵|1|8|201|My ___ are my mum’s and dad’s parents.
parents|Eltern|👨‍👩‍👧|1|8|201|My ___ are my mum and my dad.
windy|windig|💨|1|8|201|It’s very ___. My umbrella is flying away!
wind|Wind|🌬️|1|8|201|The ___ is very strong today. Hold on to your hat!
project|Projekt|📋|1|8|201|Our class is doing a ___ about the rainforest.
I can't wait to see ...|Ich kann es kaum erwarten, ... zu sehen.|🤩|1|8|201|
rainforest|Regenwald|🌴|1|8|201|Many monkeys and parrots live in the hot, wet ___ in Brazil.
forest|Wald|🌲|1|8|201|We walked through the dark ___ and saw a fox.
rain|Regen|🌧️|1|8|201|Take an umbrella. There will be ___ this afternoon.
(to) rain|regnen|☔|1|8|201|Look at the dark clouds. It’s going to ___ soon.
plant|Pflanze|🪴|1|8|201|Give the ___ some water or it will die.
the USA|die USA (die Vereinigten Staaten von Amerika)|🇺🇸|1|8|201|New York and Los Angeles are big cities in ___.
sights|Sehenswürdigkeiten|🗽|1|8|201|Big Ben and Tower Bridge are famous ___ in London.
(to) take photos|fotografieren, Fotos machen|📸|1|8|201|On holiday I like to ___ with my new camera.
stop|Halt; Station, Haltestelle|🚏|1|8|201|Get off the bus at the next ___.
full (of)|voll|🥛|1|8|201|The bus was ___ of tourists, so we had to stand.
cloudy|bewölkt|🌥️|1|8|201|It’s ___, so I can’t see the sun.
cloud|Wolke|☁️|1|8|201|There isn’t a single ___ in the blue sky today.
caravan|Wohnwagen|🚐|1|8|201|We don’t sleep in a tent. We sleep in a ___ behind our car.
(to) get|bekommen|🎁|1|8|201|Did you ___ a lot of presents for your birthday?
weather|Wetter|⛅|1|8|201|The ___ is nice today: sunny and warm.
wave|Welle|🌊|1|8|201|A big ___ came in from the sea and we all got wet.
tomorrow|morgen|📆|1|8|201|Today is Monday, ___ is Tuesday.
world|Welt|🌍|1|8|201|Mount Everest is the highest mountain in the ___.
warm|warm|🌤️|1|8|201|The water in the pool is nice and ___, not cold.
sunny|sonnig|🌞|1|8|202|It’s a ___ day, so let’s go to the beach.
mountain|Berg|⛰️|1|8|202|Ben Nevis is the highest ___ in Britain.
beautiful|schön|😍|1|8|202|What a ___ garden with all those flowers!
I like her a lot.|Ich mag sie sehr.|💕|1|8|202|
Say hello to ... for me.|Grüß ... von mir.|👋|1|8|202|
message|Nachricht|💬|1|8|202|Tom isn’t at home. Do you want to leave a ___ for him?
brochure|Broschüre, Prospekt|📰|1|8|202|We got a ___ about the hotel with lots of photos.
phone call|Anruf; Telefongespräch|📞|1|10|202|I had a long ___ with my grandma last night.
(to) phone sb.|jn. anrufen|📱|1|10|202|I’ll ___ you this evening, OK?
(to) answer the phone|ans Telefon gehen|☎️|1|10|202|The phone is ringing. Can you ___, please?
(to) be in|zu Hause sein|🏠|1|10|202|Is your mum at home? – No, she won’t ___ until six.
(to) be out|nicht zu Hause sein, nicht da sein|🚪|1|10|202|Sorry, Jack isn’t here. He’s going to ___ all day.
(to) leave a message|eine Nachricht hinterlassen|📝|1|10|202|Nobody is answering. Let’s ___ on the answering machine.
holiday|Urlaub|🏖️|1|10|202|We go on ___ to Spain every summer.
were|Vergangenheitsform von „be“ (we/you/they)|⏪|1|10|202|Yesterday we ___ at the zoo with our class.
was|Vergangenheitsform von „be“ (I/he/she/it)|⏮️|1|10|202|Last night I ___ very tired, so I went to bed early.
..., right?|..., nicht wahr?|❓|1|10|202|
at first|zuerst, anfangs, am Anfang|1️⃣|1|10|202|It was cold ___, but later it was warm and sunny.
bad|schlecht, schlimm|👎|1|10|202|The weather was ___, so we stayed at home.
fun park|Vergnügungspark|🎢|1|10|202|The roller coaster at the ___ was really fast.
ride|Fahrt (auch Karussellfahrt u.Ä.)|🎠|1|10|202|The ___ on the big wheel took ten minutes.
What were the rides like?|Wie waren die Fahrten/Karussells?|🎡|1|10|202|
fantastic|fantastisch|🤩|1|10|202|The film was ___! I loved every minute of it.
country|Land (Staat)|🗺️|1|10|202|France is a ___ in Europe.
building|Gebäude|🏢|1|10|202|The tallest ___ in our town has twenty floors.
if|wenn, falls|🤔|1|10|202|You can come with us ___ you want.
(to) bring|(mit-, her)bringen|🎒|1|10|203|Please ___ your PE kit to school tomorrow.
one more time|noch einmal, noch ein Mal|🔁|1|10|203|I didn’t understand. Can you say it ___, please?
time|Mal|🔂|1|10|203|This is the third ___ I’ve told you to tidy your room!
past|Vergangenheit|⏳|1|11|203|In history we learn about the ___.
train|Zug|🚆|1|12|203|We went from London to Plymouth by ___.
island|Insel|🏝️|1|12|203|There are no cars on our little ___ in the sea.
campsite|Zeltplatz|🏕️|1|12|203|We put up our tent at a ___ near the beach.
lake|(Binnen-)See|🏞️|1|12|203|In summer we go swimming in the ___.
shopping mall|(großes) Einkaufszentrum|🛍️|1|12|203|The new ___ has more than a hundred shops.
rainy|regnerisch|🌦️|1|12|203|It was a ___ day, so we watched films at home.
paragraph|Absatz (in einem Text)|📄|1|13|203|Read the first ___ of the text again.
expensive|teuer|💰|1|13|203|That bike is too ___. I can’t buy it.
cheap|billig, preiswert|🏷️|1|13|203|The T-shirt was only three pounds. It was really ___.
chips|Pommes frites|🍟|1|13|203|Can I have fish and ___, please?
sky|Himmel|🌌|1|13|203|The ___ was blue and there were no clouds.
top|Spitzen-|🔝|1|13|203|He is a ___ footballer. He plays for a big club.
drawing|Zeichnung|🖼️|1|13|203|Look at my ___ of a horse. I did it with pencils.
(to) draw|zeichnen|✏️|1|13|203|Can you ___ a picture of your house?
order|Reihenfolge|🔢|1|13|203|Put the words in the right ___.
(to) think of sth.|sich etwas ausdenken; an etwas denken|💭|1|13|203|Can you ___ a good name for our band?
another|ein(e) andere(r, s); noch ein(e)|➕|1|13|203|Can I have ___ piece of cake, please?
(to) arrange|anordnen|🗂️|1|13|203|___ the photos in the right order.
neighbour|Nachbar/in|🏘️|1|14|203|Our ___ has a big dog that barks all night.
note|Notiz, Mitteilung|🗒️|1|14|203|Mum left a ___ on the fridge: “Back at six.”
tea|leichte Nachmittags- oder Abendmahlzeit|🫖|1|14|203|In Britain some people have their ___ at about six o’clock.
Love, ...|Alles Liebe, ... / Liebe Grüße, ... (Briefschluss)|💌|1|14|204|
this afternoon/evening/...|heute Nachmittag/Abend/...|🕓|1|14|204|
son|Sohn|👦|1|14|204|Mr and Mrs Green have a ___ called Leo.
daughter|Tochter|👧|1|14|204|They also have a ___ called Emma.
..., you see.|..., weißt du.|🗣️|1|14|204|
lonely|einsam|😔|1|14|204|My grandpa lives alone. He is often ___.
(to) be busy|beschäftigt sein; viel zu tun haben|🏃|1|14|204|Sorry, I can’t help you now. I’m going to ___ all day.
I'm sorry about ...|Es tut mir leid wegen ...|😞|1|14|204|
already|schon, bereits|✅|1|14|204|Don’t worry, I’ve ___ done my homework.
(to) invite sb. (to)|jn. einladen (zu)|✉️|1|14|204|I want to ___ all my friends to my party.
only|erst|⏱️|1|14|204|It’s ___ five o’clock. We don’t have to go yet.
(to) move in|einziehen|📦|1|14|204|Our new neighbours are going to ___ next week.
a week ago|vor einer Woche|📅|1|14|204|I saw him ___. It was last Monday.
problem|Problem|⚠️|1|14|204|There’s a ___ with my computer. It doesn’t start.
threw|Vergangenheitsform von „throw“|🤾|1|14|204|He ___ the ball over the fence yesterday.
heard|Vergangenheitsform von „hear“|👂|1|14|204|I ___ a strange noise in the night.
news|Nachrichten; Neuigkeiten|📺|1|14|204|Did you watch the ___ on TV? There was a big storm.
around the library / the beach|in der Bücherei / auf dem Strand umher|🚶|1|15|204|
visit|Besuch|🏡|1|16|205|Grandma comes for a ___ every Sunday.
meaning|Bedeutung|💡|1|17|205|What’s the ___ of this word?
(to) mean|bedeuten|📖|1|17|205|What does this word ___ in German?
context|(Text-, Satz-)Zusammenhang, Kontext|🧩|1|17|205|Read the whole sentence. The ___ helps you understand the word.
must|müssen|❗|1|17|205|You ___ wear a helmet when you ride your bike.
(to) get sth.|etwas verstehen, kapieren, mitbekommen|🧠|1|17|205|Sorry, I didn’t ___ the joke. Can you explain it?
similar (to sth./sb.)|(etwas/jm.) ähnlich|🟰|1|17|205|
revision|Wiederholung (des Lernstoffs)|📚|1|17|205|Before the test we did some ___ in class.
(to) ring|klingeln, läuten|🔔|1|18|205|The doorbell will ___ when the pizza arrives.
text message|SMS|📲|1|18|205|I sent her a ___ on my phone.
Did you get my text?|Hast du meine SMS bekommen?|📩|1|18|205|
Yes, I did.|Ja. / Ja, habe ich.|👍|1|18|205|
No, I didn't.|Nein. / Nein, habe ich nicht.|🙅|1|18|205|
invitation (to)|Einladung (zu, nach)|💌|1|18|205|Thanks for the ___ to your party!
(to) be allowed to do sth.|etwas tun dürfen|🆗|1|18|205|
(to) stay|bleiben|🧍|1|18|205|Can I ___ at your house tonight?
easy|einfach, leicht|😌|1|18|205|The test was very ___. I got everything right.
difficult|schwierig, schwer|😓|1|18|205|This puzzle is too ___ for me.
when|als|🕰️|1|18|205|I was eight ___ we moved to Plymouth.
to|um zu|🎯|1|18|205|I went to the shop ___ buy some milk.
(to) hit|schlagen; treffen (auf)|🏏|1|18|205|Don’t ___ your little brother!
(to) miss|verpassen, verfehlen|🙈|1|18|205|Hurry up, or we’ll ___ the bus.
Here you are.|Bitte sehr. / Hier bitte.|🤲|1|18|205|
(to) roll|rollen|🎳|1|18|206|The ball started to ___ down the hill.
against|gegen|🆚|1|18|206|He kicked the ball ___ the wall.
sure|sicher|👌|1|18|206|Are you ___ the shop is open? – Yes, I checked.
careful|vorsichtig|⚠️|1|18|206|Be ___! The road is busy.
Hold on a minute.|Bleib / Bleiben Sie am Apparat. (am Telefon)|☎️|1|20|206|
(to) get in touch (with sb.)|(mit jm.) Kontakt aufnehmen; sich (mit jm.) in Verbindung setzen|🤝|1|21|206|Write to us or ___ with us by email.
(to) stay in touch (with sb.)|(mit jm.) Kontakt halten; (mit jm.) in Verbindung bleiben|📬|1|21|206|Let’s ___ when you go to Germany. Send me lots of photos!
free|kostenlos|🆓|1|21|206|The concert is ___. You don’t have to pay.
rule|Regel, Vorschrift|📏|1|21|206|You must follow every ___ in the swimming pool.
host family|Gastfamilie|👨‍👩‍👧‍👦|1|21|206|When I was in England I stayed with a ___.
Skip didn't stop.|Skip hörte nicht auf.|🐕|1|22|206|
(to) pull|ziehen|🪢|1|22|206|Can you ___ the door? It’s too heavy for me.
(to) be lucky|Glück haben|🍀|1|22|206|I hope we’ll ___ and win the match.
(to) bite|beißen|🐶|1|22|206|Be careful! The dog might ___.
(to) give sb. a hug|jn. umarmen|🫂|1|22|206|
(to) mean|meinen, sagen wollen|💬|1|22|206|What do you ___? I don’t understand you.
(to) be/feel bored|gelangweilt sein, sich langweilen|🥱|1|22|206|
just like ...|genau wie ...|👯|1|22|206|
term|Trimester|🗓️|1|22|206|In England the school year has three ___s.
(to) walk/run/sail/... on|weitergehen/-laufen/-segeln/...|➡️|1|22|206|
boarding school|Internat|🏫|1|22|206|Harry Potter goes to a ___ called Hogwarts.
shocked|schockiert, entsetzt|😱|1|22|206|We were ___ when we heard the bad news.
outdoor|Außen-, im Freien|🌳|1|22|206|Our school has an ___ swimming pool.
(to) climb|klettern; hinaufklettern (auf)|🧗|1|22|206|The cat likes to ___ up the tree.
(to) look forward to sth.|sich auf etwas freuen|😊|1|22|207|I always ___ my birthday.
tear|Träne|💧|1|22|207|She cried and a ___ ran down her face.
She could feel the tears.|Sie konnte die Tränen spüren.|😢|1|22|207|
unhappy|unglücklich|☹️|1|23|207|He was ___ because his best friend moved away.
(to) make notes (on sth.)|(sich) Notizen machen (über/zu etwas) (zur Vorbereitung)|📝|1|26|207|In science lessons we always ___ in our exercise books.
crib sheet|Spickzettel, Merkzettel|🗒️|1|26|207|Don’t use a ___ in the test!
jacket|Jacke, Jackett|🧥|1|27|207|It’s cold. Put on your ___.
pocket|Tasche (Mantel-, Hosentasche)|👖|1|27|207|I’ve got some money in my coat ___.
litter bin|Abfalleimer|🗑️|1|27|207|Put your rubbish in the ___, please.
at Dad's|bei Papa/Vati|👨|1|28|207|My parents live in different houses, so I sleep ___ at the weekend.
apartment|Wohnung|🏢|1|28|207|We live in an ___ on the fifth floor.
screen|Bildschirm|🖥️|1|28|207|Don’t sit so close to the ___. It’s bad for your eyes.
fries|Pommes frites (amerikanisches Englisch)|🍟|1|28|207|In America people say “___” and in Britain they say “chips”.
(to) wash the dishes|das Geschirr abwaschen, spülen|🍽️|1|28|207|After dinner I help Dad ___.
century|Jahrhundert|💯|1|28|207|The castle is from the 15th ___.
(to) land|landen; an Land gehen|🛬|1|28|207|The plane is going to ___ in five minutes.
land|Land|🏞️|1|28|207|After weeks at sea the sailors saw ___ at last.
right now|jetzt gerade|⏰|1|28|207|I can’t talk ___. Can I call you back later?
(to) order|bestellen|🧾|1|28|207|We want to ___ two pizzas, please.
pancake|Pfannkuchen, Eierkuchen|🥞|1|28|208|For breakfast I had a ___ with maple syrup.
outside|vor; außerhalb von|🚪|1|28|208|Let’s meet ___ the cinema at seven.
next to|neben|👉|1|28|208|In class I sit ___ my best friend.
tent|Zelt|⛺|1|28|208|We slept in a ___ at the campsite.
rocky|felsig, steinig|🪨|1|28|208|The beach was very ___, so we wore shoes.
high|hoch|🏔️|1|28|208|The wall is too ___ to climb.
top|Spitze; oberes Ende|🗻|1|28|208|There’s a little house at the ___ of the hill.
shadow|Schatten|👤|1|28|208|When the sun shines, you can see your ___ on the ground.
over|über|🌉|1|29|208|The bird flew ___ the house.
fire|Feuer|🔥|1|29|208|Don’t touch the ___. It’s hot!
soft|weich|🧸|1|29|208|My teddy bear is very ___.
(to) look up|hochsehen, aufschauen|👀|1|29|208|When you hear your name, please ___.
(to) be asleep|schlafen|😴|1|29|208|Be quiet! The baby will soon ___.
torch|Taschenlampe|🔦|1|29|208|It’s dark. Where is my ___?
(to) hang sth. up|etwas aufhängen|🪝|1|29|208|Can you ___ your coat, please?
so that ...|sodass, damit|➡️|1|29|208|
wild|wild|🐺|1|29|208|A tiger is a ___ animal.
again and again|immer wieder|🔁|1|29|208|He tried ___ until it worked.
(to) turn sth. off|etwas ausschalten|📴|1|29|208|Please ___ your phones before the film starts.
my own film/room/...|mein eigener Film / mein eigenes Zimmer / ...|🎬|1|29|208|
memory|Erinnerung|💭|1|29|208|I have a happy ___ of our summer at the beach.
this year's musical|das diesjährige Musical|🎭|2|32|208|
audition|Vorsprechen, Vorsingen, Vorspielen|🎤|2|32|208|She wants a part in the school play, so she has an ___ on Friday.
caller|Anrufer/in|📞|2|32|208|The first ___ on the radio show was a girl from Leeds.
dancer|Tänzer/in|💃|2|32|208|She is a great ___. She takes ballet lessons.
fighter|Kämpfer/in|🥊|2|32|208|The boxer is a strong ___.
helper|Helfer/in|🙋|2|32|208|My little brother is a good ___. He always helps.
listener|Zuhörer/in|👂|2|32|208|Our radio show has lots of ___s every day.
reader|Leser/in|📖|2|32|208|She reads a book every week. She’s a great ___.
runner|Läufer/in|🏃|2|32|208|Tom is the fastest ___ in our class. Nobody can beat him in a race.
shopper|(Ein-)Käufer/in|🛍️|2|32|208|The streets were full of ___s before Christmas.
singer|Sänger/in|🎤|2|32|208|Who is your favourite ___? I love her songs.
speaker|Sprecher/in, Redner/in|📢|2|32|208|The ___ at the meeting talked for an hour.
worker|Arbeiter/in|👷|2|32|208|My dad is a ___ in a car factory.
(to) queue|Schlange stehen, sich anstellen|🚶‍♂️|2|32|209|We have to ___ in front of the cinema.
doorbell|Türklingel, Türglocke|🔔|2|32|209|Someone is ringing the ___.
(to) call out the names|die Namen aufrufen|📢|2|32|209|
article|Artikel|📰|2|32|209|I read an interesting ___ about dolphins in the newspaper.
earphones|Ohrhörer, Kopfhörer|🎧|2|34|209|I listen to music with my ___.
And guess what!|Und stell dir vor! / Und weißt du was?|😮|2|34|209|
I'm going to sing a song.|Ich werde ein Lied singen. / Ich habe vor, ein Lied zu singen.|🎶|2|34|209|
by ...|von ...|✍️|2|34|209|
nervous|nervös, aufgeregt|😬|2|34|209|I’m ___ before a big test.
a bit|ein bisschen, etwas|🤏|2|34|209|The text is ___ long, but it’s not too difficult.
You should ...|Du solltest ... / Ihr solltet ...|☝️|2|34|209|
side|Seite|↔️|2|34|209|Write your name on the left ___ of the page.
a few|ein paar, einige|🔢|2|34|209|Can I have ___ sweets, please? Just three or four.
present|Gegenwart|⏺️|2|35|209|We are learning the simple ___ in English.
future|Zukunft; zukünftige(r, s)|🔮|2|35|209|In the ___ I want to be a vet.
dialogue|Dialog|💬|2|35|209|Read the ___ with a partner. You are Tom and you are Sally.
(to) get ready (for)|sich fertig machen (für); sich vorbereiten (auf)|🎒|2|36|209|Hurry up and ___ for school!
mine|meiner, meine, meins|🙋|2|36|209|That’s not your pencil. It’s ___!
worksheet|Arbeitsblatt|📄|2|36|209|Our teacher gave us a ___ with ten exercises.
(the) longest ...|der/die/das längste ...; am längsten|📏|2|36|209|
(to) label|beschriften; etikettieren|✏️|2|36|209|Please ___ the parts of the plant in your picture.
label|Beschriftung; Schild, Etikett|🏷️|2|36|209|The ___ on the bottle says “orange juice”.
large|groß|🐘|2|36|209|Can I have a ___ pizza, please? I’m very hungry.
(to) get on|vorankommen, zurechtkommen|👍|2|36|209|I hope you ___ well at your new school.
(not) as big as|(nicht) so groß wie|⚖️|2|36|209|My bike is small. It’s ___ yours.
bigger than|größer als|📈|2|36|209|An elephant is much ___ a mouse.
(to) get sth.|(sich) etwas besorgen, (sich) etwas holen|🛒|2|36|210|Can you ___ some bread from the shop?
ours|unserer, unsere, unseres|👪|2|36|210|That isn’t your ball. It’s ___!
awful|schrecklich, fürchterlich|😖|2|36|210|The food was ___. I didn’t eat it.
mistake|Fehler|❌|2|37|210|I made a ___ in my test.
square kilometre|Quadratkilometer|🗺️|2|37|210|The town is about two ___s big.
tall|groß (Person); hoch (Gebäude, Baum)|🦒|2|38|210|A giraffe is very ___.
(the) earth|(die) Erde (der Planet)|🌍|2|38|210|We live on ___. It is the third planet from the sun.
about|ungefähr|🤷|2|38|210|It’s ___ ten kilometres to the next town.
plane|Flugzeug|✈️|2|38|210|We flew to Spain by ___.
(to) read aloud|laut (vor)lesen|📖|2|39|210|Can you ___ the poem to the class?
(to) make sure that ...|sich vergewissern, dass ...; darauf achten, dass ...; dafür sorgen, dass ...|✔️|2|39|210|
everything|alles|🌐|2|39|210|I want to know ___ about dinosaurs.
(to) pause|innehalten, pausieren; eine Pause einlegen|⏸️|2|39|210|Before she answered, she ___d for a moment.
scared|verängstigt|😨|2|39|210|My little brother is ___ of the dark.
full stop|Punkt|⏺️|2|39|210|At the end of a sentence you write a ___.
comma|Komma|✒️|2|39|210|“I like apples, bananas and pears.” There is a ___ after “apples”.
colon|Doppelpunkt|➗|2|39|210|In “Note: no dogs!” there is a ___ after “Note”.
question mark|Fragezeichen|❓|2|39|210|Every question ends with a ___.
exclamation mark|Ausrufezeichen|❗|2|39|210|“Stop!” has an ___ at the end.
hyphen|Bindestrich|➖|2|39|210|In “good-looking” there is a ___.
(to) change|(ver)ändern; sich (ver)ändern|🔄|2|39|210|She likes to ___ her hair colour every month.
brilliant|großartig, genial, glänzend|🌟|2|40|211|You got all the answers right? That’s ___!
yours|deiner, deine, deins; eurer, eure, eures|👉|2|40|211|My pen is broken. Can I use ___, please?
hers|ihrer, ihre, ihrs|👩|2|40|211|That isn’t Anna’s bag. ___ is red.
lovely|schön, hübsch, herrlich|🥰|2|40|211|What a ___ day! The sun is shining.
even|sogar|‼️|2|40|211|It was so cold that ___ the lake was frozen.
more beautiful (than)|schöner (als)|💐|2|40|211|I think a rose is ___ a tulip.
(the) most beautiful|der/die/das schönste ...; am schönsten|👑|2|40|211|She’s the ___ girl in the class.
so far|bis jetzt; bis hierher|📍|2|40|211|We’ve walked ten kilometres ___.
stage|Bühne|🎪|2|41|211|The band went on ___ and started to play.
on my/your/their/... own|allein|🧍|2|41|211|
talented|begabt, talentiert|🌟|2|41|211|She sings, dances and plays the piano. She’s very ___.
(to) cheer|jubeln|🙌|2|41|211|The fans started to ___ when the team scored.
(to) clap|(Beifall) klatschen|👏|2|41|211|After the song, everybody began to ___.
cinema|Kino|🎬|2|42|211|Let’s watch the new film at the ___ tonight.
concert|Konzert|🎵|2|42|211|We went to a pop ___ last night.
recorder|Blockflöte|🎶|2|42|211|In music lessons I play the ___. It’s a small instrument you blow into.
theatre|Theater|🎭|2|42|211|We saw a play at the ___ in London.
syllable|Silbe|🔤|2|43|211|“Banana” has three ___s: ba-na-na.
fashion|Mode|👗|2|43|211|She always wears the newest ___.
round the world|um die Welt|🌍|2|43|211|They want to sail ___ in a small boat.
town hall|Rathaus|🏛️|2|43|211|People can get married at the ___ in the town centre.
snow|Schnee|❄️|2|43|211|In winter there is often ___ on the mountains.
whose?|wessen?|❔|2|44|211|
fat|dick, fett|🐷|2|44|211|Our cat is very ___ because it eats too much.
paw|Pfote, Tatze|🐾|2|44|211|The dog hurt its ___ and can’t walk.
stairs|Treppe; Treppenstufen|🪜|2|44|211|Our classroom is on the second floor, so we walk up the ___.
What could be better?|Was könnte besser sein?|😎|2|46|211|
clear|klar, deutlich|🔍|2|46|212|The water is so ___ that you can see the fish.
size|Größe|📐|2|46|212|What ___ are your shoes? – 38.
correct|richtig, korrekt|✔️|2|46|212|Your answer is ___. Well done!
like this|so|👆|2|46|212|Hold your pen ___. Look, it’s easy.
(to) lie|liegen|🛌|2|47|212|The cat likes to ___ in the sun.
(to) wake sb. up|jn. (auf)wecken|⏰|2|47|212|Can you ___ Tom? It’s already seven o’clock.
shy|schüchtern, scheu|🙈|2|47|212|He is very ___ and doesn’t speak much in class.
(to) stick sth. into sth.|etwas in etwas stechen, stecken|📌|2|48|212|
fork|Gabel|🍴|2|48|212|You eat spaghetti with a ___.
knife|Messer|🔪|2|48|212|You need a ___ and a fork to eat steak.
spoon|Löffel|🥄|2|48|212|You eat soup with a ___.
(to) drop sth.|etwas fallen lassen|🫳|2|48|212|Be careful! Don’t ___ the plates.
drama|Schauspiel; darstellende Kunst|🎭|2|48|212|In ___ lessons we act out little plays.
gel|Gel|🧴|2|48|212|He put some ___ in his hair.
sunglasses|(eine) Sonnenbrille|🕶️|2|48|212|It’s so sunny. Where are my ___?
glasses|(eine) Brille|👓|2|48|212|I can’t read without my ___.
arm|Arm|💪|2|48|212|She broke her ___ when she fell off her bike.
flash|Lichtblitz|📸|2|48|212|There was a ___ and then we heard the thunder.
head|Kopf|🗣️|2|48|212|Wear a helmet to protect your ___.
(to) shake|schütteln|🫨|2|48|212|___ the bottle before you open it.
(to) beep|piepen|📟|2|48|212|The microwave will ___ when the food is ready.
(to) wish|wünschen|🌠|2|48|212|I ___ I could fly like a bird.
(to) stand|stehen; sich (hin)stellen|🧍|2|49|212|Please ___ in a line and wait.
most people / most of them|die meisten Menschen / die meisten von ihnen|👥|2|49|212|
one by one|einer nach dem anderen|🚶|2|49|212|The children came into the room ___.
except|außer, bis auf|🚫|2|49|213|Everyone came to the party ___ Tom. He was ill.
good-looking|gutaussehend|😎|2|49|213|Her brother is tall and ___.
Anyway, ...|Jedenfalls, ... / Wie dem auch sei, ... / Aber egal, ...|🤷|2|49|213|
out and about|unterwegs|🚶|3|52|213|We were ___ in town all day.
opposite|gegenüber (von)|↔️|3|52|213|The bank is ___ the school, on the other side of the street.
post office|Postamt|📮|3|52|213|I need a stamp. Let’s go to the ___.
station|Bahnhof|🚉|3|52|213|The train leaves from the ___.
church|Kirche|⛪|3|52|213|The ___ bells ring on Sunday.
roundabout|Kreisverkehr|🔄|3|52|213|The cars drive round and round the ___.
on the corner of ... and ...|..., Ecke ...|📍|3|52|213|
(to) cross|überqueren, kreuzen; sich kreuzen|🚸|3|52|213|Be careful when you ___ the road.
(to) turn left/right|(nach) links/rechts abbiegen|↪️|3|52|213|
straight on|geradeaus weiter|⬆️|3|52|213|Don’t turn left or right. Go ___.
past|vorbei (an), vorüber (an)|➡️|3|52|213|We walked ___ the old church.
Excuse me, ...|Entschuldigung, ... / Entschuldigen Sie, ...|🙋|3|52|213|
(to) tell sb. the way (to ...)|jm. den Weg (nach ...) beschreiben|🗺️|3|52|213|
(to) ask sb. the way|jn. nach dem Weg fragen|🧭|3|52|214|We were lost, so we had to ___.
visitor|Besucher/in, Gast|🧳|3|52|214|There were lots of ___s in the castle today.
pedestrian zone|Fußgängerzone|🚶|3|54|214|No cars are allowed in the ___ in the town centre.
after|nachdem|⏭️|3|54|214|Brush your teeth ___ you’ve eaten.
just after ...|gleich nachdem ...; kurz nachdem ...|⏱️|3|54|214|
(to) cost|kosten|💶|3|54|214|How much does this T-shirt ___?
(to) close|schließen, zumachen|🔒|3|54|214|Can you ___ the window? It’s cold.
chocolate|Praline|🍫|3|54|214|Grandma gave me a box of ___s for my birthday.
(to) need to do sth.|etwas tun müssen|❗|3|54|214|I ___ my homework before I can play.
flower|Blume; Blüte|🌸|3|54|214|A rose is a red ___.
stall|(Markt-)Stand|🛒|3|54|214|I bought some apples at a ___ at the market.
plastic|Plastik, Kunststoff|🧴|3|54|214|This bottle isn’t glass. It’s made of ___.
(to) break|zerbrechen, kaputt machen; brechen, kaputt gehen|💥|3|54|214|Be careful, or you’ll ___ the glass.
felt pen|Filzstift|🖊️|3|54|214|Can I borrow your red ___?
as|als, während|⏳|3|54|214|The phone rang ___ I was having a shower.
cash desk|Kasse (in Geschäften)|💳|3|54|214|You pay for your things at the ___.
shop assistant|Verkäufer/in|🧑‍💼|3|54|214|The ___ helped me find the right size.
set|Satz, Set|🧰|3|54|214|I got a new ___ of colour pencils.
Have you got ...?|Haben Sie ...? / Hast du ...? / Habt ihr ...?|🙋|3|54|214|
change|Wechselgeld|🪙|3|54|214|Here’s your ___: two euros and fifty cents.
(to) know about sth.|sich mit etwas auskennen; über etwas Bescheid wissen|🧠|3|56|214|I don’t ___ cars, but my dad does.
gram|Gramm|⚖️|3|58|214|You need 200 ___s of flour for this cake.
packet|Packung, Päckchen|📦|3|58|215|Can you buy a ___ of biscuits at the shop?
tin|Dose|🥫|3|58|215|Open the ___ of soup and warm it up.
juice|Saft|🧃|3|58|215|I drink orange ___ for breakfast.
tomato|Tomate|🍅|3|58|215|A ___ is red and you can put it in a salad.
sock|Socke|🧦|3|58|215|I have a hole in my ___.
(to) scan a text|einen Text schnell nach bestimmten Wörtern/Informationen absuchen|🔎|3|59|215|
skill|Fertigkeit|🛠️|3|59|215|Reading is an important ___.
souvenir|Andenken, Souvenir|🗿|3|59|215|I bought a ___ for my mum in London.
magic|magisch, Zauber-|🪄|3|60|215|The wizard waved his ___ wand.
(to) make sb. sth.|jn. zu etwas machen|🎖️|3|60|215|The song will ___ you famous!
(to) fight sb.|jn. bekämpfen; gegen jn. kämpfen|🥊|3|60|215|The two dogs started to ___ over the ball.
prize|Preis, Gewinn|🏆|3|60|215|She won first ___ in the competition.
just then|genau in dem Moment; gerade dann|⚡|3|60|215|I was about to leave. ___ the phone rang.
slowly|langsam|🐌|3|60|215|A snail moves very ___.
wall|Mauer; Wand|🧱|3|60|215|That ___ is too high to climb.
role|Rolle (in einem Theaterstück, Film)|🎭|3|60|215|Who plays the main ___ in the film?
as kung fu master|als Kung-Fu-Meister|🥋|3|60|215|
in a loud/soft voice|mit lauter/sanfter Stimme|🗣️|3|60|215|
up and down|auf und ab; rauf und runter|↕️|3|60|216|The dog ran ___ the stairs all morning.
good|brav|😇|3|60|216|Be ___ and eat your vegetables!
responsible|verantwortlich|🧑‍🏫|3|60|216|The captain is ___ for the team.
(to) look after sb.|auf jn. aufpassen; sich um jn. kümmern|👶|3|60|216|Can you ___ my cat while I’m on holiday?
well|gut|👌|3|60|216|You did very ___ in the test.
(to) worry (about)|sich Sorgen machen (wegen, um)|😟|3|60|216|Don’t ___. Everything will be OK.
(to) happen (to)|geschehen, passieren (mit)|❗|3|60|216|What will ___ to the old house?
(to) describe sth. (to sb.)|(jm.) etwas beschreiben|🗣️|3|61|216|Can you ___ your bedroom to me?
irregular|unregelmäßig|🔀|3|61|216|“Go” is an ___ verb: go – went.
topic|Thema, Themengebiet|🏷️|3|62|216|The ___ of our project is “water”.
(to) highlight|hervorheben, markieren (mit Textmarker)|🖍️|3|62|216|___ the most important words with a yellow pen.
example|Beispiel|📌|3|62|216|Can you give me an ___, please?
(to) underline|unterstreichen|✍️|3|62|216|Please ___ the new words with a red pen.
draft|Entwurf|📝|3|62|216|Write a ___ first and then your final text.
back|Rückseite, hintere Seite|🔙|3|64|216|Write your name on the ___ of the photo.
front|Vorderseite, vordere Seite|🔜|3|64|216|We sat at the ___ of the bus, near the driver.
seat|Sitz, Platz|💺|3|64|216|Is this ___ free? Can I sit here?
not ... anybody/anyone|niemand|🙅|3|64|216|
Who did you dance with?|Mit wem hast du getanzt?|💃|3|64|216|
Who danced with you?|Wer hat mit dir getanzt?|🕺|3|64|216|
close (to)|nah, dicht (bei, an)|📍|3|64|216|Don’t stand so ___ to the fire!
(to) whisper|flüstern|🤫|3|64|216|Please ___. The baby is sleeping.
(to) cry|schreien; weinen|😢|3|64|216|The baby started to ___ because it was hungry.
(to) look around|sich umsehen, sich umdrehen; sich umschauen|👀|3|64|216|We had an hour to ___ the town.
not ... at all|überhaupt nicht(s), gar nicht(s); überhaupt kein/e, gar kein/e|🚫|3|64|217|
(to) hurry|eilen; sich beeilen|🏃|3|64|217|___ up, or we will miss the bus!
(to) be interested (in)|interessiert sein (an), sich interessieren (für)|🤓|3|64|217|My little sister will ___ this book. She loves horses.
race|Rennen|🏁|3|64|217|Who won the ___ on sports day?
change|Änderung, Veränderung|🔄|3|64|217|There will be a ___ in the timetable next week.
subject|Subjekt|🔤|3|65|217|In “Tom plays football”, “Tom” is the ___.
object|Objekt|🔡|3|65|217|In “I love dogs”, “dogs” is the ___.
broken|zerbrochen, kaputt; gebrochen|💔|3|66|217|My phone is ___. I dropped it.
that's why|deshalb, darum|➡️|3|66|217|I was ill. ___ I didn’t come to school.
gate|Tor, Pforte, Gatter|🚪|3|66|217|Close the garden ___, or the dog will run out.
Cut!|Schnitt! (beim Filmen)|🎬|3|66|217|
(to) cut|schneiden|✂️|3|66|217|Can you ___ the cake into eight pieces?
(to) disappear|verschwinden|🫥|3|66|217|Look! The sun is going to ___ behind the clouds.
up here|hier oben; nach hier oben|⬆️|3|66|217|Come ___! You can see the whole town from here.
roof|Dach|🏠|3|66|217|There is a cat on the ___ of our house.
view (of)|Aussicht, Blick (auf)|🌄|3|66|217|We had a great ___ of the sea from our room.
shore|Ufer (eines Sees), Strand|🏖️|3|66|217|We sat on the ___ of the lake and watched the boats.
further|weiter|➡️|3|66|217|I can’t walk any ___. My feet hurt.
hole|Loch|🕳️|3|67|217|The rabbit disappeared into a ___ in the ground.
up to|bis (zu)|📏|3|67|217|The water came ___ my knees.
waist|Taille|👖|3|67|217|She wore a belt around her ___.
the only ...|der/die/das einzige ...; die einzigen ...|☝️|3|67|218|
hurt|verletzt|🤕|3|67|218|Two people were ___ in the accident.
leg|Bein|🦵|3|67|218|He broke his ___ playing football.
wood|Holz|🪵|3|67|218|The table is made of ___.
body|Körper|🧍|3|67|218|Exercise is good for your ___.
over to ...|hinüber zu/nach ...|➡️|3|67|218|
thanks to ...|dank ...|🙏|3|67|218|
(to) be cold|frieren|🥶|3|67|218|Close the window. I don’t want to ___.
lip|Lippe|👄|3|67|218|Her ___s were blue with cold.
(to) hug sb.|jn. umarmen|🤗|3|67|218|I always ___ my grandma when I see her.
(to) rescue|retten|🚒|3|67|218|The firefighters came to ___ the cat from the tree.
background|Hintergrund|🖼️|4|72|218|In the ___ of the photo you can see a mountain.
foreground|Vordergrund|🔍|4|72|218|In the ___ you can see two children.
at the bottom (of)|unten, am unteren Ende (von)|⬇️|4|72|218|The answer is ___ the page.
countryside|Landschaft, ländliche Gegend|🏞️|4|72|218|I like to walk in the ___ with my dog.
(to) begin|beginnen, anfangen|▶️|4|72|218|The film will ___ at eight o’clock.
field|Feld, Acker, Weide|🌾|4|72|218|The cows are in the ___.
footprint|Fußabdruck|👣|4|72|218|We saw a ___ of a big animal in the mud.
foot|Fuß|🦶|4|72|218|Ouch! I stood on a stone with my bare ___.
grass|Gras; Rasen|🌱|4|72|218|Cows eat ___.
mist|(leichter) Nebel, Dunst(schleier)|🌫️|4|72|218|We couldn’t see the hills because of the ___.
pony|Pony|🐴|4|72|218|A ___ is a small horse.
valley|Tal|⛰️|4|72|218|The river runs through the ___ between the hills.
cow|Kuh|🐄|4|73|218|A ___ gives us milk.
sheep|Schaf|🐑|4|73|218|A ___ gives us wool.
goat|Ziege|🐐|4|73|218|The ___ has two little horns and eats almost everything.
etc.|usw. (und so weiter)|➕|4|73|218|We need pens, books, rulers, ___.
poem|Gedicht|📜|4|73|218|We learned a short ___ by heart in English class.
twice|zweimal|✌️|4|74|219|I’ve been to London ___. Next year I’ll go for the third time.
once|einmal|☝️|4|74|219|I’ve only been to Paris ___.
over there|da drüben, dort drüben|👉|4|74|219|Look! The bus stop is ___.
told|3. Form (Partizip Perfekt) von „tell“|🗣️|4|74|219|Have you ___ your parents about the trip?
just|gerade (eben), soeben|⏱️|4|74|219|Wait, I’ve ___ come home. Give me five minutes.
made|3. Form (Partizip Perfekt) von „make“|🔨|4|74|219|Look, I’ve ___ a cake for you!
(to) be hungry|hungrig sein, Hunger haben|🍽️|4|74|219|Take a sandwich, or you will ___ later.
not ... anything|nichts|🫙|4|74|219|
anybody? / anyone?|(irgend)jemand?|🙋|4|74|219|
hay|Heu|🌾|4|74|219|Cows and horses eat ___ in winter.
key|Schlüssel|🔑|4|74|219|I can’t open the door. Where’s the ___?
(to) own|besitzen|🏠|4|74|219|My uncle wants to ___ a farm one day.
moor|Hochmoor|🌫️|4|74|219|On the ___ there are no trees, only grass, rocks and ponies.
once/twice a week/year|einmal/zweimal pro Woche/Jahr|📅|4|74|219|
that way|dort entlang; in die Richtung|👉|4|75|219|The station is ___. Just go straight on.
mud|Schlamm, Matsch|🟤|4|75|219|After the rain the path was full of ___.
(to) leave sth.|etwas übrig lassen|🍰|4|75|219|Please ___ some cake for Dad.
bath|Bad|🛁|4|75|220|After the walk I had a hot ___.
Oh dear!|Oje!|😩|4|76|220|
lamb|Lamm|🐑|4|78|220|In spring the sheep has a little ___.
barn|Scheune|🏚️|4|78|220|The farmer keeps the hay in the ___.
bacon|Schinkenspeck|🥓|4|78|220|For breakfast I like ___ and eggs.
egg|Ei|🥚|4|78|220|I had an ___ for breakfast.
a glass (of)|ein Glas|🥛|4|78|220|Can I have ___ of water, please?
ever|jemals|❓|4|78|220|Have you ___ been to Scotland?
delicious|köstlich, lecker|😋|4|78|220|The pizza is ___. I love it!
Have you ever been to ...?|Bist du jemals in ... gewesen?|✈️|4|78|220|
Have you ... yet?|Hast du schon ...?|⏳|4|78|220|
I'd love to ...|Ich würde sehr gern ...|😍|4|78|220|
dirty|schmutzig|🐷|4|78|220|Your boots are ___. Please clean them.
a pair (of)|ein Paar|🧦|4|78|220|I need ___ of new shoes.
boot|Stiefel|🥾|4|78|221|I lost one ___ in the mud.
(to) lose|verlieren|😞|4|78|221|Don’t ___ your key again!
strong|stark, kräftig|💪|4|78|221|He is very ___. He can carry the heavy box.
anything?|(irgend)etwas?|❔|4|78|221|
sweet|süß|🍬|4|78|221|Sugar and chocolate taste ___.
heavy|schwer (von Gewicht)|🏋️|4|78|221|This bag is too ___ for me to carry.
one more photo|noch ein Foto; ein weiteres Foto|📷|4|78|221|We’ve got time for ___ on the beach.
quick|schnell|⚡|4|78|221|Be ___! The bus is coming.
(to) be missing|fehlen|🔍|4|78|221|One of my socks seems to ___.
(to) mark sth. up|etwas markieren, kennzeichnen|🖍️|4|80|221|___ the new words with a highlighter.
(to) decide|beschließen, sich entscheiden|🤔|4|81|221|We ___d to go to the beach.
waterfall|Wasserfall|💦|4|81|221|The water falls down the rocks in a big ___.
(to) take|(Zeit) brauchen; dauern|⏳|4|81|221|It will ___ two hours to get there.
stamp|Stempel|🔏|4|81|221|The teacher put a ___ on my homework.
everywhere|überall|🌐|4|82|221|I looked ___ but I couldn’t find my key.
no sign of ...|keine Spur von ...|🔍|4|82|221|
for ever|(für) immer; ewig|♾️|4|82|221|I want to stay here ___!
for miles|meilenweit|🛣️|4|82|221|You can see ___ from the top of the hill.
(to) hurt|schmerzen, wehtun; verletzen|🤕|4|82|221|My leg will ___ for a few days.
not ... any more|nicht mehr|🚫|4|82|221|
across|(quer) über|➡️|4|82|222|Walk ___ the street at the crossing.
impossible|unmöglich|🚫|4|82|222|It’s ___ to swim across the sea.
(to) pass sth./sb.|an etwas/jm. vorbeigehen/vorbeifahren|🚶|4|82|222|
path|Pfad, Weg|🛤️|4|82|222|We walked along a narrow ___ through the forest.
raincoat|Regenmantel|🧥|4|82|222|Take your ___. It’s raining.
coat|Mantel|🧥|4|82|222|It’s cold. Put on your warm ___.
until|bis|⏳|4|82|222|We waited ___ the rain stopped.
jigsaw|Puzzle|🧩|4|83|222|This ___ has 500 pieces.
verse|Vers, Strophe|📜|4|83|222|Let’s sing the second ___ of the song.
(to) train|trainieren|🏋️|4|84|222|Our team has to ___ hard for the match.
otter|Otter|🦦|4|84|222|An ___ swims in the river and eats fish.
deer|Reh, Hirsch|🦌|4|84|222|A ___ ran into the forest when it saw us.
adder|Kreuzotter|🐍|4|85|222|An ___ is a snake that lives on Dartmoor.
tulip|Tulpe|🌷|4|86|222|A ___ is a spring flower. It is often red or yellow.
adventure|Abenteuer|🗺️|4|86|222|Our trip to the island was a real ___.
(to) nod|nicken|🙂|4|86|222|If you agree, ___ your head.
(to) wander|herumlaufen; herumirren|🚶|4|86|222|Don’t ___ around the forest alone.
cocoa|Kakao|☕|4|86|222|On cold days I drink a hot cup of ___.
both|beide|✌️|4|86|222|___ my brothers like football.
fireplace|Kamin|🔥|4|86|222|We sat by the ___ and watched the fire.
a mug (of)|ein Becher|☕|4|86|222|I’d like ___ of hot chocolate, please.
ruin|Ruine|🏚️|4|86|222|The old castle is just a ___ now.
ground|(Erd-)Boden|🟫|4|86|222|The apple fell on the ___.
pretty|hübsch|🌸|4|86|222|What a ___ dress!
cottage|Häuschen, Cottage|🏡|4|86|222|They live in a small ___ in the countryside.
one night/day|eines Nachts/Tages|🌙|4|86|222|
(to) believe|glauben|🤔|4|86|222|That can’t be true! I don’t ___ it!
kind|freundlich, nett|😊|4|86|222|It was very ___ of you to help me.
(to) look closely|genau hinschauen|🔍|4|87|223|___ at the picture. Can you see the cat?
honour|Ehre|🎖️|4|87|223|It’s an ___ to meet you.
(to) die|sterben|🪦|4|87|223|Plants ___ without water.
a nearby town|eine nahegelegene Stadt|🏘️|4|87|223|We went shopping in ___.
instead|stattdessen|🔁|4|87|223|There was no milk, so I had tea ___.
not ... either|auch nicht|🙅|4|87|223|
fence|Zaun|🚧|4|87|223|There’s a high ___ around the garden.
around ...|um ... (herum)|🔄|4|87|223|
(to) grow|wachsen|🌱|4|87|223|Plants ___ fast in summer.
(to) plant|pflanzen|🪴|4|87|223|In spring we ___ flowers in the garden.
not even|(noch) nicht einmal|🚫|4|87|223|I did ___ have time to eat breakfast.
grave|Grab|🪦|4|87|223|They put flowers on her ___.
(to) appear|erscheinen, auftauchen|👻|4|87|223|The sun will ___ from behind the clouds soon.
(to) celebrate|feiern|🥳|5|90|223|We ___ my birthday with cake.
celebration|Feier|🎉|5|90|223|After the match we had a big ___.
parade|Parade, Umzug|🎺|5|90|223|A band played music in the ___ through the town.
mayor|Bürgermeister/in|🏛️|5|90|223|The ___ is the head of the town.
(to) light|anzünden|🕯️|5|90|223|Can you ___ the candles on the cake?
candle|Kerze|🕯️|5|90|223|There is one ___ on the birthday cake.
(to) blow sth. out|etwas auspusten, ausblasen|🎂|5|90|223|Make a wish and ___ the candles!
New Year's Eve|Silvester|🎆|5|90|224|On ___ we stay up until midnight.
(to) stay up late|lange aufbleiben|🌙|5|90|224|On New Year’s Eve I can ___.
fireworks|Feuerwerk|🎆|5|90|224|On New Year’s Eve we watch the ___.
firework|Feuerwerkskörper|🧨|5|90|224|The dog was scared of the loud ___.
(to) dress up|sich verkleiden; sich schick anziehen|🧙|5|90|224|At carnival we ___ as witches and pirates.
costume|Kostüm, Verkleidung|🎃|5|90|224|At the party she wore a pirate ___.
special|besondere(r, s)|⭐|5|90|224|Today is a ___ day. It’s my birthday!
bucket|Eimer|🪣|5|90|224|Fill the ___ with water and wash the car.
crowd|(Menschen-)Menge|👥|5|90|224|A big ___ was waiting for the band.
festival|Fest, Festival|🎪|5|90|224|There’s a music ___ in the park this weekend.
flag|Fahne, Flagge|🚩|5|90|224|The German ___ is black, red and gold.
(to) raise money (for sth.)|Geld sammeln (für etwas) (für wohltätige Zwecke)|💰|5|90|224|We want to ___ for a children’s hospital.
charity|Wohlfahrtsorganisation; Wohltätigkeit, wohltätige Zwecke|🎗️|5|90|224|We collected money for a ___ that helps children.
(to) take part in sth.|an etwas teilnehmen|🙋|5|90|224|Do you want to ___ the school play?
(to) plan|planen|🗓️|5|90|224|Let’s ___ the party together.
theme|Thema|🎨|5|90|224|The ___ of our party is “pirates”.
juggler|Jongleur/in|🤹|5|92|224|The ___ threw five balls into the air.
(to) juggle sth.|mit etwas jonglieren|🤹|5|92|224|Can you ___ three balls?
(to) drive|(mit dem Auto) fahren|🚗|5|92|224|My mum can ___ a bus.
(to) get out (of a car)|(aus einem Auto) aussteigen|🚪|5|92|224|Wait until the car stops before you ___.
(to) put sth. on|etwas anziehen (Kleidung); etwas aufsetzen (Hut, Helm)|👕|5|92|225|It’s cold. ___ your hat.
(to) take sth. off|etwas ausziehen (Kleidung); etwas absetzen (Hut, Helm)|🧢|5|92|225|___ your shoes before you come in.
cap|Mütze, Kappe|🧢|5|92|225|He always wears a baseball ___.
hat|Hut|👒|5|92|225|The magician pulled a rabbit out of his ___.
gloves|Handschuhe|🧤|5|92|225|I wear ___ on my hands in winter.
pullover|Pullover|🧶|5|92|225|It’s cold. Put on a warm ___.
shirt|Hemd|👔|5|92|225|Dad wears a white ___ and a tie to work.
skirt|Rock|👗|5|92|225|She’s wearing a blue ___ and a T-shirt.
trousers|Hose|👖|5|92|225|These ___ are too long for my legs.
choir|Chor|🎼|5|92|225|I sing in the school ___.
not till three|erst um drei, nicht vor drei|🕒|5|92|225|Is the party at two? – No, it’s ___.
probably|wahrscheinlich|🤔|5|92|225|It will ___ rain tomorrow.
artist|Künstler/in|🎨|5|92|225|A painter is an ___.
torch|Fackel|🔥|5|92|225|They carried a burning ___ through the streets.
(to) pass sth. (around)|etwas (herum)reichen|🤲|5|92|225|Please ___ the cake to everyone.
encore|Zugabe|👏|5|92|225|The fans shouted for an ___.
(to) promise|versprechen|🤞|5|92|225|I ___ to be home by six.
(to) fly|fliegen|🕊️|5|94|225|Birds can ___.
(to) take notes|(sich) Notizen machen (beim Lesen oder Zuhören)|📝|5|95|225|Listen to the story and ___.
symbol|Symbol|🔣|5|95|225|The ___ for “danger” is a red triangle.
abbreviation|Abkürzung|🔠|5|95|225|“UK” is an ___ of “United Kingdom”.
e.g.|z.B. (zum Beispiel)|📌|5|95|225|I like fruit, ___ apples and bananas.
demonstration|Demonstration, Vorführung|📣|5|96|225|There was a big ___ in the town square.
speech|(offizielle) Rede|📢|5|96|225|The head teacher gave a long ___ at the school party.
competition|Wettbewerb|🏅|5|96|226|Our class won the singing ___.
workshop|Workshop, Lehrgang|🛠️|5|96|226|I’m going to a painting ___ at the weekend.
(to) paint|(an)streichen; (an)malen|🖌️|5|96|226|I want to ___ the wall blue.
Spanish|spanisch|🇪🇸|5|96|226|Paella is a ___ dish.
main|Haupt-|⭐|5|96|226|The ___ entrance is at the front of the building.
we mustn't do it|wir dürfen es nicht tun|🚫|5|96|226|
tasty|lecker|😋|5|96|226|This soup is really ___.
Indian|Inder/in; indisch|🇮🇳|5|96|226|Let’s go to an ___ restaurant and eat curry.
traditional|traditionell|🏺|5|96|226|Christmas pudding is a ___ British food.
(to) repeat|wiederholen|🔁|5|96|226|Can you ___ the question, please?
tongue-twister|Zungenbrecher|👅|5|96|226|“She sells seashells” is a famous ___.
we needn't do it|wir müssen es nicht tun, wir brauchen es nicht zu tun|🙆|5|96|226|
puppet|Marionette, Handpuppe|🪆|5|96|226|The children made a ___ out of an old sock.
May I have a word with you?|Kann ich Sie kurz sprechen?|🗣️|5|96|226|
may|dürfen|🆗|5|96|226|___ I open the window?
queen|Königin|👑|5|96|226|The ___ wears a crown.
knight|Ritter|🛡️|5|96|226|The ___ rode a white horse.
(to) become|werden|🦋|5|96|226|I want to ___ a doctor one day.
famous (for)|berühmt (für, wegen)|🌟|5|96|226|London is ___ for its red buses.
(to) defend sb./sth. (against sb./sth.)|jn./etwas verteidigen (gegen jn./etwas)|🛡️|5|96|227|
enemy|Feind/in|⚔️|5|96|227|The soldiers fought against the ___.
(to) invade (a country)|(in ein Land) einmarschieren|🏰|5|96|227|Do you think aliens will ever ___ the earth?
(to) attack|angreifen|🗡️|5|96|227|The dog will ___ if you go near it.
(to) destroy|zerstören|💥|5|96|227|The storm will ___ the old house.
recipe|(Koch-)Rezept|📖|5|96|227|Can I have the ___ for your cake?
consonant|Konsonant, Mitlaut|🔤|5|98|227|“B” and “t” are ___s.
vowel|Vokal, Selbstlaut|🅰️|5|98|227|“A”, “e”, “i”, “o” and “u” are ___s.
routine|Routine|🔁|5|99|227|Brushing my teeth is part of my morning ___.
(to) pick sth. up|etwas aufheben (vom Boden), etwas hochheben|🫳|5|101|227|Please ___ that paper from the floor.
rubbish|Müll, Abfall|🗑️|5|101|227|Don’t throw your ___ on the street.
(to) be made of sth.|aus etwas (gemacht) sein|🧱|5|101|227|Toys can ___ wood or plastic.
(to) pick sb. up|jn. abholen|🚗|5|101|227|I can ___ Lisa at school after the lesson.
hospital|Krankenhaus|🏥|5|102|227|She broke her leg and went to ___.
What's wrong with you/Sam?|Was fehlt dir/Sam? / Was ist los mit dir/Sam?|🤒|5|102|227|
ill|krank|🤧|5|102|227|I’m ___. I have a temperature.
at least|zumindest, wenigstens|👌|5|102|227|You should ___ say sorry.
doctor|Arzt/Ärztin|🧑‍⚕️|5|102|227|When you are ill, you go to the ___.
each|jeder, jede, jedes (einzelne)|☝️|5|102|228|___ student gets a book.
(to) frown|die Stirn runzeln|😠|5|102|228|Dad began to ___ when he saw my room.
(to) tap|(an)tippen, (vorsichtig) klopfen|👆|5|102|228|___ the screen to start the game.
(to) end|enden; beenden|🔚|5|102|228|The film will ___ at ten o’clock.
apple|Apfel|🍎|5|103|228|An ___ a day keeps the doctor away.
fresh|frisch|🥬|5|103|228|These rolls are ___ from the bakery.
strawberry|Erdbeere|🍓|5|103|228|A ___ is a small red fruit.
(to) kill|töten|☠️|5|103|228|Cats ___ mice.
I'll have a tea/pizza/...|Ich nehme einen Tee/eine Pizza/... (beim Essen, im Restaurant)|🍕|5|103|228|
lift|Mitfahrgelegenheit|🚙|5|103|228|It’s raining. Do you want a ___ home?
(to) offer|anbieten|🤲|5|103|228|Can I ___ you a drink?
(to) groan|stöhnen|😩|5|103|228|The players always ___ when they lose.
terrible|schrecklich, furchtbar|😱|5|103|228|The weather was ___: rain, wind and cold all week.
event|Ereignis|📅|5|103|228|The concert was the biggest ___ of the year.
(to) be sore|wund sein; wehtun|🤕|5|103|228|After the long walk my feet will ___.
truth|Wahrheit|✔️|5|103|228|Please tell me the ___.
even if|selbst wenn|🤷|5|103|228|I’ll go swimming ___ it rains.
better than ever|besser als je zuvor|📈|5|103|228|After the holiday I felt ___.
director|Leiter/in; Dirigent/in; Regisseur/in|🎬|5|103|228|The ___ of the school show was Mrs Smith.
million|Million|💰|5|103|228|About a ___ people live in Cologne.
whole|ganze(r, s), gesamte(r, s)|⭕|5|103|229|I ate the ___ pizza!
mirror|Spiegel|🪞|5|103|229|I look in the ___ and brush my hair.
reason|Grund, Begründung|❔|5|103|229|What’s the ___ for your answer?
air|Luft|💨|5|103|229|Let’s open the window. We need fresh ___.
(to) turn to sb.|sich jm. zuwenden; sich an jn. wenden|↩️|5|103|229|When I’m sad I ___ my best friend.
(to) go red|rot werden, erröten|😳|5|103|229|He started to ___ when she smiled at him.
back|Rücken|🧍|5|105|229|I lie on my ___ and look at the stars.
beard|Bart|🧔|5|105|229|My grandpa has a long white ___.
chest|Brust, Brustkorb|🫁|5|105|229|He put his hand on his ___.
finger|Finger|☝️|5|105|229|I’ve cut my ___ with a knife.
heart|Herz|❤️|5|105|229|Your ___ beats faster when you run.
knee|Knie|🦵|5|105|229|I fell off my bike and hurt my ___.
neck|Hals|🦒|5|105|229|A giraffe has a very long ___.
throat|Hals, Kehle|🗣️|5|105|229|I have a sore ___.
toe|Zeh|🦶|5|105|229|I kicked the door and hurt my big ___.
tongue|Zunge|👅|5|105|229|The doctor said, “Open your mouth and show me your ___.”
stomach|Magen|🤢|5|105|229|I ate too much cake and now my ___ hurts.
(to) have a toothache|Zahnschmerzen haben|🦷|5|105|229|My tooth hurts. I ___.
(to) have a headache|Kopfschmerzen haben|🤕|5|105|229|My head hurts. I ___.
(to) have a sore throat|Halsschmerzen haben|😣|5|105|229|
tooth|Zahn|🦷|5|105|229|My little sister lost her first ___.
(to) have a temperature|Fieber haben|🌡️|5|105|229|I feel hot. I think I ___.
(to) have a cough|Husten haben|😷|5|105|229|I ___, so I can’t sing in the choir today.
(to) have a cold|eine Erkältung haben, erkältet sein|🤧|5|105|230|I ___, so I’m staying in bed.
plaster|(Heft-)Pflaster|🩹|5|105|230|Put a ___ on the cut on your knee.
thermometer|Thermometer|🌡️|5|105|230|Use the ___ to see if you have a temperature.
sweet|Süßigkeit|🍭|5|105|230|Don’t eat too many ___s. They’re bad for your teeth.
(to) see a doctor|einen Arzt/eine Ärztin aufsuchen; zum Arzt gehen|🩺|5|105|230|You’re ill. You should ___.
dentist|Zahnarzt/-ärztin|🪥|5|105|230|I go to the ___ to check my teeth.
report|Bericht, Reportage|📰|5|106|230|We read a ___ about the festival in the newspaper.
takeaway|Imbiss mit Essen zum Mitnehmen; Essen zum Mitnehmen|🥡|5|106|230|Let’s get a ___ tonight. I don’t want to cook.
(to) write sth. down|etwas aufschreiben|✍️|5|106|230|___ the new words in your vocabulary book.
(to) hand sth. in|etwas abgeben; etwas einreichen|📤|5|106|230|Please ___ your homework on Monday.
guide|Fremdenführer/in; Reiseleiter/in|🧑‍🏫|5|106|230|The ___ showed us the old part of the city.
bridge|Brücke|🌉|5|106|230|We walked over the ___ to the other side of the river.
(to) melt|schmelzen|🫠|5|106|230|Ice cream will ___ in the sun.
(to) translate|übersetzen|🌐|5|106|230|Can you ___ this text into German?
(to) present sth. (to sb.)|(jm.) etwas präsentieren, vorstellen|📊|5|107|230|We have to ___ our project to the class.
presentation|Präsentation, Vorstellung|📽️|5|107|230|Our group gave a ___ about the moon.
(to) introduce sth./sb. (to sb.)|etwas/jn. (jm.) vorstellen|🤝|5|107|230|
storm|Sturm, Unwetter, Gewitter|⛈️|5|108|230|The ___ was so strong that trees fell down.
thunder|Donner|🌩️|5|108|230|After the lightning came a loud ___.
journey|Reise, Fahrt|🧳|5|108|230|The train ___ to London took three hours.
bowl|Schüssel|🥣|5|108|230|I eat a ___ of cornflakes for breakfast.
painted|bemalt, angemalt|🎨|5|108|230|We sold ___ eggs at the Easter market.
(to) ask for sth.|um etwas bitten|🙏|5|108|230|If you don’t understand, ___ help.
audience|Publikum, Zuschauer/innen, Zuhörer/innen|👥|5|108|230|The ___ clapped at the end of the show.
deep|tief|🌊|5|108|230|The lake is very ___ here. Be careful.
breath|Atem, Atemzug|😮‍💨|5|108|230|Take a deep ___ before you jump.
(to) pay (for sth.)|(etwas) bezahlen|💳|5|108|231|You have to ___ for your ticket at the door.
chorus|Refrain|🎶|5|108|231|Everybody sang the ___ of the song together.
lightning|Blitz(e)|⚡|5|108|231|A flash of ___ lit up the sky.
second|Sekunde|⏱️|5|108|231|Wait a ___! I’m almost ready.
heavy rain|starker Regen, heftiger Regen|🌧️|5|108|231|After the ___ the streets were full of water.
(to) bow|sich verbeugen, sich verneigen|🙇|5|108|231|At the end of the show the actors ___ to the audience.
(to) interrupt|unterbrechen|✋|5|109|231|Please don’t ___ me when I’m talking.
(to) pour|gießen|🫗|5|109|231|Can you ___ some milk into my glass?
circle|Kreis|⭕|5|109|231|Sit in a ___ so that everyone can see each other.
ring|Ring|💍|5|109|231|She wears a gold ___ on her finger.
shoulder|Schulter|💪|5|109|231|Put your bag on your ___.
(to) light sth. up|etwas erhellen (aufleuchten lassen)|💡|5|109|231|The fireworks will ___ the sky.
(to) whistle|pfeifen|😗|5|109|231|The referee will ___ at the end of the match.
entry|Eintrag, Eintragung (im Tagebuch, Wörterbuch)|📒|5|109|231|I wrote a long ___ in my diary.
conversation|Gespräch, Unterhaltung|🗨️|5|109|231|We had an interesting ___ about our holidays.`;
const WORDS = RAW.split("\n").map(l => { const [en,de,em,b,p,vp,ex] = l.split("|"); return {en,de,em,b:+b,p:+p,vp:+vp,ex:ex||"",x:""}; });
const LV = {
  easy:   {name:"Easy",   ico:"🟢", time:1.5, mult:.7,  typo:true,  hint:true,  pen:20, opts:4, hare:.7, types:["tf","mcEnDe","tf","mcDeEn","cloze","tf","mcEnDe","tf","mcDeEn","cloze"], desc:"Mostly true/false and multiple choice · extra time · small typos allowed · slow rival · scores ×0.7"},
  normal: {name:"Normal", ico:"🟡", time:1,   mult:1,   typo:false, hint:true,  pen:40, opts:4, hare:.8, types:["mcEnDe","tf","cloze","mcDeEn","tf","mcEnDe","cloze","type","mcDeEn","scramble"], desc:"A mix of all question types · standard time · quick rival · scores ×1"},
  hard:   {name:"Hard",   ico:"🔴", time:.75, mult:1.3, typo:false, hint:false, pen:60, opts:4, hare:.9, types:["clozeType","type","clozeType","scramble","clozeType","cloze","type","scramble","clozeType","mcDeEn"], desc:"Mostly gap sentences and typing · less time · strict spelling · no first-letter hint · very fast rival · scores ×1.3"}
};
// Reward system: medals by points
// Medal thresholds per level for a full race of 25 questions (shorter races scale down).
// Roughly: Bronze ≈ 75 % right, Silver ≈ 85 %, Gold ≈ 92 %, Platinum ≈ 96 % and quick, Diamond ≈ all right and quick.
const TIER_AT = {easy:[2200,2800,3300,3600,3850], normal:[3300,4200,5000,5450,5800], hard:[5100,6500,7600,8300,8900]};
const TIER_N = ["Bronze","Silver","Gold","Platinum","Diamond","Grandmaster"];
const GM_AT = 9500; // Grandmaster: Hard only, no mistakes at all and lightning fast
let TIERS = [];
function setTiers(n){ const f=Math.min(1,(n||25)/25), lv=TIER_AT[(()=>{ try{ return TIER_AT[lvl] ? lvl : "easy"; }catch(e){ return "easy"; } })()]; let vf=1; try{ if(topic==="verbs") vf={easy:1.03,normal:1.08,hard:1}[lvl]||1; }catch(e){} TIERS = lv.map((a,k)=>({n:TIER_N[k], at:Math.round(a*f*vf/50)*50})); let hard=false; try{ hard = lvl==="hard"; }catch(e){} if(hard) TIERS.push({n:"Grandmaster", at:Math.round(GM_AT*f/50)*50, gm:true}); }
setTiers(25);
const TYPES = ["mcEnDe","tf","cloze","mcDeEn","tf","mcEnDe","cloze","type","mcDeEn","scramble"];
const SECS = {lsDe:13, lsEn:13, lsType:19, lsGap:23, vTf:8, vMc:11, vGap:15, vType:15, vGapType:18, vRow:13, mcEnDe:11, mcDeEn:11, cloze:15, tf:8, type:18, scramble:18, clozeType:20, opp:15, wf:18};
const BASE = {lsDe:100, lsEn:110, lsType:160, lsGap:180, vTf:70, vMc:100, vGap:130, vType:150, vGapType:170, vRow:130, mcEnDe:100, mcDeEn:110, cloze:130, tf:70, type:160, scramble:150, clozeType:170, opp:150, wf:160};
const $ = id => document.getElementById(id);

/* ==== js/01-themes.js ==== */
// ----- race themes -----
const THEMES = {
  run:{title:"Running", who:"runner", zz:"Zzz", nap:"{R} are getting tired and slow down.", obst:"Hurdles", cd:["On your marks…","Get set…","GO!"],
       rule:"<li><i>{E}</i><span>Right answers make your {N} <b>sprint</b>, wrong ones make it <b>trip</b>. Beat <b>{R}</b> to the finish!</span></li>"},
  car:{title:"Car race", who:"driver", zz:"Pit stop", nap:"{R} are low on fuel and slow down.", obst:"Cones", cd:["Start your engines…","Ready…","GO!"],
       rule:"<li><i>🏎️</i><span>Right answers give your car a <b>turbo boost</b>, wrong ones make it <b>skid</b>. Beat <b>{R}</b> to the finish!</span></li>"},
  horse:{title:"Horse race", who:"jockey", zz:"Snack break", nap:"The horses of {R} have stopped for a snack.", obst:"Fences", cd:["In the starting gates…","Ready…","And they’re off!"],
       rule:"<li><i>🐎</i><span>Right answers make your horse <b>gallop</b>, wrong ones make it <b>rear up</b>. Beat <b>{R}</b> to the finish!</span></li>"}
};
const TH = () => THEMES[theme];
let theme = store("vs6_theme") || "run"; if(!THEMES[theme]) theme="run";
let unit=2, page=(()=>{ const v=+store("vs6_page"); return v>=201 && v<=231 ? v : 0; })(), lvl="easy", L=LV.easy, maxLives=5, lostIdx=-1;
let maxSt=0, qs=[], i=0, score=0, streak=0, lives=5, wrong=[], t0=0, secs=8, raf=0, locked=false, cur=null, revAt=99, broke=false, missed=[], still=[], retried=false, retryAt=-1, retryShown=false;

const disp = s => s.replace(/^\(to\)\s*/,"");
function store(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } }
function shuffle(a){ a=a.slice(); for(let j=a.length-1;j>0;j--){ const k=Math.floor(Math.random()*(j+1)); [a[j],a[k]]=[a[k],a[j]]; } return a; }
const COARSE = (()=>{ try{ return matchMedia("(pointer: coarse)").matches; }catch(e){ return false; } })();
function setKb(on){ const own=on&&window.VK&&VK.use(); document.body.classList.toggle("kb", !!on&&!own); if(!on&&window.VK){ VK.hide(); VK.hide(); } }
let runId=0, paused=false, pauseT=0, sheetAt=0;
function sheetClose(){ $("sheet").className="sheet"; }
function sheetOpen(ok,title,text,cont,auto){
  const sh=$("sheet"); sh.className="sheet on "+(ok?"ok":"bad"); sheetAt=performance.now();
  $("shic").textContent = ok ? "✓" : "✕"; $("sht").textContent=title; $("msg").textContent=text;
  let done=false; const go=()=>{ if(done) return; done=true; clearTimeout(t); sh.onclick=null; sheetClose(); cont(); }, t=setTimeout(go,auto);
  sh.onclick=go;
}
function show(id){ if(id==="start") updTricky(); if(id==="pick"){ try{ renderDays(); renderQuests(); }catch(e){} } if(id!=="play"){ const mu=document.getElementById("munlock"); if(mu) mu.classList.remove("on"); } if(id!=="play"){ setKb(false); sheetClose(); }  ["pick","start","play","end","tset","test","shop"].forEach(s => $(s).classList.toggle("hidden", s!==id)); document.body.classList.toggle("racing", id==="play"); const t=document.getElementById("trk"); if(t) t.classList.toggle("hidden", id!=="play"); window.scrollTo(0,0); }
function norm(s){ return s.toLowerCase().replace(/^\(to\)\s*/,"").replace(/^to\s+/,"").replace(/\b(sth|sb)\./g,"").replace(/\([^)]*\)/g,"").replace(/[^a-zäöüß]/g,""); }
function norm2(s){ return s.toLowerCase().replace(/^\(to\)\s*/,"").replace(/\b(sth|sb)\./g,"").replace(/[^a-zäöüß]/g,""); }
const typable = w => { const d=disp(w.en).replace(/\([^)]*\)/g,"").replace(/\b(sth|sb)\./g,"").trim(); return !/[\/?!…]|\.\.\./.test(w.en) && d.split(/\s+/).length<=3 && d.length<=18; };
function lev(a,b){ const d=[...Array(b.length+1).keys()]; for(let x=1;x<=a.length;x++){ let p=d[0]; d[0]=x; for(let y=1;y<=b.length;y++){ const t=d[y]; d[y]=Math.min(d[y]+1,d[y-1]+1,p+(a[x-1]===b[y-1]?0:1)); p=t; } } return d[b.length]; }
const okT = (w,t) => t==="lsType" ? typable(w) : t==="lsGap" ? (!!w.ex && typable(w)) : (t==="lsDe"||t==="lsEn") ? !!sayText(w) && !w.x : t==="cloze" ? !!w.ex : t==="clozeType" ? (!!w.ex && typable(w)) : t==="type" ? typable(w) : t==="scramble" ? (typable(w) && !/[ \-.()]/.test(disp(w.en))) : t==="opp" ? /^opp:/.test(w.x) : t==="wf" ? /^wf:/.test(w.x) : true;
const gmOpen = () => { try{ return lvl==="hard" && !tricky && wrong.length===0; }catch(e){ return false; } };
const tierOf = s => { let t=-1; TIERS.forEach((x,k)=>{ if(s>=x.at && (!x.gm || gmOpen())) t=k; }); return t; };
const medalHTML = (t,cls="") => `<div class="m2 ${cls} ${t<0?"tn":"t"+t}">${medalSVG(t)}</div>`;
// One medal = ribbon + rim + face + emblem (star, stars, crown, bolt, gem; a lock when there is none yet)
let MID=0;
const MCOL=[{rim:["#f8c296","#b4622a"],face:["#f3ab73","#c66c2d"],em:"#8e4718",rib:["#3dbb5e","#2a9149"]},
  {rim:["#ffffff","#93a0b2"],face:["#f1f4f8","#b3becc"],em:"#738197",rib:["#2f6df6","#1f4fc0"]},
  {rim:["#fff3b0","#d39b00"],face:["#ffe46b","#f1b300"],em:"#b97e00",rib:["#ff4b4b","#cf2e2e"]},
  {rim:["#effcff","#4fa9cf"],face:["#cff3ff","#7dcae6"],em:"#2b84aa",rib:["#1b2140","#0d1230"]},
  {rim:["#fcecff","#9446dc"],face:["#f3d6ff","#c286f5"],em:"#7429bf",rib:["#ff86c8","#de4c9c"]},
  {rim:["#ffe27a","#b8860b"],face:["#4b2f8f","#160b33"],em:"#ffd23f",rib:["url(#RB)","url(#RB)"]}];
const MNONE={rim:["#eef0f4","#b9c0cc"],face:["#f1f3f6","#cfd5de"],em:"#a3acba",rib:["#d5dae2","#bcc3ce"]};
function starPath(cx,cy,R,r){ let d=""; for(let k=0;k<10;k++){ const a=Math.PI/5*k-Math.PI/2, q=k%2?r:R; d+=(k?"L":"M")+(cx+q*Math.cos(a)).toFixed(1)+" "+(cy+q*Math.sin(a)).toFixed(1); } return d+"Z"; }
function medalSVG(t){
  const c=t<0?MNONE:MCOL[t], id="md"+(++MID), E=c.em;
  const em = t<0 ? `<path d="M43.5 85v-5a6.5 6.5 0 0 1 13 0v5" fill="none" stroke="${E}" stroke-width="4"/><rect x="39.5" y="84" width="21" height="16" rx="4" fill="${E}"/><circle cx="50" cy="91" r="2.4" fill="${c.face[0]}"/>`
    : t===0 ? `<path d="${starPath(50,87,15,6.5)}" fill="${E}"/>`
    : t===1 ? `<path d="${starPath(50,84,12,5.2)}" fill="${E}"/><path d="${starPath(35.5,95,6,2.6)}" fill="${E}"/><path d="${starPath(64.5,95,6,2.6)}" fill="${E}"/>`
    : t===2 ? `<path d="M34.5 97 36 75.5l8.5 8.5L50 71l5.5 13 8.5-8.5 1.5 21.5z" fill="${E}" stroke="${E}" stroke-width="2" stroke-linejoin="round"/><rect x="34" y="97.5" width="32" height="5" rx="2.5" fill="${E}"/><circle cx="36" cy="74" r="2.6" fill="${E}"/><circle cx="50" cy="69.5" r="2.6" fill="${E}"/><circle cx="64" cy="74" r="2.6" fill="${E}"/>`
    : t===3 ? `<path d="M55 68 39.5 90H50l-4.5 16L61 82.5H50.5z" fill="${E}" stroke="${E}" stroke-width="2" stroke-linejoin="round"/>`
    : t===5 ? `<path d="${starPath(50,92,12,5)}" fill="${E}"/><path d="M33 76 35 62l7 6 8-11 8 11 7-6 2 14z" fill="${E}" stroke="${E}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="50" cy="56" r="2.4" fill="#ff4b8b"/><circle cx="35" cy="61" r="2" fill="#5bd1ff"/><circle cx="65" cy="61" r="2" fill="#5bd1ff"/><circle cx="38" cy="99" r="1.4" fill="#fff"/><circle cx="64" cy="100" r="1.1" fill="#fff"/><circle cx="31" cy="88" r="1" fill="#fff"/><circle cx="69" cy="85" r="1.3" fill="#fff"/>`
    : `<path d="M36 79.5 43 70h14l7 9.5L50 104z" fill="${E}"/><path d="M36 79.5h28M43 70l7 9.5 7-9.5M50 79.5V104" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 100 132" aria-hidden="true"><defs>
  <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.rim[0]}"/><stop offset="1" stop-color="${c.rim[1]}"/></linearGradient>
  <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.face[0]}"/><stop offset="1" stop-color="${c.face[1]}"/></linearGradient>
  <clipPath id="${id}c"><circle cx="50" cy="86" r="40"/></clipPath>
  <linearGradient id="${id}rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff4b4b"/><stop offset=".2" stop-color="#ff9f1c"/><stop offset=".4" stop-color="#ffd23f"/><stop offset=".6" stop-color="#3dbb5e"/><stop offset=".8" stop-color="#2f9bf6"/><stop offset="1" stop-color="#9b5cf6"/></linearGradient></defs>
  <path d="M19 0h23l16 52-15 7z" fill="${c.rib[1].replace("url(#RB)","url(#"+id+"rb)")}"/><path d="M81 0H58L42 52l15 7z" fill="${c.rib[0].replace("url(#RB)","url(#"+id+"rb)")}"/>
  <path d="M27 0h6.5l14.5 46-4.5 2z" fill="#fff" opacity=".35"/><path d="M73 0h-6.5L52 46l4.5 2z" fill="#fff" opacity=".35"/>
  <circle cx="50" cy="89.5" r="40" fill="#000" opacity=".13"/>
  <circle cx="50" cy="86" r="40" fill="url(#${id}r)"/>
  <circle cx="50" cy="86" r="35.5" fill="none" stroke="${E}" stroke-opacity=".28" stroke-width="3.2" stroke-dasharray="1.6 3.1"/>
  <circle cx="50" cy="86" r="30" fill="url(#${id}f)"/>
  <circle cx="50" cy="86" r="30" fill="none" stroke="${E}" stroke-opacity=".25" stroke-width="1.4"/>
  <g transform="translate(0 1.6)" opacity=".25">${em.replace(new RegExp(E,"g"),"#000")}</g>${em}
  <path d="M25.5 80a25 25 0 0 1 36-19" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/>
  <g clip-path="url(#${id}c)"><path class="mshine" d="M-34 40h13L-45 140h-13z" fill="#fff" opacity=".6"/><path class="mshine" d="M-16 40h5L-35 140h-5z" fill="#fff" opacity=".4"/></g>
  </svg>`;
}
const medalBig = (t,anim) => `<div class="m2 big ${anim||""} ${t<0?"tn":"t"+t}"><span class="rays"></span><span class="ring"></span><span class="spk">✦</span><span class="spk">✦</span><span class="spk">✦</span><span class="spk">✦</span><span class="spk">✦</span>${medalSVG(t)}</div>`;
let muT=0;
function medalPop(t){ const el=$("munlock"); el.innerHTML=medalBig(t,"reveal")+`<b>${TIERS[t].n} medal!</b>`; el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); clearTimeout(muT); muT=setTimeout(()=>el.classList.remove("on"),2400); try{ sfx.medal(); }catch(e){} }

/* ==== js/02-background-tricky.js ==== */
// ----- background, trophies, start screen -----
// ----- tricky words: misses are remembered on this device -----
let tricky=false;
const tkey = w => w.en+"|"+w.b+"|"+w.de;
function trickyMap(){ try{ return JSON.parse(store("vs6_tricky")||"{}")||{}; }catch(e){ return {}; } }
function trickyMark(w,ok){ if(w.verb) return; const m=trickyMap(), k=tkey(w); if(ok){ if(!m[k]) return; m[k]--; if(m[k]<=0) delete m[k]; } else m[k]=Math.min(9,(m[k]||0)+1); store("vs6_tricky",JSON.stringify(m)); }
function trickyWords(){ const m=trickyMap(); return WORDS.filter(w=>m[tkey(w)]).sort((a,b)=>m[tkey(b)]-m[tkey(a)]); }
function updTricky(){ const b=document.getElementById("tricky"); if(!b) return; let n=0; try{ n=trickyWords().length; }catch(e){} b.style.display = n ? "" : "none"; b.textContent = "Practise tricky words ("+n+")"; }
const bestKey = () => topic==="verbs" ? "vs6_vbests_"+vform : topic==="listen" ? "vs6_lbests" : "vs6_bests";
function bests(){ try{ return JSON.parse(store(bestKey())||"{}"); }catch(e){ return {}; } }
function renderShelf(){
  const b=bests(); $("shelf").innerHTML = Object.keys(LV).map(k => { const r=b[k]; return `<div>${medalHTML(r?r.t:-1,"sm")}${LV[k].ico} ${LV[k].name}<br>${r?r.s+" pts":"–"}</div>`; }).join("");
}
// Which words? The page decides the unit; current words = that unit up to the page, review = all earlier units.
function selection(){
  if(!(page>=201 && page<=231)) return null;
  const avail = WORDS.filter(w => w.vp <= page);
  if(!avail.length) return null;
  const u = Math.max(...avail.map(w=>w.b));
  return {u, cur: avail.filter(w=>w.b===u), rev: WORDS.filter(w=>w.b<u)};
}
// Which verbs? Only forms the class has met up to the page.
function verbSel(){
  if(!(page>=201 && page<=231)) return null;
  const list = vform==="past" ? VERBS.filter(v=>v.vp<=page) : VERBS.filter(v=>v.pp && v.vpp && v.vpp<=page);
  return list.length>=4 ? list : [];
}
function updVerbRules(){
  let S=null; try{ S=verbSel(); }catch(e){}
  const info=$("pageinfo"), F=VFORMS[vform]; $("go").disabled = !(S && S.length);
  $("vfdesc").textContent = F.desc;
  const rule3='<li><i>🏅</i><span>Answer fast and get many right <b>in a row</b> for <b>bonus points</b> and <b>medals</b>.</span></li>';
  if(!S || !S.length){
    info.className="pageinfo err"; info.textContent = !page ? "" : !S ? "Please enter a page between 201 and 231." : vform==="past" ? "Irregular verbs start on p. 204." : "The 3rd form starts on p. 219. Choose “Simple past”.";
    $("rules").innerHTML='<ul class="how"><li><i>📖</i><span>Enter the <b>page</b> you are on. You only get verbs you have already learnt.</span></li>'+fillT(TH().rule)+rule3+'</ul>';
  } else {
    const n=Math.min(25,S.length);
    info.className="pageinfo"; info.innerHTML="<span></span><small></small>";
    info.firstChild.textContent="Irregular verbs: "+F.name; info.lastChild.textContent=S.length+" verbs up to p. "+page;
    $("rules").innerHTML='<ul class="how"><li><i>🎯</i><span><b>'+n+' verbs:</b> '+(vform==="past"?"the <b>simple past</b> (go → went)":vform==="pp"?"the <b>3rd form</b> for the present perfect (go → gone)":"<b>simple past and 3rd form</b> (go – went – gone)")+', up to p. '+page+'.</span></li>'+fillT(TH().rule)+rule3+'</ul>';
  }
  $("lvdesc").textContent = L.desc; $("sub").textContent = $("sub0").textContent = "Year 6 · Irregular verbs"+(page>=201&&page<=231?" · up to p. "+page:"");
}
function updRules(){
  try{ if(topic==="verbs") return updVerbRules(); }catch(e){}
  let S=null; try{ S=selection(); }catch(e){}
  const info=$("pageinfo"); $("go").disabled = !S;
  if(!S){
    info.className="pageinfo err"; info.textContent = page ? "Please enter a page between 201 and 231." : "";
    $("rules").innerHTML='<ul class="how"><li><i>📖</i><span>Enter the <b>page</b> you are on. You get the words of your unit up to that page and <b>review words</b> from earlier units.</span></li>'+fillT(TH().rule)+'<li><i>🏅</i><span>Answer fast and get many right <b>in a row</b> for <b>bonus points</b> and <b>medals</b>.</span></li></ul>';
    $("lvdesc").textContent = L.desc; $("sub").textContent = $("sub0").textContent = "Year 6"; return;
  }
  unit=S.u; const nCur=Math.min(S.rev.length?15:20, S.cur.length), nRev=S.rev.length ? 20-nCur : 0;
  if(topic==="listen" && !canSpeak()){ $("go").disabled=true; }
  info.className="pageinfo"; info.innerHTML="<span></span><small></small>";
  info.firstChild.textContent="Unit "+unit+": "+UNITS[unit]; info.lastChild.textContent=S.cur.length+" words up to p. "+page+" · ⭐ "+learnt(S.cur)+" learnt";
  $("rules").innerHTML = '<ul class="how">'+(topic==="listen"?'<li><i>🎧</i><span>Listen to the word, then choose or write it. Tap <b>🔊</b> to hear it again and <b>🐢</b> to hear it slowly. Turn up the volume or use headphones!</span></li>':'')+'<li><i>🎯</i><span><b>'+(nCur+nRev)+' words:</b> '+nCur+' from Unit '+unit+' (up to p. '+page+')'+(nRev ? ' and '+nRev+' <b>review words</b> from '+(unit===2 ? "Unit 1" : "Units 1–"+(unit-1)) : '')+'.</span></li>'
   + fillT(TH().rule) + "<li><i>🏅</i><span>Answer fast and get many right <b>in a row</b> for <b>bonus points</b> and <b>medals</b>.</span></li></ul>";
  $("lvdesc").textContent = L.desc; $("sub").textContent = $("sub0").textContent = "Year 6 · Unit "+unit+": "+UNITS[unit]+" · up to p. "+page;
}
Object.keys(LV).forEach(k => { const b=document.createElement("button"); b.innerHTML=`<span>${LV[k].ico}</span><b>${LV[k].name}</b>`; b.setAttribute("aria-pressed", k===lvl); b.onclick=()=>{ $("levels").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b)); lvl=k; L=LV[k]; updRules(); }; $("levels").appendChild(b); });
Object.keys(VFORMS).forEach(k => { const b=document.createElement("button"); b.innerHTML=`<span>${VFORMS[k].ico}</span><b>${VFORMS[k].name}</b>`; b.setAttribute("aria-pressed", k===vform); b.onclick=()=>{ $("vforms").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b)); vform=k; store("vs6_vform",k); updRules(); renderShelf(); }; $("vforms").appendChild(b); });

/* ==== js/03-vocab-test.js ==== */
// ===== vocab test: 10 words German → English, 5 minutes, graded like a real test =====
const GRADES=["1+","1","1-","2+","2","2-","3+","3","3-","4+","4","4-","5+","5","5-"];
const gradeOf = p => { const k=Math.round((10-p)*2); return k<GRADES.length ? GRADES[k] : "6"; };
function osa(a,b){ const m=a.length,n=b.length, d=[]; for(let i=0;i<=m;i++){ d[i]=[i]; } for(let j=0;j<=n;j++) d[0][j]=j;
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){ const c=a[i-1]===b[j-1]?0:1; d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c); if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1); } return d[m][n]; }
const tclean = s => s.replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim();
const tlow = s => tclean(s).toLowerCase().replace(/[^a-zäöüß' -]/g,"").replace(/\s+/g," ").trim();
// every accepted spelling of an entry: with/without "(to)", sth./sb., the part in brackets, each side of "/"
function tforms(en){ const out=new Set(), verb=/^\(to\)/.test(en.trim()); disp(en).split("/").forEach(p=>{ let s=p.replace(/^\(to\)\s*/,"").replace(/\b(sth|sb)\.?/g,"").replace(/\s+/g," ").trim();
  [s.replace(/\([^)]*\)/g,""), s.replace(/[()]/g,"")].forEach(x=>{ x=tclean(x.replace(/\s+/g," ")); if(x){ out.add(x); if(verb) out.add("to "+x); } }); }); return [...out]; }
const ALLEN = new Set(); try{ WORDS.forEach(w=>tforms(w.en).forEach(f=>ALLEN.add(tlow(f)))); }catch(e){}
function tcheck(w,ans){
  const raw=tclean(ans), low=tlow(ans); if(!low) return {pts:0, mark:"no", note:""};
  const forms=[...new Set(WORDS.filter(x=>x.de===w.de).flatMap(x=>tforms(x.en)))];
  const exact=forms.find(f=>tlow(f)===low);
  if(exact){ const caseOff = raw.replace(/^to /i,"")!==tclean(exact).replace(/^to /i,"") && raw!==tclean(exact); return {pts:1, mark:"ok", note: caseOff ? "Watch the capital letters: "+exact.replace(/^to /,"") : ""}; }
  const dist=Math.min(...forms.map(f=>osa(low,tlow(f))));
  if(dist===1 && !ALLEN.has(low)) return {pts:.5, mark:"half", note:"Small spelling mistake"};
  return {pts:0, mark:"no", note: ALLEN.has(low) ? "That’s a different word" : ""};
}
let T=null;
let tFrom=+store("vs6_tfrom")||0, tTo=+store("vs6_tto")||0;
function tRange(){ let a=tFrom, b=tTo||tFrom; if(!(a>=201&&a<=231) || !(b>=201&&b<=231)) return null; if(b<a) [a,b]=[b,a]; return [a,b]; }
const tOk = w => typable(w) && !/[?!…]/.test(w.de);
function testPool(){ const R=tRange(); if(!R) return null; const seen=new Set(); return WORDS.filter(w=>w.vp>=R[0] && w.vp<=R[1] && tOk(w)).filter(w=>!seen.has(w.de) && seen.add(w.de)); }
function updTestPick(){
  const R=tRange(), P=testPool(), info=$("trinfo"), btn=$("tstart");
  if(!R){ info.className="pageinfo err"; info.textContent = (tFrom||tTo) ? "Please enter pages between 201 and 231." : ""; btn.disabled=true; return; }
  const pg = R[0]===R[1] ? "p. "+R[0] : "p. "+R[0]+"–"+R[1];
  if(P.length<10){ info.className="pageinfo err"; info.textContent="Only "+P.length+" words on "+pg+". Please choose more pages."; btn.disabled=true; return; }
  info.className="pageinfo"; info.textContent=""; btn.disabled=false;   // pages are fine: no extra text (v0.9.2)
}
function testWords(){ const P=testPool(); return P && P.length>=10 ? shuffle(P).slice(0,10) : null; }
function startTest(){
  const ws=testWords(); if(!ws) return; clearInterval(T&&T.iv);
  T={ws, end:Date.now()+300000, t0:Date.now(), done:false};
  { const R=tRange(); $("tsub").textContent = R[0]===R[1] ? "Page "+R[0] : "Pages "+R[0]+"–"+R[1]; }
  const ol=$("tlist"); ol.innerHTML="";
  ws.forEach((w,k)=>{ const li=document.createElement("li"), d=document.createElement("span"), inp=document.createElement("input");
    d.className="de"; d.textContent=w.de; inp.type="text"; inp.autocomplete="off"; inp.setAttribute("autocapitalize","off"); inp.setAttribute("autocorrect","off"); inp.spellcheck=false; inp.setAttribute("aria-label","English for "+w.de); inp.enterKeyHint=k<9?"next":"done";
    inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); const nx=ol.querySelectorAll("input")[k+1]; if(nx) nx.focus(); else inp.blur(); } };
    li.append(d,inp); ol.appendChild(li); });
  $("tsheet").hidden=false; $("tres").hidden=true; $("tclock").classList.remove("low");
  show("test"); window.scrollTo(0,0); tick(); T.iv=setInterval(tick,250);
  function tick(){ if(!T||T.done) return; const left=Math.max(0,T.end-Date.now()), s=Math.ceil(left/1000);
    $("tclock").textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); $("tclock").classList.toggle("low",s<=30);
    if(left<=0) handIn(true); }
}
function handIn(timeUp){
  if(!T||T.done) return; T.done=true; clearInterval(T.iv);
  const ins=[...$("tlist").querySelectorAll("input")]; let pts=0; const ol=$("trlist"); ol.innerHTML=""; const mistakes=[];
  T.ws.forEach((w,k)=>{ const a=ins[k].value, r=tcheck(w,a); pts+=r.pts; if(r.mark!=="ok") mistakes.push(w);
    const li=document.createElement("li"), de=document.createElement("span"), you=document.createElement("span"), fix=document.createElement("span"), mk=document.createElement("span");
    de.className="de"; de.textContent=w.de; you.className="you"+(r.mark==="no"?" x":""); you.textContent=a.trim()||"—";
    fix.className="fix"; fix.textContent = r.mark==="ok" ? "" : "✔ "+tforms(w.en)[0];
    mk.className="mk "+r.mark; mk.textContent = r.mark==="ok"?"✓":r.mark==="half"?"½":"✗";
    li.append(de,you); if(fix.textContent) li.append(fix); if(r.note){ const n=document.createElement("span"); n.className="note"; n.textContent=r.note; li.append(n); } li.append(mk); ol.appendChild(li);
    try{ boxMark(w, r.mark==="ok", true); }catch(e){} });
  T.mistakes=mistakes; const g=gradeOf(pts);
  $("tgrade").textContent=g; $("tgrade").className="tg g"+g[0]; $("tpts").textContent=String(pts).replace(".",",")+" / 10 points";
  const used=Math.round((Date.now()-T.t0)/1000); $("ttime").textContent = timeUp ? "Time is up!" : "Time: "+Math.floor(used/60)+":"+String(used%60).padStart(2,"0");
  let c=0; try{ c=addCoins(Math.round(pts*12)+(g[0]==="1"?45:0)); }catch(e){} const db=dailyBonus(); $("tcoins").textContent = (c ? "+"+c+" 🪙" : "")+(db ? " · 🎁 First round of the day +"+db.coins : ""); if(db) giftPop(db,1400);
  try{ qEvent("test",{grade:g, pts}); }catch(e){}
  $("tpract").hidden=!mistakes.length; $("tsheet").hidden=true; $("tres").hidden=false; window.scrollTo(0,0);
  if(g[0]==="1"){ try{ sfx.medal(); }catch(e){} }
}
$("tstart").onclick = () => startTest();
$("tfrom").value=tFrom||""; $("tto").value=tTo||"";
$("tfrom").oninput=()=>{ tFrom=Math.floor(+$("tfrom").value)||0; store("vs6_tfrom",tFrom); updTestPick(); };
$("tto").oninput=()=>{ tTo=Math.floor(+$("tto").value)||0; store("vs6_tto",tTo); updTestPick(); };
updTestPick();
$("thand").onclick = () => handIn(false);
$("tquit").onclick = () => { const b=$("tquit");
  if(T && !T.done && !b.dataset.sure){ b.dataset.old=b.dataset.old||b.textContent; b.dataset.sure="1"; b.textContent="Tap again to stop"; b.classList.add("sure"); clearTimeout(b._t); b._t=setTimeout(()=>{ delete b.dataset.sure; b.textContent=b.dataset.old; b.classList.remove("sure"); },3000); return; }
  delete b.dataset.sure; if(b.dataset.old) b.textContent=b.dataset.old; b.classList.remove("sure"); if(T){ T.done=true; clearInterval(T.iv); } window.flow(()=>show("tset"),true); };
$("tagain").onclick = () => startTest();
$("tback").onclick = () => show("pick");
$("tpract").onclick = () => { (T.mistakes||[]).forEach(w=>{ trickyMark(w,false); trickyMark(w,false); }); start(true); };

/* ==== js/04-shop.js ==== */
// ===== coins & shop (everything is saved on this device only) =====
const SHOP={
  ride:[["turtle","Turtle",800],["snail","Snail",1000],["skate","Skateboard",1400],["skates","Soapbox car",1700],["scooter","Scooter",2000],["bike","Bicycle",2600],["hover","Hoverboard",3200],["unicycle","Unicycle",3800],
        ["broom","Magic broom",7000],["carpet","Flying carpet",7500],["rocket","Rocket",9000],["unicorn","Unicorn",9500],["ufo","UFO",12500]],
  hat:[["cap","Cap",600],["band","Headband",700],["bow","Bow",700],["party","Party hat",900],["phones","Headphones",1500],["flowers","Flower crown",1800],["pirate","Pirate hat",2500],["wizard","Wizard hat",3500],["crown","Golden crown",7000],
       ["stache","Moustache",700],["shades","Sunglasses",900],["nerd","Round glasses",900],["heartg","Heart glasses",1200],["starg","Star glasses",1200],["mask","Hero mask",1800],
       ["bowtie","Bow tie",800],["scarf","Scarf",1000],
       ["jester","Carnival hat",1200,[2]],["bunny","Bunny ears",1000,[3,4]],["witch","Witch hat",1200,[10]],["santa","Santa hat",1000,[12]]],
  track:[["classic","Meadow",0],["autumn","Autumn forest",3000],["winter","Winter",3500],["beach","Beach",3500],["desert","Desert",4500],["night","Starry night",5500],["candy","Candy land",7000],["space","Space",9000]],
  char:[["frog","Finn the frog",2500],["cat","Coco the cat",3500],["penguin","Pip the penguin",5000],["gold","Golden look",15000]]
};
const RARE=new Set(["ride:rocket","ride:unicorn","ride:ufo","char:gold"]);
let COINS=0, OWN=new Set(), EQ={};
try{ COINS=Math.max(0,+store("vs6_coins")||0); OWN=new Set(JSON.parse(store("vs6_own")||"[]")); EQ=JSON.parse(store("vs6_eq")||"{}")||{}; }catch(e){}
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const inSeason = m => !m || m.includes(new Date().getMonth()+1);
function saveShop(){ store("vs6_coins",String(COINS)); store("vs6_own",JSON.stringify([...OWN])); store("vs6_eq",JSON.stringify(EQ)); }
function updCoins(){ document.querySelectorAll(".coinpill b").forEach(b=>b.textContent=COINS.toLocaleString("en")); }
function addCoins(n){ n=Math.max(0,Math.round(n)); COINS+=n; saveShop(); updCoins(); return n; }
const rideOn = () => !!(EQ.ride && OWN.has("ride:"+EQ.ride)) && !(window.MPR && MPR.on && theme==="horse");   // v1.0.30: with others, "Horse race" means: on the horse
const charOwned = k => !!CHARS[k] && (!CHARS[k].price || OWN.has("char:"+k));
let shopTab="ride", shopFrom="pick", confirmKey="";
function openShop(tab){ if(tab) shopTab=tab; shopFrom=["pick","start","tset","end"].find(s=>!$(s).classList.contains("hidden"))||"pick"; renderShop(); show("shop"); window.scrollTo(0,0); }
function renderShop(){
  document.querySelectorAll("#shoptabs button").forEach(b=>b.setAttribute("aria-selected", b.dataset.tab===shopTab));
  const g=$("shopgrid"); g.innerHTML="";
  let lastSec="";
  SHOP[shopTab].forEach(([id,name,price,season])=>{
    const slot = shopTab==="hat" ? OSLOT[id] : shopTab, key=shopTab+":"+id, owned=OWN.has(key) || price===0;
    const on = id==="gold" ? !!EQ.gold && owned : shopTab==="char" ? me===id : id==="classic" ? !trackOn() : EQ[slot]===id && owned;
    if(shopTab==="hat"){ const sec = season ? "Seasonal – only at certain times of the year" : {hat:"Hats",face:"Faces & glasses",neck:"Neck"}[slot]; if(sec!==lastSec){ lastSec=sec; const hd=document.createElement("h3"); hd.className="shsec"; hd.textContent=sec; g.appendChild(hd); } }
    const card=document.createElement("div"); card.className="sitem"+(owned?" owned":"")+(on?" on":"")+(RARE.has(key)?" rare":"");
    let pv; if(shopTab==="ride") pv=`<svg viewBox="-8 -26 136 128" class="ride still">${rideSVG(id,me)}</svg>`;
      else if(shopTab==="hat"){ HAT_OVR=id; pv=`<svg viewBox="22 -34 66 90">${bustSVG(me)}</svg>`; HAT_OVR=null; }
      else if(id==="gold") pv=`<svg viewBox="22 -16 66 72" class="goldpv">${bustSVG(me)}</svg>`;
      else if(shopTab==="track") pv=trackPreview(id);
      else pv=`<svg viewBox="22 -16 66 72">${bustSVG(id)}</svg>`;
    card.innerHTML=pv+`<b></b><button type="button"></button>`; card.querySelector("b").textContent=name;
    const btn=card.querySelector("button"), avail=inSeason(season);
    if(!owned && !avail){ btn.textContent="🗓 Only in "+season.map(m=>MONTHS[m-1]).join(" & "); btn.className="buy poor"; btn.disabled=true; }
    else if(!owned){ btn.textContent = confirmKey===key ? "Buy for 🪙 "+price.toLocaleString("en")+"?" : "🪙 "+price.toLocaleString("en"); btn.className = COINS>=price ? (confirmKey===key?"buy sure":"buy") : "buy poor"; }
    else { btn.textContent = on ? (shopTab==="char"&&id!=="gold"?"✓ Chosen":"✓ In use") : (shopTab==="char"&&id!=="gold"?"Choose":"Use"); btn.className = on ? "use on" : "use"; }
    btn.onclick=()=>{
      if(!owned){ if(COINS<price){ toast("🪙 You need "+(price-COINS).toLocaleString("en")+" more coins"); return; }
        if(confirmKey!==key){ confirmKey=key; renderShop(); setTimeout(()=>{ if(confirmKey===key){ confirmKey=""; renderShop(); } },3000); return; }
        confirmKey=""; COINS-=price; OWN.add(key);
        if(id==="gold") EQ.gold=true; else if(shopTab!=="char") EQ[slot]=id; else { me=id; store("vs6_char",me); }
        saveShop(); updCoins(); try{ sfx.buy(); }catch(e){} if(!window.GOTIT||!GOTIT(name)) toast("🎉 "+name+" is yours!"); try{ qEvent("buy",{}); }catch(e){} applyChar(); updRules(); renderShop(); return; }
      if(id==="gold") EQ.gold=!EQ.gold;
      else if(shopTab==="char"){ me=id; store("vs6_char",me); }
      else if(id==="classic") EQ.track="";
      else EQ[slot] = on ? "" : id;
      saveShop(); applyChar(); updRules(); renderShop(); };
    g.appendChild(card); });
  $("shopnote").textContent = shopTab==="char" ? "New characters race against Felix, Harry or Penny." : shopTab==="ride" ? "Rides replace running, the kart and the horse in every race. Tap again to take it off." : shopTab==="hat" ? "Wear one hat, one face item and one neck item at the same time. Tap again to take it off." : shopTab==="track" ? "The landscape of every race track." : "";
}
document.querySelectorAll("#shoptabs button").forEach(b=>b.onclick=()=>{ shopTab=b.dataset.tab; confirmKey=""; renderShop(); });
$("shback").onclick=()=>{ confirmKey=""; show(shopFrom); };
document.querySelectorAll(".coinpill").forEach(b=>b.onclick=()=>openShop());
updCoins();

/* ==== js/05-daily-bonus.js ==== */
// ===== daily bonus: extra coins for the first race or test of the day, more for days in a row =====
const dayKey = d => { d=d||new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
function dailyBonus(){
  let D={}; try{ D=JSON.parse(store("vs6_daily")||"{}")||{}; }catch(e){}
  const today=dayKey(); if(D.last===today) return null;
  const y=new Date(); y.setDate(y.getDate()-1);
  const day = D.last===dayKey(y) ? Math.min((D.streak||0)+1, 99) : 1;
  const coins=[40,60,80,100,120,140,200][Math.min(day,7)-1];
  store("vs6_daily",JSON.stringify({last:today, streak:day})); addCoins(coins); return {coins, day};
}

/* ==== js/06-quests.js ==== */
// ===== quests: three new tasks every week (Monday), rewards in coins =====
const isVoc = d => d.topic!=="verbs" && !d.tricky, isVerb = d => d.topic==="verbs" && !d.tricky, good = d => (+d.pts||0)>=8.5;
const QUESTS={
  // vocabulary races
  v_races:{p:"voc", t:"Finish 4 vocabulary races", n:4, r:180, ev:(e,d)=>e==="race"&&isVoc(d)?1:0},
  v_norm:{p:"voc", t:"Finish 2 vocabulary races on Normal or Hard", n:2, r:200, ev:(e,d)=>e==="race"&&isVoc(d)&&d.lvl!=="easy"?1:0},
  v_gold:{p:"voc", t:"Win a Gold medal or better in a vocabulary race", n:1, r:240, ev:(e,d)=>e==="race"&&isVoc(d)&&d.tier>=2?1:0},
  v_right:{p:"voc", t:"Answer 50 vocabulary questions correctly", n:50, r:200, ev:(e,d)=>e==="race"&&isVoc(d)?d.right:0},
  v_win:{p:"voc", t:"Come 1st in 2 vocabulary races", n:2, r:200, ev:(e,d)=>e==="race"&&isVoc(d)&&d.place===1?1:0},
  v_streak:{p:"voc", t:"Get 10 vocabulary answers right in a row", n:1, r:200, ev:(e,d)=>e==="race"&&isVoc(d)&&d.maxSt>=10?1:0},
  // irregular verbs
  i_races:{p:"verb", t:"Finish 2 irregular verb races", n:2, r:180, ev:(e,d)=>e==="race"&&isVerb(d)?1:0},
  i_norm:{p:"verb", t:"Finish an irregular verb race on Normal or Hard", n:1, r:180, ev:(e,d)=>e==="race"&&isVerb(d)&&d.lvl!=="easy"?1:0},
  i_silver:{p:"verb", t:"Win a Silver medal or better with irregular verbs", n:1, r:220, ev:(e,d)=>e==="race"&&isVerb(d)&&d.tier>=1?1:0},
  i_right:{p:"verb", t:"Answer 30 irregular verb questions correctly", n:30, r:200, ev:(e,d)=>e==="race"&&isVerb(d)?d.right:0},
  i_win:{p:"verb", t:"Come 1st in an irregular verb race", n:1, r:180, ev:(e,d)=>e==="race"&&isVerb(d)&&d.place===1?1:0},
  // vocab tests – always at least a 2+
  t_good:{p:"test", t:"Get a 2+ or better in a vocab test", n:1, r:220, ev:(e,d)=>e==="test"&&good(d)?1:0},
  t_good2:{p:"test", t:"Get a 2+ or better in 2 vocab tests", n:2, r:300, ev:(e,d)=>e==="test"&&good(d)?1:0},
  t_top:{p:"test", t:"Get a 1 (1+, 1 or 1−) in a vocab test", n:1, r:300, ev:(e,d)=>e==="test"&&(+d.pts||0)>=9?1:0}
};

function weekKey(){ const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-((d.getDay()+6)%7)); return dayKey(d); }
function quests(){
  let Q={}; try{ Q=JSON.parse(store("vs6_quest")||"{}")||{}; }catch(e){}
  const wk=weekKey();
  if(Q.week!==wk || Q.v!==2 || !(Q.ids||[]).every(id=>QUESTS[id])){ // one vocabulary, one irregular verbs and one test quest, fixed for this week
    let seed=[...wk].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7); const rnd=()=>(seed=(seed*1103515245+12345)>>>0)/4294967296;
    const pick=["voc","verb","test"].map(p=>{ const ks=Object.keys(QUESTS).filter(k=>QUESTS[k].p===p); return ks[Math.floor(rnd()*ks.length)]; });
    Q={v:2, week:wk, ids:pick, prog:{}, done:[]}; store("vs6_quest",JSON.stringify(Q)); }
  return Q;
}
function qEvent(e,d){
  const Q=quests(); let changed=false;
  Q.ids.forEach(id=>{ const q=QUESTS[id]; if(!q || Q.done.includes(id)) return; const add=q.ev(e,d||{}); if(!add) return;
    Q.prog[id]=Math.min(q.n,(Q.prog[id]||0)+add); changed=true;
    if(Q.prog[id]>=q.n){ Q.done.push(id); addCoins(q.r); setTimeout(()=>{ toast("🗺️ Quest complete! +"+q.r+" 🪙"); try{ sfx.medal(); }catch(e){} },1800); } });
  if(changed){ store("vs6_quest",JSON.stringify(Q)); renderQuests(); }
}
function renderQuests(){
  const Q=quests(), box=$("qlist"); if(!box) return; box.innerHTML="";
  Q.ids.forEach(id=>{ const q=QUESTS[id]; if(!q) return; const p=Q.prog[id]||0, done=Q.done.includes(id);
    const row=document.createElement("div"); row.className="qrow"+(done?" done":"");
    row.innerHTML=`<span class="qi">${done?"✅":{voc:"📘",verb:"🔁",test:"📝"}[q.p]||"🗺️"}</span><div class="qt"><b></b><i class="qbar"><i style="width:${Math.round(p/q.n*100)}%"></i></i></div><span class="qr"></span>`;
    row.querySelector("b").textContent=q.t; row.querySelector(".qr").textContent = done ? "Done!" : p+"/"+q.n+" · 🪙 "+q.r; box.appendChild(row); });
  const now=new Date(), left=(8-((now.getDay()+6)%7+1))||7;
  $("qhint").textContent="New quests every Monday ("+(left===1?"tomorrow":"in "+left+" days")+"). Your first race or test each day gives you a 🎁 bonus!";
}
renderQuests();

/* ==== js/07-day-calendar.js ==== */
// ===== "First round of the day": 7-day calendar on the start page + gift animation =====
const DAYC=[40,60,80,100,120,140,200];
function dailyState(){ let D={}; try{ D=JSON.parse(store("vs6_daily")||"{}")||{}; }catch(e){}
  const today=dayKey(), y=new Date(); y.setDate(y.getDate()-1);
  if(D.last===today) return {got:true, day:D.streak||1};
  return {got:false, day: D.last===dayKey(y) ? (D.streak||0)+1 : 1, lost: D.last && D.last!==dayKey(y) && (D.streak||0)>1 }; }
function renderDays(){ const box=$("days"); if(!box) return; const S=dailyState(); box.innerHTML="";
  const base = Math.max(0, S.day-7); // after day 7 the calendar slides on, day 7+ always gives 200
  for(let k=1;k<=7;k++){ const d=base+k, c=DAYC[Math.min(d,7)-1], el=document.createElement("div");
    const done = d<S.day || (S.got && d===S.day), now = d===S.day;
    el.className="dtile"+(done?" done":"")+(now?" now":"")+(now&&!S.got?" ready":"");
    el.innerHTML=`<small></small><span class="gift">${done?"✓":"🎁"}</span><b></b>`; el.querySelector("small").textContent= now ? (S.got?"Today ✓":"Today") : "Day "+d; el.querySelector("b").textContent="🪙 "+c; box.appendChild(el); }
  const next=DAYC[Math.min(S.day+(S.got?1:0),7)-1];
  $("dayinfo").textContent = S.got ? "Collected today! Come back tomorrow for 🪙 "+next+"." : (S.lost?"Your streak has started again. ":"")+"Play a race or a test today to get 🪙 "+DAYC[Math.min(S.day,7)-1]+(S.day>1?" – day "+S.day+" in a row!":"!"); }
let giftT=0;
function giftPop(db,delay){ clearTimeout(giftT); giftT=setTimeout(()=>{ const el=$("giftpop"); let coins=""; for(let k=0;k<9;k++) coins+=`<i class="gc" style="--a:${-80+k*20}deg;--d:${k*.04}s">🪙</i>`;
  el.innerHTML=`<div class="gbox"><div class="gwrap">${coins}<svg viewBox="0 0 100 100" class="gsvg"><g class="lid"><rect x="12" y="30" width="76" height="16" rx="4" fill="#ff4b8b"/><rect x="44" y="30" width="12" height="16" fill="#ffd23f"/><path d="M50 30c-6-14-22-16-22-6 0 6 12 6 22 6zM50 30c6-14 22-16 22-6 0 6-12 6-22 6z" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linejoin="round"/></g><rect x="18" y="46" width="64" height="44" rx="5" fill="#ff86c8"/><rect x="44" y="46" width="12" height="44" fill="#ffd23f"/><rect x="18" y="46" width="64" height="6" fill="#000" opacity=".1"/></svg></div>
  <b>First round of the day!</b><span>+${db.coins} 🪙 · day ${db.day} in a row</span></div>`;
  el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); try{ sfx.medal(); }catch(e){} renderDays();
  giftT=setTimeout(()=>el.classList.remove("on"),3200); el.onclick=()=>el.classList.remove("on"); },delay||0); }
renderDays();

/* ==== js/08-save-code.js ==== */
// ===== save code: coins, items, outfit and character packed into 25 characters (no letters I, L, O, U) =====
// v0.10.8: the slot of the old "Headphones" (gone since round 8, refunded) now holds the Baby elephant – all 59 slots are in use.
// save codes (js/08): the tables keep the slots of items that left the game (Ostrich, Giraffe, Dragon, Dinosaur, the trails),
// so codes made before still read the same; js/36 takes those items off again and refunds them.
const SAVEKEYS=["ride:turtle","ride:snail","ride:skate","ride:skates","ride:scooter","ride:bike","ride:hover","ride:unicycle","ride:ostrich","ride:giraffe","ride:broom","ride:carpet","ride:dragon","ride:dino","ride:rocket","ride:unicorn","ride:ufo","hat:cap","hat:band","hat:bow","hat:party","ride:elephant","hat:flowers","hat:pirate","hat:wizard","hat:crown","hat:stache","hat:shades","hat:nerd","hat:heartg","hat:starg","hat:mask","hat:bowtie","hat:scarf","hat:jester","hat:bunny","hat:witch","hat:santa","trail:sparkle","trail:stars","trail:hearts","trail:notes","trail:leaves","trail:snow","trail:bubbles","trail:confetti","trail:fire","trail:rainbow","track:autumn","track:winter","track:beach","track:desert","track:night","track:candy","track:space","char:frog","char:cat","char:penguin","char:gold"];
const SAVEL={char:["fox","hare","panda","frog","cat","penguin"], ride:["","turtle","snail","skate","skates","scooter","bike","hover","unicycle","ostrich","giraffe","broom","carpet","dragon","dino","rocket","unicorn","ufo"],
  hat:["","cap","band","bow","party","phones","flowers","pirate","wizard","crown","jester","bunny","witch","santa"], face:["","stache","shades","nerd","heartg","starg","mask"], neck:["","bowtie","scarf"],
  trail:["","sparkle","stars","hearts","notes","leaves","snow","bubbles","confetti","fire","rainbow"], track:["","autumn","winter","beach","desert","night","candy","space"]};
const B32="0123456789ABCDEFGHJKMNPQRSTVWXYZ", FIELDS=[["ver",3],["coins",21],["own",64],["char",3],["ride",5],["hat",4],["face",3],["neck",2],["trail",4],["track",3],["gold",1]];

// v2 (16 characters): version 2 bits · coins in steps of 50 (13 bits) · 59 items (59 bits) · checksum 6 bits = 80 bits
const ck = v => Number(v % 4093n);
function makeSave(){
  let v=2n; v=(v<<13n)|BigInt(Math.min(8191,Math.floor(COINS/50))); v=(v<<59n)|SAVEKEYS.reduce((a,k,i)=>OWN.has(k)?a|(1n<<BigInt(i)):a,0n);
  v=(v<<6n)|BigInt(Number(v%61n)); let s=""; for(let k=0;k<16;k++){ s=B32[Number(v&31n)]+s; v>>=5n; }
  return s.match(/.{4}/g).join("-"); }
function readSave(code){
  const c=code.toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/O/g,"0").replace(/[IL]/g,"1").replace(/U/g,"V");
  let v=0n; for(const ch of c){ const d=B32.indexOf(ch); if(d<0) return null; v=(v<<5n)|BigInt(d); }
  if(c.length===16){ const sum=Number(v&63n); v>>=6n; if(Number(v%61n)!==sum) return null;
    const own=v&((1n<<59n)-1n); v>>=59n; const coins=Number(v&8191n)*50; v>>=13n; if(v!==2n) return null;
    return {ver:2, coins, own}; }
  if(c.length===25){ // older long codes still work
    const sum=Number(v&4095n); v>>=12n; if(ck(v)!==sum) return null;
    const val={}; [...FIELDS].reverse().forEach(([f,b])=>{ val[f]= f==="own" ? (v&((1n<<64n)-1n)) : Number(v&((1n<<BigInt(b))-1n)); v>>=BigInt(b); });
    return val.ver===1 ? val : null; }
  return null; }
function applySave(val){
  COINS=val.coins; OWN=new Set(SAVEKEYS.filter((k,i)=>(val.own>>BigInt(i))&1n));
  if(val.ver===1){ EQ={gold:!!val.gold}; ["ride","hat","face","neck","trail","track"].forEach(s=>EQ[s]=SAVEL[s][val[s]]||""); me=SAVEL.char[val.char]||"fox"; }
  else { Object.keys(EQ).forEach(s=>{ if(s==="gold") EQ.gold=EQ.gold&&OWN.has("char:gold"); else if(EQ[s] && !OWN.has((s==="face"||s==="neck"?"hat":s)+":"+EQ[s])) EQ[s]=""; }); if(!charOwned(me)) me="fox"; }
  store("vs6_char",me); saveShop(); updCoins(); applyChar(); updRules(); }
function saveModal(mode){
  const m=$("savem"), body=$("savebody"), btns=$("savebtns"); body.innerHTML=""; btns.innerHTML=""; m.hidden=false;
  const btn=(t,cls,fn)=>{ const b=document.createElement("button"); b.type="button"; b.className=cls; b.textContent=t; b.onclick=fn; btns.appendChild(b); return b; };
  if(mode==="show"){ $("savet").textContent="Your save code";
    const code=document.createElement("div"); code.className="savecode"; code.textContent=makeSave();
    const p=document.createElement("p"); p.className="hint"; p.textContent="Write it in your exercise book or take a photo. Your code changes when you get more coins or new items – save a new one now and then. ("+(Math.floor(COINS/50)*50).toLocaleString("en")+" coins, "+OWN.size+" items. After loading, put your items on again in the shop.)";
    body.append(code,p); btn("Done","primary",()=>m.hidden=true); }
  else { $("savet").textContent="Enter a save code";
    const inp=document.createElement("input"); inp.className="saveinput"; inp.placeholder="XXXX-XXXX-XXXX-XXXX"; inp.setAttribute("autocapitalize","characters"); inp.setAttribute("autocorrect","off"); inp.spellcheck=false;
    const p=document.createElement("p"); p.className="hint"; p.textContent="This replaces the coins and items on this iPad with the ones in the code.";
    body.append(inp,p); setTimeout(()=>inp.focus(),80);
    btn("Cancel","ghost",()=>m.hidden=true);
    let ready=null; inp.oninput=()=>{ if(ready){ ready=null; lb.textContent="Load"; p.classList.remove("bad"); p.textContent="This replaces the coins and items on this iPad with the ones in the code."; } };
    const lb=btn("Load","primary",()=>{ if(ready){ applySave(ready); m.hidden=true; toast("💾 Your progress is back!"); return; }
      const val=readSave(inp.value); if(!val){ p.textContent="This code doesn’t work. Please check every letter and number."; p.classList.add("bad"); return; }
      ready=val; p.classList.remove("bad"); p.textContent="This code has "+val.coins.toLocaleString("en")+" coins and "+SAVEKEYS.filter((k,i)=>(val.own>>BigInt(i))&1n).length+" items. Your coins and items on this iPad will be replaced."; lb.textContent="Yes, load it"; }); }
}
$("saveshow").onclick=()=>saveModal("show"); $("saveload").onclick=()=>saveModal("load");
$("savem").onclick=e=>{ if(e.target.id==="savem") $("savem").hidden=true; };
$("voicesel").onchange=()=>{ store("vs6_voice",$("voicesel").value); pickVoice(); say("Hello! This is your English voice."); };
$("voicetest").onclick=()=>{ if(!VOICE) pickVoice(); say("Hello! Listen carefully and write the word."); };
setTimeout(()=>{ try{ renderVoice(); }catch(e){} },0);
function applyTopic(){
  document.body.classList.toggle("t-verbs", topic==="verbs"); document.body.classList.toggle("t-test", topic==="test"); document.body.classList.toggle("t-listen", topic==="listen");
  $("topics").querySelectorAll("button").forEach(b=>b.setAttribute("aria-checked", b.dataset.p===topic));
  updRules(); renderShelf();
}
$("topics").querySelectorAll("button").forEach(b => b.onclick = () => { topic=b.dataset.p; store("vs6_topic",topic); applyTopic(); });
applyTopic();
updRules(); renderShelf();
$("page").value = page || "";
$("page").oninput = () => { page = Math.floor(+$("page").value) || 0; store("vs6_page", page); updRules(); };
$("go").onclick = () => start(false); $("tricky").onclick = () => start(true); $("again").onclick = () => { renderShelf(); pickFox(); trackMode(null); show("start"); };
$("again2").onclick = () => { renderShelf(); trackMode(null); show("pick"); };
$("quit").onclick = () => { paused=true; pauseT=performance.now(); $("quitm").classList.remove("hidden"); $("keep").focus(); };
$("keep").onclick = () => { $("quitm").classList.add("hidden"); if(paused){ t0 += performance.now()-pauseT; paused=false; } };
$("doquit").onclick = () => { $("quitm").classList.add("hidden"); runId++; paused=false; cancelAnimationFrame(raf); locked=true; trackMode(null); document.body.classList.remove("onfire"); renderShelf(); show("start"); };
document.addEventListener("keydown", e => { if(e.key==="Enter" && $("sheet").classList.contains("on") && performance.now()-sheetAt>350){ e.preventDefault(); $("sheet").click(); } });

/* ==== js/09-characters.js ==== */
// ----- the fox runner: random female (Fiona) or male (Felix) fox each game -----
// ----- the three racers: you pick one, the other two are your rivals -----
const CHARS = {
  fox:  {name:"Felix", noun:"fox",   em:"🦊", band:"#2f6df6", dark:"#1f4fc0", arm:"#ff9a3a", armF:"#d95e0c", leg:"#3a2a40", legF:"#2a1e30", off:0,  hx:53, vb:"25 -10 60 64", bust:"#e0640f",
         horse:{body:"#a65a2c", dark:"#6b3818", light:"#d08850", arm:"#f07c22"},
         tail:`<path d="M31 60C13 66 1 54 4 34c6 12 15 17 28 18z" fill="#e8700f"/><path d="M4 34c-2.4 6-1.6 12 1.6 16.6.8-6 4-9.6 8.6-10.8C9.8 38.8 6 37 4 34z" fill="#fff"/>`},
  hare: {name:"Harry", noun:"hare",  em:"🐇", band:"#2fa35b", dark:"#1d7a40", arm:"#d9bea2", armF:"#a88a72", leg:"#b0907a", legF:"#93765f", off:-6, hx:61, vb:"31 -24 60 78", bust:"#a88a72",
         horse:{body:"#d9d4cb", dark:"#8f897e", light:"#f6f2ea", arm:"#b99a7a"},
         tail:`<circle cx="29" cy="55" r="7.5" fill="#fff"/><circle cx="27" cy="53" r="3" fill="#f6ebdd"/>`},
  panda:{name:"Penny", noun:"panda", em:"🐼", band:"#8b5cf6", dark:"#6a3ed6", arm:"#2b2a30", armF:"#16151a", leg:"#2b2a30", legF:"#16151a", off:0,  hx:53, vb:"25 -10 60 64", bust:"#2b2a30",
         horse:{body:"#c9973f", dark:"#8a6224", light:"#ecc77e", arm:"#2b2a30"},
         tail:`<circle cx="30" cy="55" r="5.5" fill="#2b2a30"/>`},
  frog: {name:"Finn", noun:"frog", em:"🐸", band:"#ffd23f", dark:"#d39b00", arm:"#58c46a", armF:"#3f9e50", leg:"#58c46a", legF:"#3f9e50", off:0, hx:53, vb:"25 -10 60 64", bust:"#3f9e50", hy:-7, price:2500,
         horse:{body:"#8d6e4f", dark:"#5e4630", light:"#b8936e", arm:"#58c46a"}, tail:""},
  cat:  {name:"Coco", noun:"cat", em:"🐱", band:"#ff9f1c", dark:"#d97e00", arm:"#a7b0bb", armF:"#8a94a0", leg:"#8a94a0", legF:"#737d89", off:0, hx:53, vb:"25 -10 60 64", bust:"#8a94a0", price:3500,
         horse:{body:"#3b3436", dark:"#1f1a1c", light:"#6a6062", arm:"#a7b0bb"},
         tail:`<path d="M32 56C17 59 10 47 15 35" fill="none" stroke="#a7b0bb" stroke-width="6.5" stroke-linecap="round"/><path d="M15 35l1.5 5" stroke="#737d89" stroke-width="6.5" stroke-linecap="round"/>`},
  penguin:{name:"Pip", noun:"penguin", em:"🐧", band:"#ff4b8b", dark:"#d32f6d", arm:"#2d3a5a", armF:"#1e2840", leg:"#ffa31a", legF:"#e08a10", off:0, hx:53, vb:"25 -10 60 64", bust:"#2d3a5a", price:5000,
         horse:{body:"#e9e4da", dark:"#9d958a", light:"#ffffff", arm:"#2d3a5a"}, tail:`<path d="M31 53 21 60h12z" fill="#2d3a5a"/>`}
};
const BASE3=["fox","hare","panda"];
// ----- extra characters (shop) -----
function stdFace(c,[lx,ly],[rx,ry],w){ w=w||2.6; return `<g class="e-n"><g class="eyes"><ellipse cx="${lx}" cy="${ly}" rx="${w*.85}" ry="${w*1.15}" fill="${c}"/><ellipse cx="${rx}" cy="${ry}" rx="${w*.85}" ry="${w*1.15}" fill="${c}"/><circle cx="${lx+.8}" cy="${ly-1}" r=".8" fill="#fff"/><circle cx="${rx+.8}" cy="${ry-1}" r=".8" fill="#fff"/></g></g>
  <g class="e-h"><path d="M${lx-3.2} ${ly+1}q3.2-3.8 6.4 0M${rx-3.2} ${ry+1}q3.2-3.8 6.4 0" fill="none" stroke="${c}" stroke-width="2.3" stroke-linecap="round"/></g>
  <g class="e-s"><ellipse cx="${lx}" cy="${ly+1}" rx="${w*.72}" ry="${w*.95}" fill="${c}"/><ellipse cx="${rx}" cy="${ry+1}" rx="${w*.72}" ry="${w*.95}" fill="${c}"/><path d="M${lx-3.5} ${ly-4.2}l6-1.6M${rx+3.5} ${ry-4.2}l-6-1.6" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></g>
  <g class="e-d"><path d="M${lx-2.4} ${ly-2.4}l4.8 4.8M${lx+2.4} ${ly-2.4}l-4.8 4.8M${rx-2.4} ${ry-2.4}l4.8 4.8M${rx+2.4} ${ry-2.4}l-4.8 4.8" stroke="${c}" stroke-width="2" stroke-linecap="round"/></g>
  <path class="hec" d="M${lx-3} ${ly+.6}q3 2.4 6 0M${rx-3} ${ry+.6}q3 2.4 6 0" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
  <path class="sw" d="M78 6c-2.4 3.4-2.4 5.8 0 5.8s2.4-2.4 0-5.8z" fill="#7cc8ff"/>`; }
function catHead(){ const G="#a7b0bb", Gd="#7d8794", DK="#2b2233", C=CHARS.cat.band;
  return `<path d="M36 19 33 -4 51 8z" fill="${G}"/><path d="M74 19 77 -4 59 8z" fill="${G}"/><path d="M37.5 13 36 2 45 8.5z" fill="#ffb3c7"/><path d="M72.5 13 74 2 65 8.5z" fill="#ffb3c7"/>
  <path d="M34 21C34 9.5 43 4 55 4s21 5.5 21 17v13c0 11-9 17-21 17S34 45 34 34z" fill="${G}"/>
  <path d="M51 6.5l1.4 6.5M55 5.5v7.5M59 6.5l-1.4 6.5" stroke="${Gd}" stroke-width="2.2" stroke-linecap="round"/>
  <ellipse cx="55" cy="31" rx="10" ry="7" fill="#f4f1ec"/><ellipse cx="55" cy="43.6" rx="10.5" ry="6.8" fill="#f4f1ec"/><rect x="47.5" y="44.2" width="15" height="4.6" rx="2.3" fill="${C}"/>
  <path d="M52.6 27.2h4.8l-2.4 3z" fill="#ff86a8"/><path d="M55 30.2v1.8M55 32q-2.6 2-4.6.6M55 32q2.6 2 4.6.6" fill="none" stroke="${DK}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M45 30l-9-1.6M45 32.6l-9 1.6M65 30l9-1.6M65 32.6l9 1.6" stroke="${DK}" stroke-width="1" opacity=".45" stroke-linecap="round"/>
  ${stdFace(DK,[47,20],[63,20])}`; }
function penguinHead(){ const N="#2d3a5a", W="#f7f5f1", C=CHARS.penguin.band;
  return `<path d="M34 21C34 9.5 43 4 55 4s21 5.5 21 17v13c0 11-9 17-21 17S34 45 34 34z" fill="${N}"/>
  <path d="M55 13c-5-6-15-5-16 3-1 8 2 14 7 18 3 3 6 5 9 6 3-1 6-3 9-6 5-4 8-10 7-18-1-8-11-9-16-3z" fill="${W}"/>
  <ellipse cx="55" cy="43.6" rx="10.5" ry="6.8" fill="${W}"/><rect x="47.5" y="44.2" width="15" height="4.6" rx="2.3" fill="${C}"/>
  <path d="M50.5 26h9l-4.5 5.5z" fill="#ffa31a"/><path d="M50.5 26h9" stroke="#e07f00" stroke-width="1.2" stroke-linecap="round"/>
  <ellipse cx="45" cy="29" rx="3" ry="2" fill="#ffb3c7" opacity=".7"/><ellipse cx="65" cy="29" rx="3" ry="2" fill="#ffb3c7" opacity=".7"/>
  ${stdFace("#2b2233",[48,20],[62,20])}`; }
function frogHead(){ const G="#58c46a", Gd="#3f9e50", C=CHARS.frog.band;
  return `<circle cx="42" cy="10" r="10" fill="${G}"/><circle cx="68" cy="10" r="10" fill="${G}"/>
  <path d="M33 23C33 12 43 8 55 8s22 4 22 15v11c0 11-9 17-22 17S33 45 33 34z" fill="${G}"/>
  <circle cx="42" cy="10" r="6.8" fill="#fff"/><circle cx="68" cy="10" r="6.8" fill="#fff"/>
  <path d="M43 30q12 8 24 0" fill="none" stroke="${Gd}" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="40" cy="29" rx="3.4" ry="2.2" fill="#ff9fb4" opacity=".75"/><ellipse cx="70" cy="29" rx="3.4" ry="2.2" fill="#ff9fb4" opacity=".75"/>
  <circle cx="52" cy="23" r=".9" fill="${Gd}"/><circle cx="58" cy="23" r=".9" fill="${Gd}"/>
  <ellipse cx="55" cy="43.6" rx="10.5" ry="6.8" fill="#d9f2c2"/><rect x="47.5" y="44.2" width="15" height="4.6" rx="2.3" fill="${C}"/>
  ${stdFace("#2b2233",[42,10.6],[68,10.6],2.5)}`; }

/* ==== js/10-outfits.js ==== */
// ----- outfits: drawn on top of the head (fox coordinates, centre x 55) -----
// Outfit slots: every item belongs to one slot; you can wear one item per slot.
const OSLOT={cap:"hat",band:"hat",bow:"hat",party:"hat",phones:"hat",flowers:"hat",pirate:"hat",wizard:"hat",crown:"hat",santa:"hat",bunny:"hat",witch:"hat",jester:"hat",
  shades:"face",nerd:"face",heartg:"face",starg:"face",mask:"face",stache:"face", scarf:"neck",bowtie:"neck"};
function outfitPart(id,hid){
  const ch=CHARS[id], c=ch.band, d=ch.dark, E=EYES[id]||EYES.fox, y=OSLOT[hid]==="hat"?(ch.hy||0):0, [lx,ly]=E.l, [rx,ry]=E.r, [mx,my]=E.m; let s="";
  const heart=(x,yy,k)=>`<path d="M${x} ${yy+3.6*k}c-4.6-3-6.6-5.2-6.6-7.6a3.3 3.3 0 0 1 6.6-1.2a3.3 3.3 0 0 1 6.6 1.2c0 2.4-2 4.6-6.6 7.6z" fill="#ff4b8b" stroke="#c71f5f" stroke-width="1"/>`;
  switch(hid){
    case "cap": s=`<path d="M37 13c0-11 8-16 18-16s18 5 18 16z" fill="${c}"/><path d="M60 11.5c9-1.5 17 0 23 3.5l-1.5 3.2c-6-2.6-13-3.6-21.5-2.6z" fill="${d}"/><path d="M46 1c3-2 6-3 9-3" stroke="#fff" stroke-width="1.6" opacity=".5" fill="none" stroke-linecap="round"/><circle cx="55" cy="-3.2" r="2.3" fill="${d}"/>`; break;
    case "band": s=`<path d="M34.5 12q20.5-8 41 0v5.5q-20.5-8-41 0z" fill="#ff4b4b"/><path d="M34.5 14.2q20.5-8 41 0" stroke="#fff" stroke-width="1.3" fill="none"/><path d="M75 13l7-4 1 7z" fill="#ff4b4b"/>`; break;
    case "bow": s=`<path d="M69 4 58.5-3.5v15zM69 4l10.5-7.5v15z" fill="#ff86c8"/><circle cx="69" cy="4" r="3.4" fill="#de4c9c"/>`; break;
    case "party": s=`<g transform="rotate(12 57 6)"><path d="M47 7 57-23 67 7z" fill="#3dbb5e"/><path d="M50.5-1.5h13M53.5-10.5h7" stroke="#ffd23f" stroke-width="3"/><circle cx="57" cy="-23" r="3.8" fill="#ff4b8b"/></g>`; break;
    case "phones": s=`<path d="M32.5 22a22.5 25 0 0 1 45 0" fill="none" stroke="#2b2233" stroke-width="4.2"/><rect x="28.5" y="16" width="9" height="15" rx="4" fill="#2f9bf6"/><rect x="72.5" y="16" width="9" height="15" rx="4" fill="#2f9bf6"/>`; break;
    case "flowers": { const cols=["#ff86c8","#ffd23f","#fff","#ff9f1c","#c59bff","#ff86c8"]; s=`<path d="M36 10q19-10 38 0" stroke="#3dbb5e" stroke-width="3" fill="none"/>`; for(let k=0;k<6;k++){ const x=37.5+k*7, yy=8.5-Math.sin(k/5*Math.PI)*5; s+=`<circle cx="${x}" cy="${yy}" r="3.6" fill="${cols[k]}"/><circle cx="${x}" cy="${yy}" r="1.4" fill="#ffb020"/>`; } break; }
    case "pirate": s=`<path d="M30 10C34-7 76-7 80 10c-8-5-17-6-25-6s-17 1-25 6z" fill="#2b2233"/><path d="M33 7.5c14-6 30-6 44 0" stroke="#ffd23f" stroke-width="1.6" fill="none"/><circle cx="55" cy="-1" r="3.2" fill="#fff"/><circle cx="53.9" cy="-1.5" r=".8" fill="#2b2233"/><circle cx="56.1" cy="-1.5" r=".8" fill="#2b2233"/>`; break;
    case "wizard": s=`<path d="M41 8 59-31 72 8z" fill="#6a3ed6"/><path d="M59-31c4 4 7 4 10 2" stroke="#6a3ed6" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="56.5" cy="8.5" rx="23" ry="4.6" fill="#5530b8"/><path d="${starPath(57,-6,4,1.7)}" fill="#ffd23f"/><path d="${starPath(63,-17,2.6,1.1)}" fill="#ffd23f"/><circle cx="51" cy="0" r="1.3" fill="#ffd23f"/>`; break;
    case "crown": s=`<path d="M39 10 41-8l7.5 8L55-12l6.5 12L69-8l2 18z" fill="#ffd23f" stroke="#d39b00" stroke-width="1.6" stroke-linejoin="round"/><circle cx="55" cy="4" r="2.6" fill="#ff4b8b"/><circle cx="45" cy="5" r="1.8" fill="#5bd1ff"/><circle cx="65" cy="5" r="1.8" fill="#5bd1ff"/><circle cx="55" cy="-12" r="2" fill="#fff"/>`; break;
    case "santa": s=`<path d="M38 9c2-14 14-20 26-16 7 2 12 8 16 16l-5 2c-3-6-7-9-11-10z" fill="#e8312a"/><circle cx="80" cy="12" r="4.4" fill="#fff"/><path d="M35 11q20-8 40 0v5q-20-8-40 0z" fill="#fff"/>`; break;
    case "bunny": s=`<path d="M35 12q20-8 40 0" stroke="#ff86c8" stroke-width="3.2" fill="none"/><g transform="rotate(-12 45 8)"><ellipse cx="45" cy="-10" rx="6" ry="16" fill="#fff" stroke="#e6dfe9" stroke-width="1"/><ellipse cx="45" cy="-9" rx="3" ry="11" fill="#ffc2dd"/></g><g transform="rotate(14 65 8)"><ellipse cx="65" cy="-10" rx="6" ry="16" fill="#fff" stroke="#e6dfe9" stroke-width="1"/><ellipse cx="65" cy="-9" rx="3" ry="11" fill="#ffc2dd"/></g>`; break;
    case "witch": s=`<path d="M44 7 52-14q3-10 12-14l-2 9 6 26z" fill="#2b2233"/><ellipse cx="57" cy="8" rx="25" ry="5" fill="#2b2233"/><path d="M45 3h24v4H45z" fill="#9b5cf6"/><rect x="54" y="2" width="5" height="6" rx="1" fill="#ffd23f"/>`; break;
    case "jester": s=`<path d="M38 10C36-4 28-6 22 0c8 0 12 4 14 10zM72 10c2-14 10-16 16-10-8 0-12 4-14 10zM45 9c0-14 6-22 10-24 4 2 10 10 10 24z" fill="#9b5cf6"/><path d="M38 10C36-4 28-6 22 0c8 0 12 4 14 10z" fill="#ff4b4b"/><path d="M72 10c2-14 10-16 16-10-8 0-12 4-14 10z" fill="#3dbb5e"/><circle cx="22" cy="0" r="3" fill="#ffd23f"/><circle cx="88" cy="0" r="3" fill="#ffd23f"/><circle cx="55" cy="-15" r="3" fill="#ffd23f"/><path d="M36 11q19-7 38 0v4q-19-7-38 0z" fill="#ffd23f"/>`; break;
    case "shades": s=`<rect x="${lx-6}" y="${ly-4.2}" width="12" height="8.4" rx="3.2" fill="#1b2140"/><rect x="${rx-6}" y="${ry-4.2}" width="12" height="8.4" rx="3.2" fill="#1b2140"/><path d="M${lx+6} ${ly-1.5}H${rx-6}" stroke="#1b2140" stroke-width="2"/><path d="M${lx-3.6} ${ly-1.8}l3-2M${rx-3.6} ${ry-1.8}l3-2" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`; break;
    case "nerd": s=`<circle cx="${lx}" cy="${ly}" r="5.6" fill="#fff" fill-opacity=".25" stroke="#2b2233" stroke-width="2"/><circle cx="${rx}" cy="${ry}" r="5.6" fill="#fff" fill-opacity=".25" stroke="#2b2233" stroke-width="2"/><path d="M${lx+5.6} ${ly}H${rx-5.6}" stroke="#2b2233" stroke-width="2"/>`; break;
    case "heartg": s=heart(lx,ly-1,1)+heart(rx,ry-1,1)+`<path d="M${lx+5} ${ly-1}H${rx-5}" stroke="#c71f5f" stroke-width="1.8"/>`; break;
    case "starg": s=`<path d="${starPath(lx,ly,7,3.4)}" fill="#ffd23f" stroke="#d39b00" stroke-width="1"/><path d="${starPath(rx,ry,7,3.4)}" fill="#ffd23f" stroke="#d39b00" stroke-width="1"/><path d="M${lx+5} ${ly}H${rx-5}" stroke="#d39b00" stroke-width="1.8"/>`; break;
    case "mask": s=`<path d="M${lx-9} ${ly-1}q${(rx-lx)/2+9} -7 ${rx-lx+18} 0q-2 7 -8 7q-4 0 -${(rx-lx)/2-1} -3q-${(rx-lx)/2-1} 3 -${(rx-lx)/2+1} 3q-8 0 -9 -7z" fill="#2f6df6"/><ellipse cx="${lx}" cy="${ly+.6}" rx="3" ry="3.4" fill="#fff"/><ellipse cx="${rx}" cy="${ry+.6}" rx="3" ry="3.4" fill="#fff"/><circle cx="${lx}" cy="${ly+.8}" r="1.6" fill="#2b2233"/><circle cx="${rx}" cy="${ry+.8}" r="1.6" fill="#2b2233"/>`; break;
    case "stache": s=`<path d="M${mx} ${my-2.6}c-3-3-8-3-10 1 3-1 6 0 10 1.6 4-1.6 7-2.6 10-1.6-2-4-7-4-10-1z" fill="#5a3a22"/>`; break;
    case "scarf": s=`<path d="M41 41q14 7 28 0l1 6q-15 7-30 0z" fill="#ff4b4b"/><path d="M45 44.5l3-1M52 46l3-1M59 45.5l3-1" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M62 46l4 13-6 1-2-13z" fill="#e8312a"/><path d="M60 58l1 3M63 57l1 3" stroke="#fff" stroke-width="1.4"/>`; break;
    case "bowtie": s=`<path d="M55 45l-8-5v10zM55 45l8-5v10z" fill="#e8312a"/><circle cx="55" cy="45" r="2.4" fill="#b8201a"/>`; break;
  }
  return `<g class="outfit" transform="translate(${-ch.off} ${y})">${s}</g>`;
}
function hatSVG(id){
  if(HAT_OVR!==null) return HAT_OVR ? outfitPart(id,HAT_OVR) : "";
  return ["neck","hat","face"].map(sl=>{ const k=EQ[sl]; return k && OWN.has("hat:"+k) ? outfitPart(id,k) : ""; }).join("");
}

let HAT_OVR=null;
const headOf = id => ({hare:hareHead, panda:pandaHead, frog:frogHead, cat:catHead, penguin:penguinHead}[id] || foxHead)() + (id===me || HAT_OVR ? hatSVG(id) : "");
let me = CHARS[store("vs6_char")] ? store("vs6_char") : "fox", dist=0, goalN=1, tkT=0, oppD=[0,0], finishing=false;
const rivals = () => (window.MPR&&MPR.on) ? MPR.rv() : BASE3.filter(k=>k!==me).slice(0,2);   // v1.0.24: in a race with friends the rivals are the other players (js/115)
function fillT(s){ try{ return s.replace(/\{R\}/g, rivalNames()).replace(/\{N\}/g, CHARS[me].noun).replace(/\{E\}/g, CHARS[me].em); }catch(e){ return s; } }
const rivalList = sep => (window.MPR&&MPR.on) ? MPR.nm().join(sep) : rivals().map(k=>CHARS[k].name).join(sep);
const rivalNames = () => rivalList(" and ");
function foxHead(f){
  const O="#ff8a1f", OD="#e8700f", DK="#2b2233", C={shirt:CHARS.fox.band};
  return `<path d="M37 16 37.5-6 54 6z" fill="${OD}"/><path d="M73 16 72.5-6 56 6z" fill="${OD}"/>
  <path d="M34 21C34 9.5 43 4 55 4s21 5.5 21 17v13c0 11-9 17-21 17S34 45 34 34z" fill="${O}"/>
  <ellipse cx="55" cy="43.6" rx="10.5" ry="6.8" fill="#fff"/><rect x="47.5" y="44.2" width="15" height="4.6" rx="2.3" fill="${C.shirt}"/>
  <ellipse cx="55" cy="28.4" rx="6.2" ry="4.4" fill="#fff"/><ellipse cx="55" cy="26.8" rx="2.5" ry="1.8" fill="${DK}"/>
  <g class="e-n"><g class="eyes"><ellipse cx="47" cy="20" rx="2.8" ry="3.8" fill="${DK}"/><ellipse cx="63" cy="20" rx="2.8" ry="3.8" fill="${DK}"/></g></g>
  <g class="e-h"><path d="M43.6 21q3.4-4 6.8 0M59.6 21q3.4-4 6.8 0" fill="none" stroke="${DK}" stroke-width="2.4" stroke-linecap="round"/><path d="M52.6 30q2.4 3 4.8 0z" fill="${DK}"/></g>
  <g class="e-s"><ellipse cx="47" cy="21.4" rx="2.6" ry="3.4" fill="${DK}"/><ellipse cx="63" cy="21.4" rx="2.6" ry="3.4" fill="${DK}"/><path d="M43.4 15.6l6-1.8M66.6 15.6l-6-1.8" stroke="${DK}" stroke-width="2" stroke-linecap="round"/></g>
  <g class="e-d"><path d="M44.4 17.6l5.2 5.2M49.6 17.6l-5.2 5.2M60.4 17.6l5.2 5.2M65.6 17.6l-5.2 5.2" stroke="${DK}" stroke-width="2.2" stroke-linecap="round"/></g>
  <path class="hec" d="M43.6 20.6q3.4 2.4 6.8 0M59.6 20.6q3.4 2.4 6.8 0" fill="none" stroke="${DK}" stroke-width="2.2" stroke-linecap="round"/>
  <path class="sw" d="M78 6c-2.4 3.4-2.4 5.8 0 5.8s2.4-2.4 0-5.8z" fill="#7cc8ff"/>`;
}
function pandaHead(){
  const W="#f7f5f1", K="#2b2a30", C=CHARS.panda.band;
  const pat=`<ellipse cx="46.5" cy="21" rx="5.6" ry="7.2" fill="${K}" transform="rotate(28 46.5 21)"/><ellipse cx="63.5" cy="21" rx="5.6" ry="7.2" fill="${K}" transform="rotate(-28 63.5 21)"/>`;
  return `<circle cx="38.5" cy="8" r="7" fill="${K}"/><circle cx="71.5" cy="8" r="7" fill="${K}"/>
  <path d="M34 21C34 9.5 43 4 55 4s21 5.5 21 17v13c0 11-9 17-21 17S34 45 34 34z" fill="${W}" stroke="#e4e0d8" stroke-width="1"/>
  <ellipse cx="55" cy="43.6" rx="10.5" ry="6.8" fill="#ebe7df"/><rect x="47.5" y="44.2" width="15" height="4.6" rx="2.3" fill="${C}"/>
  ${pat}<ellipse cx="55" cy="28" rx="3" ry="2.1" fill="${K}"/><path d="M53 31.6q2 1.8 4 0" fill="none" stroke="${K}" stroke-width="1.4" stroke-linecap="round"/>
  <g class="e-n"><g class="eyes"><ellipse cx="47.6" cy="20.6" rx="1.9" ry="2.5" fill="#fff"/><ellipse cx="62.4" cy="20.6" rx="1.9" ry="2.5" fill="#fff"/></g></g>
  <g class="e-h"><path d="M45 21.6q2.6-3 5.2 0M59.8 21.6q2.6-3 5.2 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>
  <g class="e-s"><ellipse cx="47.6" cy="21.6" rx="1.8" ry="2.3" fill="#fff"/><ellipse cx="62.4" cy="21.6" rx="1.8" ry="2.3" fill="#fff"/></g>
  <g class="e-d"><path d="M45.4 18.6l4.4 4.4M49.8 18.6l-4.4 4.4M60.2 18.6l4.4 4.4M64.6 18.6l-4.4 4.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>
  <path class="hec" d="M45 20.6q2.6 2 5.2 0M59.8 20.6q2.6 2 5.2 0" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  <path class="sw" d="M78 6c-2.4 3.4-2.4 5.8 0 5.8s2.4-2.4 0-5.8z" fill="#7cc8ff"/>`;
}
// One pose = angles for both legs and arms (0° = straight down, + = forward), body bob, lean and tilt.
function charPose(id,P,cls,k){
  const ch=CHARS[id];
  const R=Math.PI/180, n=v=>Math.round(v*10)/10, pt=(x,y,a,l)=>[x+l*Math.sin(a*R), y+l*Math.cos(a*R)];
  const limb=(x,y,a,flex,l1,l2)=>{ const kn=pt(x,y,a,l1), e=pt(kn[0],kn[1],a-flex,l2); return {d:`M${n(x)} ${n(y)}L${n(kn[0])} ${n(kn[1])}L${n(e[0])} ${n(e[1])}`, e, a2:a-flex}; };
  const b=P.bob||0, lean=(P.lean??12)*.5;
  const leg=(hx,[a,fl],far)=>{ const L=limb(hx,63+b,a,fl,9,9), x=n(L.e[0]+3), y=n(L.e[1]+1), r=`rotate(${n(-L.a2*.45)} ${n(L.e[0])} ${n(L.e[1])})`;
    return `<path d="${L.d}" fill="none" stroke="${far?ch.legF:ch.leg}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${x}" cy="${n(+y+1.4)}" rx="8.4" ry="3.8" fill="${far?ch.dark:ch.band}" transform="${r}"/><ellipse cx="${x}" cy="${y}" rx="8.2" ry="4.1" fill="${far?"#d9dde6":"#fff"}" transform="${r}"/>`; };
  const arm=(sx,[a,fl],far)=>{ const al=P.al||1, A=limb(sx,(P.ay||43)+b,a,fl,6*al,6*al), col=far?ch.armF:ch.arm;
    if(!P.al) return `<path d="${A.d}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    const ex=n(A.e[0]), ey=n(A.e[1]);
    return `<path d="${A.d}" fill="none" stroke="#2b2233" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${ex}" cy="${ey}" r="6.9" fill="#2b2233"/><path d="${A.d}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${ex}" cy="${ey}" r="5.2" fill="${col}"/><circle cx="${n(A.e[0]-1.5)}" cy="${n(A.e[1]-1.7)}" r="1.7" fill="#fff" opacity=".4"/>`; };
  return `<g class="fs ${cls}"${k!==undefined?` style="--k:${k}"`:""} transform="translate(${P.tx||0} ${P.ty||0}) rotate(${P.rot||0} 56 85)">
  <g transform="translate(0 ${b}) rotate(${P.tail||0} 30 56)">${ch.tail}</g>
  ${arm(P.al?27+ch.off:31,P.armF,1)}${leg(40,P.legF,1)}${leg(50,P.legN,0)}
  <g transform="translate(${P.hx||0} ${b+(P.hy||0)}) rotate(${lean+(P.ht||0)} 47 66) translate(${-8+ch.off} 15)">${headOf(id)}</g>
  ${arm(P.al?66+ch.off:58,P.armN,0)}
  </g>`;
}
const RUNLEG=[[30,10],[10,25],[-25,15],[-40,70],[-10,100],[25,95],[45,50],[40,15]], RUNBOB=[0,2,0,-3,0,2,0,-3], RUNTAIL=[-6,-2,4,8,6,2,-4,-8], RUNHEAD=[-1,1,1,-1,-1,1,1,-1];
const POSES={
  crouch:{legN:[75,125],legF:[-40,35],armN:[25,-15],armF:[10,-15],bob:8,lean:48,hx:7,hy:9,ht:12},
  leap:{legN:[75,15],legF:[-60,45],armN:[-70,-60],armF:[80,-60],bob:-3,lean:20,tail:-10},
  stand:{legN:[4,4],legF:[-4,4],armN:[10,-25],armF:[-8,-25],lean:6},
  c0:{legN:[4,4],legF:[-4,4],armN:[138,-22],armF:[-145,22],lean:3,hx:-1,hy:-1},
  c1:{legN:[40,85],legF:[22,85],armN:[122,-30],armF:[-128,30],bob:-2,lean:3},
  t0:{legN:[-35,70],legF:[25,10],armN:[110,-30],armF:[80,-30],rot:18},
  t1:{legN:[-30,40],legF:[-50,30],armN:[150,-10],armF:[130,-10],rot:48,tx:5,ty:2},
  t2:{legN:[-8,8],legF:[-14,8],armN:[170,-5],armF:[160,-5],rot:80,tx:10,ty:6},
  t3:{legN:[60,110],legF:[-20,60],armN:[40,-30],armF:[30,-30],rot:28,tx:7}
};
function charSVG(id){
  let h="";
  for(let k=0;k<8;k++){ const nl=RUNLEG[k], fl=RUNLEG[(k+4)%8];
    h+=charPose(id,{legN:nl,legF:fl,armN:[-fl[0]*1.1,-70],armF:[-nl[0]*1.1,-70],bob:RUNBOB[k],tail:RUNTAIL[k],hy:RUNHEAD[k]},"fs-run fr",k); }
  h+=charPose(id,POSES.crouch,"fs-crouch")+charPose(id,POSES.leap,"fs-leap")+charPose(id,POSES.stand,"fs-stand");
  h+=charPose(id,POSES.c0,"fs-cheer fc0")+charPose(id,POSES.c1,"fs-cheer fc1");
  ["t0","t1","t2","t3"].forEach((t,k)=>{ h+=charPose(id,POSES[t],"fs-trip ft ft"+k); });
  return h;
}
function bustSVG(id){ const c=CHARS[id], o=-c.off; return `<path d="M${36+o} 38l-6 7M${74+o} 38l6 7" stroke="${c.bust}" stroke-width="9" stroke-linecap="round"/>${headOf(id)}`; }

/* ==== js/11-karts.js ==== */
// ----- karts for the car race: the fox or Harry sits in the cockpit -----
function hareHead(){
  const B="#cdae90", BD="#b8987c", DK="#2b2233";
  return `<rect x="47.6" y="-21" width="10" height="30" rx="5" fill="${BD}" transform="rotate(-10 52.6 9)"/><rect x="64.4" y="-19" width="10" height="28" rx="5" fill="${BD}" transform="rotate(14 69.4 9)"/>
  <path d="M40 21C40 9.5 49 4 61 4s21 5.5 21 17v13c0 11-9 17-21 17S40 45 40 34z" fill="${B}"/>
  <ellipse cx="61" cy="43.6" rx="10.5" ry="6.8" fill="#f6ebdd"/><rect x="53.5" y="44.2" width="15" height="4.6" rx="2.3" fill="#2fa35b"/>
  <ellipse cx="61" cy="28.4" rx="6" ry="4.4" fill="#f6ebdd"/><ellipse cx="61" cy="26.8" rx="2.3" ry="1.7" fill="#ff8fa3"/><rect x="59.2" y="30.2" width="3.6" height="3.4" rx="1" fill="#fff" stroke="#e2d8cc" stroke-width=".5"/>
  <g class="e-n heo"><g class="eyes"><path d="M50.2 19h5.6v1.2a2.8 2.8 0 0 1-5.6 0z" fill="${DK}"/><path d="M66.2 19h5.6v1.2a2.8 2.8 0 0 1-5.6 0z" fill="${DK}"/></g></g>
  <g class="e-h"><path d="M49.6 21q3.4-4 6.8 0M65.6 21q3.4-4 6.8 0" fill="none" stroke="${DK}" stroke-width="2.4" stroke-linecap="round"/></g>
  <g class="e-s"><path d="M50.4 20h5.2v1a2.6 2.6 0 0 1-5.2 0z" fill="${DK}"/><path d="M66.4 20h5.2v1a2.6 2.6 0 0 1-5.2 0z" fill="${DK}"/></g>
  <g class="e-d"><path d="M50.4 17.6l5.2 5.2M55.6 17.6l-5.2 5.2M66.4 17.6l5.2 5.2M71.6 17.6l-5.2 5.2" stroke="${DK}" stroke-width="2.2" stroke-linecap="round"/></g>
  <path class="hec" d="M50 20.6q3 2.4 6 0M66 20.6q3 2.4 6 0" fill="none" stroke="${DK}" stroke-width="2" stroke-linecap="round"/>
  <path class="sw" d="M84 6c-2.4 3.4-2.4 5.8 0 5.8s2.4-2.4 0-5.8z" fill="#7cc8ff"/>`;
}
function carSVG(color,dark,head,num){
  const wheel=x=>`<g class="whl"><circle cx="${x}" cy="46" r="9" fill="#1b2140"/><circle cx="${x}" cy="46" r="4.6" fill="#c9d2e3"/><path d="M${x-4.6} 46h9.2M${x} 41.4v9.2" stroke="#7a8194" stroke-width="1.6"/></g>`;
  return `<ellipse cx="50" cy="56" rx="42" ry="3.5" fill="#000" opacity=".2"/>
  <g class="puff"><circle cx="2" cy="38" r="3.5" fill="#d7dbe5"/><circle cx="2" cy="38" r="3" fill="#d7dbe5" style="animation-delay:-.3s"/></g>
  <path class="turbo" d="M4 35 -18 38.5 4 42z" fill="#ff7a1a"/><path class="turbo" d="M4 36.6 -9 38.5 4 40.4z" fill="#ffe27a"/>
  <g class="car-b">
    <rect x="2" y="35" width="9" height="6" rx="2" fill="#7a8194"/>
    <rect x="8" y="16" width="4" height="18" fill="#1b2140"/><rect x="2" y="12" width="17" height="6" rx="2" fill="${color}"/>
    <g transform="translate(${head.tx} ${head.ty}) scale(.62)">${head.svg}</g>
    <path d="M8 40c0-8 9-12 20-12h30c8 0 12-6 20-4l11 9c3 3 2 10-2 11H13c-3 0-5-1-5-4z" fill="${color}"/>
    <path d="M27 28.5c4-5 17-6 24 0z" fill="${dark}"/>
    <path d="M16 33h70" stroke="#fff" stroke-width="3" opacity=".75" stroke-linecap="round"/>
    <path d="M60 29c8-1 12-5 18-4l6 5c-8-1-14 1-24-1z" fill="#fff" opacity=".25"/>
    <circle cx="46" cy="39.5" r="6" fill="#fff"/><text x="46" y="43" font-size="9.5" font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle" fill="#1b2140">${num}</text>
    <rect x="86" y="38" width="8" height="4" rx="2" fill="#1b2140"/>
  </g>
  ${wheel(24)}${wheel(78)}
  <g class="smk"><circle cx="20" cy="50" r="6" fill="#e3e6ee"/><circle cx="74" cy="50" r="6" fill="#e3e6ee"/><circle cx="10" cy="46" r="8" fill="#eef0f5"/></g>`;
}
const charCar = id => { const c=CHARS[id]; return carSVG(c.band, c.dark, {svg:headOf(id), tx:7+c.off*.8, ty:4}, c.name[0]); };

/* ==== js/12-horses.js ==== */
// ----- horses: 8 gallop frames plus stand, jump, rear-up, cheer and graze poses -----
function horsePose(P,H,cls,k){
  const R=Math.PI/180, n=v=>Math.round(v*10)/10, pt=(x,y,a,l)=>[x+l*Math.sin(a*R), y+l*Math.cos(a*R)], b=P.bob||0;
  const leg=(x,y,[a,fl],far)=>{ const kn=pt(x,y,a,14), e=pt(kn[0],kn[1],a-fl,14); return `<path d="M${n(x)} ${n(y)}L${n(kn[0])} ${n(kn[1])}L${n(e[0])} ${n(e[1])}" fill="none" stroke="${far?H.dark:H.body}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${n(e[0]+1)}" cy="${n(e[1]+1.6)}" rx="3.7" ry="2.4" fill="#2b2346" transform="rotate(${n(-(a-fl)*.5)} ${n(e[0])} ${n(e[1])})"/>`; };
  const arms = P.arms
    ? `<path d="M53 29 50 19l-1-8" fill="none" stroke="${H.arm}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><path d="M57 28 62 18l2-8" fill="none" stroke="${H.arm}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M88 21 74 31" stroke="#4a2e1a" stroke-width="1"/><path d="M56 29 65 33l9-2" fill="none" stroke="${H.arm}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g class="fs ${cls}"${k!==undefined?` style="--k:${k}"`:""} transform="translate(${P.tx||0} ${P.ty||0}) rotate(${P.rot||0} 36 86)">
  <g transform="translate(0 ${b}) rotate(${P.pitch||0} 52 46)">
  <path transform="rotate(${P.tail||0} 28 40)" d="M28 39C17 37 8 46 6 60c6-6 12-9 21-12z" fill="${H.mane||H.dark}"/>
  ${leg(68,50,P.ff,1)}${leg(36,50,P.hf,1)}
  <ellipse cx="52" cy="45" rx="25" ry="12.5" fill="${H.body}"/><circle cx="34" cy="45" r="12" fill="${H.body}"/><circle cx="70" cy="45" r="11" fill="${H.body}"/>
  <path d="M33 36c10-5 26-5 38 0" fill="none" stroke="${H.light}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <rect x="40" y="35" width="20" height="15" rx="3" fill="${H.cloth}"/><circle cx="50" cy="43" r="4.6" fill="#fff"/><text x="50" y="45.8" font-size="7.5" font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle" fill="#1b2140">${H.num}</text>
  ${leg(36,50,P.hn,0)}${leg(68,50,P.fn,0)}
  <g transform="rotate(${P.neck||0} 70 42)"><path d="M63 43C69 30 77 20 86 15l8 7c-6 8-10 18-15 28z" fill="${H.body}"/><path d="M85 12c5-3 14 0 19 9 2 4-1 8-5 6l-11-4z" fill="${H.body}"/><path d="M86 14l1-9 4 7z" fill="${H.body}"/><path d="M84 13C77 19 71 28 65 38l5 2c4-9 9-17 16-23z" fill="${H.mane||H.dark}"/>${H.horn?`<path d="M93.5 12.5 101-2.5 97.5 14z" fill="#ffd23f" stroke="#e0a800" stroke-width="1" stroke-linejoin="round"/><path d="M95.5 8.5l3 .8M96.8 5.3l2.4.7" stroke="#e0a800" stroke-width="1"/>`:""}<circle cx="93" cy="17" r="1.6" fill="#2b2346"/><circle cx="102.5" cy="24" r="1" fill="#2b2346"/></g>
  <path d="M47 35 56 40l-4 8" fill="none" stroke="#2b2346" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="53" cy="49" rx="3.6" ry="2.3" fill="#1b2140"/>
  <g transform="rotate(40 50 34)"><rect x="43" y="22" width="14" height="14" rx="5" fill="${H.shirt}"/><rect x="44" y="23" width="4" height="12" rx="2" fill="#fff" opacity=".2"/></g>
  <g transform="translate(${n(H.tx)} ${n(H.ty)}) scale(.45)">${H.head}</g>
  ${arms}
  </g></g>`;
}
function horseSVG(id,rival,skin){
  const c=CHARS[id], H = {...c.horse, ...(skin||{}), cloth:c.band, shirt:c.band, num:c.name[0], head:headOf(id), tx:60-c.hx*.45, ty:17-25*.45};
  const B=[[30,5],[10,5],[-15,5],[-35,15],[-30,70],[0,100],[30,80],[40,30]], hind=([a,f])=>[a*.9,-f*.6];
  const BOB=[0,1,2,1,0,-2,-3,-2], PIT=[-3,-1,1,3,2,0,-2,-3], NECK=[-4,-2,0,3,4,2,0,-2], TAIL=[10,6,0,-6,-10,-6,0,6];
  let h=""; for(let k=0;k<8;k++) h+=horsePose({fn:B[k],ff:B[(k+1)%8],hn:hind(B[(k+4)%8]),hf:hind(B[(k+5)%8]),bob:BOB[k],pitch:PIT[k],neck:NECK[k],tail:TAIL[k]},H,"fs-run fr",k);
  const ST={fn:[3,0],ff:[-3,0],hn:[3,0],hf:[-3,0]};
  h+=horsePose(ST,H,"fs-stand")+horsePose({...ST,neck:-6},H,"fs-crouch")+horsePose({fn:[75,140],ff:[62,130],hn:[-45,-10],hf:[-55,-10],pitch:-12,bob:-4,tail:-14},H,"fs-leap");
  [{fn:[35,0],ff:[40,0],hn:[-5,-30],hf:[5,-30],rot:-6,neck:-15},
   {fn:[60,120],ff:[50,110],hn:[10,-20],hf:[0,-20],rot:-28,neck:-20,tail:12},
   {fn:[85,140],ff:[40,90],hn:[10,-20],hf:[0,-20],rot:-34,neck:-25,tail:16},
   {fn:[25,10],ff:[15,20],hn:[0,-10],hf:[-5,-10],rot:-8,neck:-5}].forEach((q,j)=>{ h+=horsePose(q,H,"fs-trip ft ft"+j); });
  h+=horsePose({...ST,arms:1},H,"fs-cheer fc0")+horsePose({...ST,fn:[60,110],neck:-10,arms:1},H,"fs-cheer fc1");
  if(rival) h+=horsePose({...ST,neck:58,tail:4},H,"fs-graze");
  return h;
}
function applyTheme(){
  const T=TH(); document.body.classList.toggle("th-car", theme==="car"); document.body.classList.toggle("th-phorse", theme==="horse");
  $("thname").textContent = T.title; $("sname").textContent = "You vs "+rivalList(" & "); document.querySelectorAll(".zz").forEach(z=>z.textContent=T.zz);
  document.querySelectorAll(".pickc").forEach(b => b.classList.toggle("last", b.dataset.t===theme));
  updRules();
}
function pickScenes(){ pickScenes0(); if(!rideOn()) return; ["pk-run","pk-car","pk-horse"].forEach(p=>{ const s=$(p).querySelector("svg.fox"); if(s) s.outerHTML=`<svg x="140" y="40" width="118" height="98" viewBox="0 0 120 100" overflow="visible" class="ride">${rideSVG(EQ.ride,me)}</svg>`; }); }
function pickScenes0(){
  const R=rivals();
  let crowd=""; for(let k=0;k<44;k++) crowd+=`<circle cx="${4+k*7}" cy="${36+(k%3)*9}" r="3.2" fill="${["#ff6b6b","#ffcc29","#4d8dff","#3dbb5e","#ff9ad5"][k%5]}"/>`;
  const fin=`<rect x="262" y="79" width="12" height="61" fill="#fff"/>${Array.from({length:10},(_,k)=>`<rect x="${262+(k%2)*6}" y="${79+k*6.1}" width="6" height="6.1" fill="#1b2140"/>`).join("")}`;
  const top=paperBackdrop(300,140,72,.5,{tree:262});
  const ground = {
    run:`<rect y="70" width="300" height="9" fill="#3dbb5e"/><rect y="79" width="300" height="61" style="fill:var(--track)"/><rect y="99" width="300" height="2" fill="#fff" opacity=".85"/><rect y="120" width="300" height="2" fill="#fff" opacity=".85"/>`,
    car:`<rect y="70" width="300" height="9" fill="#e8553a"/>${Array.from({length:11},(_,k)=>`<rect x="${k*28+14}" y="70" width="14" height="9" fill="#fff"/>`).join("")}<rect y="79" width="300" height="61" fill="#4b5160"/>${Array.from({length:6},(_,k)=>`<rect x="${k*56}" y="108" width="30" height="3" fill="#fff" opacity=".85"/>`).join("")}`,
    horse:`<rect y="70" width="300" height="9" fill="#fff"/><rect y="76" width="300" height="3" fill="#c9d0dc"/><rect y="79" width="300" height="61" fill="#3aa655"/>${Array.from({length:5},(_,k)=>`<rect x="${k*64+32}" y="79" width="32" height="61" fill="#4bba66"/>`).join("")}`
  };
  $("pk-run").innerHTML = top + ground.run + fin + `<svg x="34" y="40" width="64" height="74" viewBox="0 0 80 92" overflow="visible" class="opp o2">${charSVG(R[1])}</svg><svg x="78" y="50" width="72" height="83" viewBox="0 0 80 92" overflow="visible" class="opp">${charSVG(R[0])}</svg><svg x="150" y="44" width="86" height="99" viewBox="0 0 80 92" overflow="visible" class="fox">${charSVG(me)}</svg>`;
  $("pk-car").innerHTML = top + ground.car + fin + `<svg x="60" y="52" width="80" height="50" viewBox="0 0 96 60" overflow="visible" class="car rcar">${charCar(R[1])}</svg><svg x="22" y="66" width="96" height="60" viewBox="0 0 96 60" overflow="visible" class="car rcar">${charCar(R[0])}</svg><svg x="132" y="66" width="120" height="75" viewBox="0 0 96 60" overflow="visible" class="fox car">${charCar(me)}</svg>`;
  $("pk-horse").innerHTML = top + ground.horse + fin + `<svg x="64" y="34" width="84" height="69" viewBox="0 0 110 90" overflow="visible" class="rh">${horseSVG(R[1],true)}</svg><svg x="22" y="48" width="98" height="80" viewBox="0 0 110 90" overflow="visible" class="rh">${horseSVG(R[0],true)}</svg><svg x="122" y="38" width="122" height="100" viewBox="0 0 110 90" overflow="visible" class="fox horse">${horseSVG(me)}</svg>`;
}

/* ==== js/13-paper-landscape.js ==== */
// ===== papercraft landscape (scenes, race-card thumbnails, track tiles) =====
function pcol(n){ try{ return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#888"; }catch(e){ return "#888"; } }
const pine=(x,y,s,c)=>`<path d="M${x} ${y-s}l${s*.42} ${s*.5}h${-s*.16}l${s*.36} ${s*.42}h${-s*.48}v${s*.18}h${-s*.28}v${-s*.18}h${-s*.48}l${s*.36} ${-s*.42}h${-s*.16}z" fill="${c}"/>`;
const dome=(x,base,w,hh,c)=>`<path d="M${x} ${base}V${base-hh+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${base-hh+w/2}V${base}Z" fill="${c}"/>`;
const rimArc=(x,base,w,hh,c)=>`<path d="M${x+w*.18} ${base-hh+w*.42}A${w*.36} ${w*.36} 0 0 1 ${x+w*.62} ${base-hh+w*.1}" fill="none" stroke="${c}" stroke-width="${Math.max(1.5,w*.05)}" stroke-linecap="round" opacity=".7"/>`;
function hillRow(W,base,H,s,c,cl,pc,seed,sh){ // seamless row of rounded paper hills with pine cut-outs
  let out="", x=-10*s, k=0; const items=[];
  while(x<W){ const w=(64+((seed*37+k*53)%34))*s, hh=H*(.72+((seed*11+k*29)%28)/100); items.push([x,w,hh,k]); x+=w*.72; k++; }
  items.forEach(([x,w,hh,k])=>{ [-W,0,W].forEach(o=>{ const X=x+o; if(X>W+5||X+w<-5) return;
    out+=`<g${sh?` filter="url(#${sh})"`:""}>${dome(X,base,w,hh,c)}${rimArc(X,base,w,hh,cl)}`;
    const n=1+(k%2); for(let j=0;j<n;j++){ const px=X+w*(.32+.34*j), py=base-hh*(.32+.14*((k+j)%2)); out+=pine(px,py,(9+((k+j)%3)*2)*s,pc); }
    out+=`</g>`; }); });
  return out;
}
function cloud(x,y,s,id){ if(SK()==="night") return ""; const c=pcol("--pcloud"); return `<g filter="url(#${id})"><path d="M${x} ${y}h${70*s}a${12*s} ${12*s} 0 0 0 -${6*s} -${20*s}a${16*s} ${16*s} 0 0 0 -${24*s} -${10*s}a${18*s} ${18*s} 0 0 0 -${30*s} ${4*s}a${12*s} ${12*s} 0 0 0 -${10*s} ${26*s}z" fill="${c}"/><path d="M${x+6*s} ${y-2*s}h${56*s}" stroke="#a9c7dd" stroke-opacity=".45" stroke-width="${3*s}" stroke-linecap="round"/></g>`; }
function paperTree(x,base,s,id){ const L=pcol("--pleaf"), Ll=pcol("--pleafl"), T=pcol("--ptrunk"), Td=pcol("--ptrunkd");
  let dots=""; [[-20,-92],[8,-104],[26,-80],[-30,-70],[0,-76],[18,-58],[-12,-52]].forEach(([dx,dy])=>dots+=`<circle cx="${x+dx*s}" cy="${base+dy*s}" r="${2.6*s}" fill="#c9f29a" opacity=".8"/>`);
  return `<g filter="url(#${id})"><path d="M${x-7*s} ${base}l${3*s} ${-52*s}l${-18*s} ${-16*s}l${4*s} ${-3*s}l${17*s} ${12*s}l${2*s} ${-14*s}h${6*s}l${2*s} ${16*s}l${14*s} ${-12*s}l${4*s} ${4*s}l${-16*s} ${14*s}l${3*s} ${52*s}z" fill="${T}"/>
  <path d="M${x-1*s} ${base-8*s}q${4*s} ${-20*s} 0 ${-40*s}" fill="none" stroke="${Td}" stroke-width="${2*s}" opacity=".6"/></g>
  <g filter="url(#${id})"><circle cx="${x-24*s}" cy="${base-70*s}" r="${24*s}" fill="${L}"/><circle cx="${x+24*s}" cy="${base-72*s}" r="${25*s}" fill="${L}"/><circle cx="${x}" cy="${base-96*s}" r="${28*s}" fill="${Ll}"/><circle cx="${x-2*s}" cy="${base-62*s}" r="${22*s}" fill="${Ll}"/>${dots}</g>`; }
function scallop(W,y,r,c,d,h){ let p=`M0 ${y+r}`; for(let x=0;x<W;x+=2*r) p+=`a${r} ${r} 0 0 1 ${2*r} 0`; p+=`V${y+r+h}H0Z`; let dots=""; for(let x=r;x<W;x+=2*r*1.4) dots+=`<circle cx="${x}" cy="${y+r+h*.55}" r="${Math.max(1,r*.18)}" fill="${pcol("--pdot")}"/>`; return `<path d="${p}" fill="${c}"/><path d="M0 ${y+r+h}H${W}" stroke="${d}" stroke-width="2"/>${dots}`; }
let PSID=0;

/* ==== js/15-track-designs.js ==== */
// ===== track designs (papercraft palettes + props) =====
const SK = () => (document.documentElement.className.match(/\bsk-(\w+)/)||[])[1]||"";
const trackOn = () => !!(EQ.track && OWN.has("track:"+EQ.track));
function applyDesign(){ const el=document.documentElement; el.className=el.className.replace(/\s*\bsk(-\w+)?\b/g,""); if(trackOn()) el.classList.add("sk","sk-"+EQ.track); }
function trackPreview(id){ const el=document.documentElement, keep=el.className; el.className=keep.replace(/\s*\bsk(-\w+)?\b/g,"")+(id==="classic"?"":" sk sk-"+id);
  const svg=`<svg viewBox="0 0 300 140" class="tkpv">${paperBackdrop(300,140,96,.62,{tree:250})}<rect y="94" width="300" height="46" fill="${pcol("--pgrass")}"/><rect y="104" width="300" height="36" fill="#e8553a"/><rect y="120" width="300" height="2" fill="#fff" opacity=".8"/></svg>`;
  el.className=keep; return svg; }
function propSVG(x,base,s,id){ const k=SK();
  if(k==="night") return vgCypress(x,base,s,id);
  if(k==="winter") return `<g filter="url(#${id})"><circle cx="${x}" cy="${base-16*s}" r="${18*s}" fill="#fff"/><circle cx="${x}" cy="${base-44*s}" r="${13*s}" fill="#fff"/><circle cx="${x}" cy="${base-66*s}" r="${10*s}" fill="#fff"/><path d="M${x} ${base-65*s}l${12*s} ${2*s}-${12*s} ${3*s}z" fill="#ff9f1c"/><circle cx="${x-3.5*s}" cy="${base-69*s}" r="${1.6*s}" fill="#2b2233"/><circle cx="${x+3.5*s}" cy="${base-69*s}" r="${1.6*s}" fill="#2b2233"/><rect x="${x-9*s}" y="${base-80*s}" width="${18*s}" height="${4*s}" fill="#2b2233"/><rect x="${x-6*s}" y="${base-94*s}" width="${12*s}" height="${15*s}" fill="#2b2233"/><path d="M${x-12*s} ${base-56*s}q${12*s} ${7*s} ${24*s} 0" stroke="#e8312a" stroke-width="${5*s}" fill="none"/></g>`;
  if(k==="beach") return `<g filter="url(#${id})"><path d="M${x-4*s} ${base}q${-2*s} ${-50*s} ${8*s} ${-92*s}l${6*s} ${2*s}q${-8*s} ${40*s} ${-4*s} ${90*s}z" fill="#b07a40"/>${[-150,-110,-60,-20,25].map(a=>`<path d="M${x+5*s} ${base-92*s}q${Math.cos(a*Math.PI/180)*24*s} ${Math.sin(a*Math.PI/180)*24*s-10*s} ${Math.cos(a*Math.PI/180)*44*s} ${Math.sin(a*Math.PI/180)*44*s+8*s}" stroke="#3dbb5e" stroke-width="${8*s}" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="${x+1*s}" cy="${base-86*s}" r="${4*s}" fill="#7a4f2b"/><circle cx="${x+9*s}" cy="${base-85*s}" r="${4*s}" fill="#7a4f2b"/></g>`;
  if(k==="desert") return `<g filter="url(#${id})"><path d="M${x-7*s} ${base}V${base-70*s}a${7*s} ${7*s} 0 0 1 ${14*s} 0V${base}z" fill="#4f9a5b"/><path d="M${x-7*s} ${base-34*s}h${-10*s}a${5*s} ${5*s} 0 0 1 -${5*s} -${5*s}v${-16*s}a${4*s} ${4*s} 0 0 1 ${8*s} 0v${12*s}h${7*s}zM${x+7*s} ${base-44*s}h${10*s}v${-14*s}a${4*s} ${4*s} 0 0 1 ${8*s} 0v${18*s}a${5*s} ${5*s} 0 0 1 -${5*s} ${5*s}h${-13*s}z" fill="#5fae6a"/><circle cx="${x}" cy="${base-76*s}" r="${4*s}" fill="#ff86c8"/></g>`;
  if(k==="candy") return `<g filter="url(#${id})"><rect x="${x-2.5*s}" y="${base-70*s}" width="${5*s}" height="${70*s}" fill="#fff" stroke="#e6dfe9"/><circle cx="${x}" cy="${base-86*s}" r="${24*s}" fill="#ff86c8"/><path d="M${x} ${base-86*s}m0 ${-4*s}a${4*s} ${4*s} 0 1 1 ${-4*s} ${4*s}a${9*s} ${9*s} 0 1 1 ${9*s} ${9*s}a${14*s} ${14*s} 0 1 1 ${-14*s} ${-14*s}a${19*s} ${19*s} 0 1 1 ${19*s} ${19*s}" fill="none" stroke="#fff" stroke-width="${4*s}" stroke-linecap="round"/></g>`;
  if(k==="space") return `<g filter="url(#${id})"><path d="M${x-20*s} ${base}l${8*s} ${-40*s} ${8*s} ${40*s}zM${x-6*s} ${base}l${10*s} ${-60*s} ${10*s} ${60*s}zM${x+10*s} ${base}l${7*s} ${-34*s} ${7*s} ${34*s}z" fill="#9b5cf6"/><path d="M${x+4*s} ${base-60*s}l${-4*s} ${30*s}" stroke="#d9c6ff" stroke-width="${2*s}"/></g>`;
  return paperTree(x,base,s,id); }
function skyExtras(W,H,s,id,ground){ const k=SK(); let o="";
  if(k==="night") return vgSky(W,ground||H*.7,s);
  if(k==="night"||k==="space"){ for(let i=0;i<26;i++){ const x=(i*97)%W, y=(i*53)%(H*.55)+4*s; o+=`<circle cx="${x}" cy="${y}" r="${(i%3?1:1.8)*s}" fill="#fff" opacity="${.5+(i%4)*.12}"/>`; } }
  if(k==="winter"){ for(let i=0;i<22;i++){ const x=(i*83)%W, y=(i*41)%(H*.6)+6*s; o+=`<circle cx="${x}" cy="${y}" r="${(i%3?1.6:2.6)*s}" fill="#fff" opacity=".9"/>`; } }
  if(k==="beach") o+=`<rect x="0" y="${H*.52}" width="${W}" height="${H*.2}" fill="#49b8e6"/><path d="M0 ${H*.55}q${W/16} ${-4*s} ${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0" stroke="#bfe9ff" stroke-width="${2*s}" fill="none"/>`;
  return o; }
function sunSVG(W,s,id,opt){ const k=SK();
  if(k==="night") return vgMoon((opt&&opt.moon)||W*.74,40*s,s);
  if(k==="night_old") return `<g filter="url(#${id})"><circle cx="${W*.12}" cy="${38*s}" r="${18*s}" fill="#fff6c8"/><circle cx="${W*.12+8*s}" cy="${33*s}" r="${15*s}" fill="${pcol("--psky1")}"/></g>`;
  if(k==="space") return `<g filter="url(#${id})"><circle cx="${W*.14}" cy="${40*s}" r="${17*s}" fill="#ff9f6b"/><ellipse cx="${W*.14}" cy="${40*s}" rx="${30*s}" ry="${7*s}" fill="none" stroke="#ffd23f" stroke-width="${3.5*s}" transform="rotate(-15 ${W*.14} ${40*s})"/></g>`;
  return `<g filter="url(#${id})"><circle cx="${W*.12}" cy="${38*s}" r="${22*s}" fill="#ffd84a"/><circle cx="${W*.12}" cy="${38*s}" r="${15*s}" fill="#ffe98a"/></g>`; }

/* ==== js/16-starry-night.js ==== */
// ===== "Starry night" in the style of Vincent van Gogh (1889): swirling brush-stroke sky, haloed stars, crescent moon, cypress, village =====
const vr = i => { const x=Math.sin(i*12.9898+78.233)*43758.5453; return x-Math.floor(x); };
const r1 = v => Math.round(v*10)/10;
function vgSky(W,G,s){
  const V=[[W*.44,G*.40,Math.min(W*.2,G*.3),1.25],[W*.62,G*.34,Math.min(W*.13,G*.2),-1.1],[W*.86,40*s+2,46*s,1],[W*.2,G*.2,30*s,1],[W*.08,G*.55,26*s,1]];
  const flow=(x,y)=>{ let vx=1, vy=.45*Math.sin(x/(70*s)+y/(55*s)); V.forEach(([cx,cy,R,k])=>{ const dx=x-cx, dy=y-cy, d=Math.hypot(dx,dy)||1, w=2.4*Math.exp(-(((d-R*.6)/(R*.75))**2)); vx+=-dy/d*w*k; vy+=dx/d*w*k; }); return Math.atan2(vy,vx); };
  const COLS=["#2a4a9c","#3d63b8","#5b86d2","#86acea","#bcd3f2","#e9e3a6"], P=COLS.map(()=>""), P2=COLS.map(()=>"");
  const gx=13*s, gy=10*s; let i=0;
  for(let y=gy*.5;y<G+6*s;y+=gy) for(let x=(Math.floor(y/gy)%2)*gx*.5-gx;x<W+gx;x+=gx){ i++;
    const jx=x+(vr(i)-.5)*gx*.8, jy=y+(vr(i+7)-.5)*gy*.8, a=flow(jx,jy), L=(8+vr(i+3)*7)*s, b=(vr(i+5)-.5)*4*s;
    let near=0; V.forEach(([cx,cy,R],k)=>{ const d=Math.hypot(jx-cx,jy-cy); if(d<R*1.05 && d>R*.25) near=Math.max(near,k<2?2:1); });
    let c=Math.floor(vr(i+11)*4); if(near===2) c=2+Math.floor(vr(i+13)*3.6); if(near===1) c=3+Math.floor(vr(i+17)*3);
    c=Math.min(5,c); const ca=Math.cos(a), sa=Math.sin(a), x0=jx-ca*L/2, y0=jy-sa*L/2, x1=jx+ca*L/2, y1=jy+sa*L/2;
    const seg=`M${r1(x0)} ${r1(y0)}Q${r1(jx-sa*b)} ${r1(jy+ca*b)} ${r1(x1)} ${r1(y1)}`; if(vr(i+19)<.55) P[c]+=seg; else P2[c]+=seg; }
  let o=COLS.map((c,k)=>(P[k]?`<path d="${P[k]}" stroke="${c}" stroke-width="${r1(4.2*s)}" fill="none" stroke-linecap="round"/>`:"")+(P2[k]?`<path d="${P2[k]}" stroke="${c}" stroke-width="${r1(2.8*s)}" fill="none" stroke-linecap="round"/>`:"")).join("");
  // the big double swirl in the middle of the sky
  const spiral=(cx,cy,R,turns,dir,off)=>{ let d=""; for(let t=0;t<=1.0001;t+=1/90){ const th=dir*(t*turns*2*Math.PI+off), r=R*(.12+.88*t); d+=(t?"L":"M")+r1(cx+Math.cos(th)*r)+" "+r1(cy+Math.sin(th)*r*.62); } return d; };
  [[V[0],1.6,1],[V[1],1.3,-1]].forEach(([[cx,cy,R],tu,dir])=>{
    o+=`<path d="${spiral(cx,cy,R,tu,dir,0)}" stroke="#dfe9f6" stroke-width="${r1(9*s)}" fill="none" stroke-linecap="round" stroke-dasharray="${r1(16*s)} ${r1(5*s)}" opacity=".95"/>`;
    o+=`<path d="${spiral(cx,cy,R*.9,tu,dir,.5)}" stroke="#8fb2ea" stroke-width="${r1(5*s)}" fill="none" stroke-linecap="round" stroke-dasharray="${r1(12*s)} ${r1(6*s)}"/>`;
    o+=`<path d="${spiral(cx,cy,R*1.06,tu,dir,-.4)}" stroke="#f1eab0" stroke-width="${r1(3*s)}" fill="none" stroke-linecap="round" stroke-dasharray="${r1(10*s)} ${r1(9*s)}" opacity=".85"/>`; });
  // stars with glowing halos
  const ST=[[.08,.16,1],[.22,.30,.8],[.30,.12,.7],[.55,.12,.75],[.62,.05,.6],[.88,.40,.65],[.95,.30,.7],[.16,.50,.65],[.84,.52,.6],[.38,.66,.5]];
  ST.forEach(([fx,fy,z],k)=>{ const x=W*fx, y=G*fy*.95+6*s, r=(9+vr(k+40)*5)*s*z;
    o+=`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r*2.3)}" fill="none" stroke="#bcd3f2" stroke-width="${r1(2.4*s)}" stroke-dasharray="${r1(7*s)} ${r1(4*s)}" opacity=".9"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r*1.6)}" fill="#f3e79a" opacity=".55"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="#fff3b0"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r*.55)}" fill="#f7cf3a"/>`; });
  return o; }
function vgMoon(x,y,s){ const R=17*s;
  return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(R*2.4)}" fill="#f5e08a" opacity=".35"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(R*1.9)}" fill="none" stroke="#f9e7a0" stroke-width="${r1(3*s)}" stroke-dasharray="${r1(8*s)} ${r1(4*s)}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(R*1.35)}" fill="#f7d35a"/>`
   +`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(R)}" fill="#ee9424"/><circle cx="${r1(x+R*.5)}" cy="${r1(y-R*.22)}" r="${r1(R*.86)}" fill="#f7d35a"/>`; }
function vgVillage(W,G,s,id){ let o=`<g filter="url(#${id})">`; const n=Math.max(5,Math.round(W/(46*s)));
  for(let k=0;k<n;k++){ const x=W*(.26+.5*k/n)+(vr(k+60)-.5)*8*s, w=(15+vr(k+61)*10)*s, hh=(11+vr(k+62)*8)*s, b=G+2*s;
    if(x<W*.22||x>W*.8) continue;
    o+=`<path d="M${r1(x)} ${r1(b)}v${r1(-hh)}l${r1(w/2)} ${r1(-8*s)}l${r1(w/2)} ${r1(8*s)}v${r1(hh)}z" fill="${k%2?"#22325a":"#2b3d66"}"/><path d="M${r1(x-1*s)} ${r1(b-hh)}l${r1(w/2+1*s)} ${r1(-8.5*s)}l${r1(w/2+1*s)} ${r1(8.5*s)}" stroke="#3f5f96" stroke-width="${r1(1.6*s)}" fill="none"/>`;
    if(vr(k+63)>.25) o+=`<rect x="${r1(x+w*.25)}" y="${r1(b-hh*.62)}" width="${r1(3.4*s)}" height="${r1(3.4*s)}" fill="#f6c844"/>`;
    if(vr(k+64)>.5) o+=`<rect x="${r1(x+w*.6)}" y="${r1(b-hh*.62)}" width="${r1(3.4*s)}" height="${r1(3.4*s)}" fill="#f6c844"/>`; }
  const cx=W*.55, b=G+2*s; // church with a tall pointed spire
  o+=`<path d="M${r1(cx-10*s)} ${r1(b)}v${r1(-22*s)}h${r1(20*s)}v${r1(22*s)}z" fill="#1f2d52"/><path d="M${r1(cx-4*s)} ${r1(b-22*s)}v${r1(-12*s)}h${r1(8*s)}v${r1(12*s)}z" fill="#24355e"/><path d="M${r1(cx-4.5*s)} ${r1(b-34*s)}l${r1(4.5*s)} ${r1(-30*s)}l${r1(4.5*s)} ${r1(30*s)}z" fill="#2c4170"/><path d="M${r1(cx)} ${r1(b-63*s)}v${r1(29*s)}" stroke="#4d6fa8" stroke-width="${r1(1.4*s)}"/><rect x="${r1(cx-2*s)}" y="${r1(b-14*s)}" width="${r1(4*s)}" height="${r1(5*s)}" fill="#f6c844"/>`;
  return o+`</g>`; }
function vgCypress(x,base,s,id){ const H=170*s, w=30*s, N=40; let L=[], R=[];
  for(let k=0;k<=N;k++){ const t=k/N, y=base-H*t, hw=w*Math.pow(1-t,.75)*(1+.16*Math.sin(t*22))+1.5*s, cx=x+7*s*Math.sin(t*4.2)*t; L.push([cx-hw,y]); R.push([cx+hw*(1+.1*Math.cos(t*19)),y]); }
  const d="M"+L.map(p=>r1(p[0])+" "+r1(p[1])).join("L")+"L"+R.reverse().map(p=>r1(p[0])+" "+r1(p[1])).join("L")+"Z";
  let st=""; const C=["#3b4a1c","#2c5a48","#55652a","#1f3d34"];
  for(let k=0;k<46;k++){ const t=.04+.86*vr(k+90), y=base-H*t, hw=w*Math.pow(1-t,.75)*.85, cx=x+7*s*Math.sin(t*4.2)*t+(vr(k+91)-.5)*hw*1.4, len=(14+vr(k+92)*14)*s, bend=(vr(k+93)-.5)*14*s;
    st+=`<path d="M${r1(cx)} ${r1(y)}q${r1(bend)} ${r1(-len*.5)} ${r1(bend*.3)} ${r1(-len)}" stroke="${C[k%4]}" stroke-width="${r1(3.2*s)}" fill="none" stroke-linecap="round"/>`; }
  return `<g filter="url(#${id})"><path d="${d}" fill="#18241a"/>${st}</g>`; }
function paperBackdrop(W,H,ground,s,opt){ // sky, sun, clouds, two hill rows, optional tree, bushes, scalloped grass edge
  const id="ps"+(++PSID), g=id+"g";
  let o=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pcol("--psky1")}"/><stop offset="1" stop-color="${pcol("--psky2")}"/></linearGradient>
  <filter id="${id}" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="${2.2*s}" stdDeviation="${.6*s}" flood-color="#0d2a2a" flood-opacity=".28"/></filter></defs>
  <rect width="${W}" height="${H}" fill="url(#${g})"/>${skyExtras(W,H,s,id,ground)}
  ${sunSVG(W,s,id,opt)}
  ${cloud(W*.3,48*s,s,id)}${cloud(W*.72,36*s,s*.8,id)}
  ${hillRow(W,ground-6*s,74*s,s,pcol("--ph1"),pcol("--ph1l"),pcol("--ppine"),3,id)}
  ${hillRow(W,ground,46*s,s,pcol("--ph2"),pcol("--ph2l"),pcol("--ppine2"),7,id)}`;
  if(SK()==="night") o+=vgVillage(W,ground,s,id);
  if(opt && opt.tree) o+=propSVG(opt.tree,ground+4*s,s,id);
  let bush=""; for(let x=-8*s;x<W;x+=44*s) bush+=`<path d="M${x} ${ground+2*s}a${9*s} ${9*s} 0 0 1 ${14*s} ${-10*s}a${10*s} ${10*s} 0 0 1 ${18*s} ${-2*s}a${8*s} ${8*s} 0 0 1 ${10*s} ${12*s}z" fill="${pcol("--pbush")}"/>`;
  o+=`<g filter="url(#${id})">${bush}</g>`;
  return o;
}
function tileURI(svg,w,h){ return 'url("data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${svg}</svg>`)+'")'; }
function paperTiles(){
  const t=document.getElementById("trk"); if(!t) return;
  const f=`<defs><filter id="s" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="1.4" stdDeviation=".3" flood-color="#0d2a2a" flood-opacity=".3"/></filter></defs>`;
  const W=240, H=40, s=.5;
  const hills=f+(SK()==="night" ? `<path d="M${W*.55} 9a5 3 0 1 1 6 3a9 5 0 1 1-14-4a13 7 0 0 1 22 2" stroke="#dfe9f6" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-dasharray="4 2"/><circle cx="${W*.3}" cy="7" r="2.4" fill="#f7cf3a"/><circle cx="${W*.3}" cy="7" r="4.2" fill="none" stroke="#f3e79a" stroke-width=".8"/><circle cx="${W*.85}" cy="10" r="1.8" fill="#f7cf3a"/>` : `<path d="M${W*.55} 13h26a5 5 0 0 0-3-8a7 7 0 0 0-11-4a8 8 0 0 0-13 3a5 5 0 0 0 1 9z" fill="${pcol("--pcloud")}" filter="url(#s)"/>`)
    + hillRow(W,H+2,30,s,pcol("--ph1"),pcol("--ph1l"),pcol("--ppine"),3,"s") + hillRow(W,H+4,20,s,pcol("--ph2"),pcol("--ph2l"),pcol("--ppine2"),7,"s");
  t.style.setProperty("--tkhills", tileURI(hills,W,H));
  let b=f+`<g filter="url(#s)">`; for(let x=-12;x<96+12;x+=24) b+=`<path d="M${x} 16a6 6 0 0 1 8-8a7 7 0 0 1 12-2a6 6 0 0 1 6 10z" fill="${pcol("--pbush")}"/><circle cx="${x+12}" cy="10" r="1.2" fill="${pcol("--pdot")}"/>`;
  t.style.setProperty("--tkbush", tileURI(b+"</g>",96,16));
}
function worldBG(){ const el=document.getElementById("worldbg"); if(!el) return;
  const W=Math.max(320,Math.round(innerWidth)), H=Math.max(480,Math.round(innerHeight)), s=Math.min(2.2,Math.max(1,Math.min(W,H)/430)), ground=Math.round(H-Math.min(H*.2,96*s));
  const night=SK()==="night";
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${paperBackdrop(W,H,ground,s,{tree:night?W*.09:W*.9, moon:W>700?(3*W+600)/4:W*.82})}<g filter="url(#pshade)">${scallop(W,ground-6*s,7*s,pcol("--pgrass"),pcol("--pgrassd"),H)}</g></svg>`; }
let wbT; addEventListener("resize",()=>{ clearTimeout(wbT); wbT=setTimeout(worldBG,250); });
function paperScenes(){
  worldBG();
  const sb=document.getElementById("sback"); if(sb) sb.innerHTML = paperBackdrop(600,250,140,1,{tree:555}) + `<g filter="url(#pshade)">${scallop(600,134,7,pcol("--pgrass"),pcol("--pgrassd"),12)}</g>`;
  paperTiles();
}
try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ()=>{ paperScenes(); try{ pickScenes(); }catch(e){} }); }catch(e){}

/* ==== js/17-mascot-bust.js ==== */
// ===== the mascot next to the question: bust view with different poses and faces =====
const EYES={cat:{l:[47,20],r:[63,20],c:"#2b2233",m:[55,35]}, penguin:{l:[48,20],r:[62,20],c:"#2b2233",m:[55,35]}, frog:{l:[42,10.6],r:[68,10.6],c:"#2b2233",m:[55,33]}, fox:{l:[47,20],r:[63,20],c:"#2b2233",m:[55,31.6]}, hare:{l:[53,19.6],r:[69,19.6],c:"#2b2233",m:[61,35]}, panda:{l:[47.6,20.6],r:[62.4,20.6],c:"#fff",m:[55,33.4],mc:"#2b2a30"}};
function face(id,kind){ const E=EYES[id], c=E.c, mc=E.mc||c, [lx,ly]=E.l, [rx,ry]=E.r, [mx,my]=E.m;
  const eye=(x,y,rx_,ry_)=>`<ellipse cx="${x}" cy="${y}" rx="${rx_}" ry="${ry_}" fill="${c}"/>`+(c==="#fff"?"":`<circle cx="${x+.9}" cy="${y-1.2}" r=".9" fill="#fff"/>`);
  if(kind==="up") return eye(lx+.6,ly-2.2,2.4,3.1)+eye(rx+.6,ry-2.2,2.4,3.1);
  if(kind==="wow") return eye(lx,ly,3.3,4.3)+eye(rx,ry,3.3,4.3)+`<ellipse cx="${mx}" cy="${my}" rx="2" ry="2.5" fill="${mc}"/>`;
  if(kind==="wink") return eye(lx,ly,2.7,3.6)+`<path d="M${rx-3.2} ${ry+.6}q3.2-3.6 6.4 0" fill="none" stroke="${c}" stroke-width="2.3" stroke-linecap="round"/>`+`<path d="M${mx-3} ${my-1}q3 3 6 0" fill="none" stroke="${mc}" stroke-width="1.6" stroke-linecap="round"/>`;
  return ""; }
// arms: shoulder → elbow → paw, outlined like a paper cut-out
function bArm(id,sx,sy,ex,ey,px,py,thumb){ const c=CHARS[id].bust;
  const d=`M${sx} ${sy}Q${ex} ${ey} ${px} ${py}`;
  return `<path d="${d}" fill="none" stroke="#2b2233" stroke-width="11" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="6.6" fill="#2b2233"/>`
   + (thumb?`<ellipse cx="${px+1}" cy="${py-6}" rx="2.6" ry="4" fill="#2b2233"/><ellipse cx="${px+1}" cy="${py-6}" rx="1.3" ry="2.7" fill="${c}"/>`:"")
   + `<path d="${d}" fill="none" stroke="${c}" stroke-width="7.6" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="5" fill="${c}"/><circle cx="${px-1.4}" cy="${py-1.6}" r="1.6" fill="#fff" opacity=".4"/>`; }
// pose = [left arm (elbow, paw), right arm (elbow, paw), head tilt, face, thumb]  (fox coordinates, centre x 55)
const BUST={
  stand:[[31,44,30,48],[79,44,80,48],0,""],
  point:[[31,44,30,48],[86,36,97,33],-6,""],
  wave0:[[31,44,30,48],[86,34,87,18],-4,"wink"], wave1:[[31,44,30,48],[88,34,93,21],-4,"wink"],
  think:[[31,44,30,48],[80,50,65,44],7,"up"],
  shrug:[[27,36,21,28],[83,36,89,28],-5,""],
  wow:[[30,42,36,33],[80,42,74,33],0,"wow"],
  cheer0:[[27,28,23,10],[83,28,87,10],0,""], cheer1:[[26,30,21,13],[84,30,89,13],0,""],
  sad:[[33,47,38,52],[77,47,72,52],9,""]
};
const BPOSES=["stand","point","wave","think","shrug","wow"];
function bustPose(id,p,cls){ const o=-CHARS[id].off, [L,R,tilt,fc,th]=BUST[p], X=v=>v+o, F=face(id,fc);
  return `<g class="bp-f ${cls||""}${F?" ovr":""}">${bArm(id,X(36),38,X(L[0]),L[1],X(L[2]),L[3])}${bArm(id,X(74),38,X(R[0]),R[1],X(R[2]),R[3])}<g transform="rotate(${tilt} ${X(55)} 34)">${headOf(id)}${F?`<g class="ovr-f">${F}</g>`:""}</g>${p==="wow"?bArm(id,X(36),38,X(L[0]),L[1],X(L[2]),L[3]):""}${(p==="point"||p.startsWith("wave")||p==="thumb"||p==="think"||p==="wow")?bArm(id,X(74),38,X(R[0]),R[1],X(R[2]),R[3],th):""}</g>`; }
function buddySVG(id){
  const P=(n,parts)=>`<g class="bp bp-${n}">${parts}</g>`;
  return P("stand",bustPose(id,"stand"))+P("point",bustPose(id,"point"))+P("think",bustPose(id,"think"))+P("shrug",bustPose(id,"shrug"))
    +P("wow",bustPose(id,"wow"))+P("sad",bustPose(id,"sad"))
    +P("wave",bustPose(id,"wave0","bw0")+bustPose(id,"wave1","bw1"))+P("cheer",bustPose(id,"cheer0","bc0")+bustPose(id,"cheer1","bc1"));
}
let bLast="stand", bT=0;
function buddyPose(p,flip){ const b=document.getElementById("buddy"); if(!b) return; clearTimeout(bT);
  if(!flip){ b.dataset.p=p; return; }
  b.classList.remove("flip"); void b.getBoundingClientRect(); b.classList.add("flip"); bT=setTimeout(()=>{ b.dataset.p=p; },170); }
function buddyNext(){ let p; do{ p=BPOSES[Math.floor(Math.random()*BPOSES.length)]; }while(p===bLast); bLast=p; buddyPose(p,true); }

/* ==== js/18-rides.js ==== */
// ----- rides: replace running / kart / horse for YOUR character in every race.
// The old hand-drawn SVG rides are gone (iteration 24): js/20 draws a ride from the Rive pictures, js/32 and js/101 put
// the paper ride pictures (img/ride_<ride>_<character>.webp) over it, and every ride in the shop is a paper ride.
function rideSVG(r,id){ return ""; }
function applyChar(){
  if(EQ.hat && OSLOT[EQ.hat] && OSLOT[EQ.hat]!=="hat"){ EQ[OSLOT[EQ.hat]]=EQ.hat; EQ.hat=""; saveShop(); }
  if(!CHARS[me] || !charOwned(me)) me="fox";
  const R=rivals(), svg=charSVG(me), ro=rideOn();
  applyDesign();
  document.body.classList.toggle("rideon", ro); document.body.classList.toggle("gold", !!EQ.gold && OWN.has("char:gold")); document.body.classList.toggle("uni", ro && EQ.ride==="unicorn");
  $("tride").innerHTML = ro ? rideSVG(EQ.ride,me) : ""; $("sride").innerHTML = ro ? rideSVG(EQ.ride,me) : "";
  $("vsfox").innerHTML=bustSVG(me); $("vsfox").setAttribute("viewBox",CHARS[me].vb); $("buddy").innerHTML=buddySVG(me); $("buddy").setAttribute("viewBox",CHARS[me].vb); paperScenes();
  $("vshare").innerHTML=bustSVG(R[0]); $("vshare").setAttribute("viewBox",CHARS[R[0]].vb); $("vshare2").innerHTML=bustSVG(R[1]); $("vshare2").setAttribute("viewBox",CHARS[R[1]].vb);
  $("sfox").innerHTML=svg; $("tfox").innerHTML=svg; $("shorse").innerHTML=$("thorse").innerHTML=horseSVG(me); $("scar").innerHTML=$("tcar").innerHTML=charCar(me);
  $("srcar").innerHTML=charCar(R[0]); $("srhorse").innerHTML=horseSVG(R[0],true); $("srcar2").innerHTML=charCar(R[1]); $("srhorse2").innerHTML=horseSVG(R[1],true); $("sopp1").innerHTML=charSVG(R[0]); $("sopp2").innerHTML=charSVG(R[1]);
  R.forEach((r,k)=>{ const o=$("o"+(k+1)); o.querySelector(".opp").innerHTML=charSVG(r); o.querySelector(".rcar").innerHTML=charCar(r); o.querySelector(".rh").innerHTML=horseSVG(r,true); });
  pickScenes();
  const vs="You vs "+rivalList(" & ");
  $("sname").textContent=vs; $("tkname").innerHTML="<b>You</b> vs "; $("tkname").append(rivalList(" & "));
  $("chars").innerHTML = Object.keys(CHARS).map(k=>{ const lock=!charOwned(k); return `<button type="button" role="radio" aria-checked="${k===me}" data-c="${k}" class="${lock?"locked":""}"><svg viewBox="${CHARS[k].vb}" aria-hidden="true">${bustSVG(k)}</svg><b>${CHARS[k].name}</b><span>${lock?"🔒 🪙 "+CHARS[k].price.toLocaleString("en"):"the "+CHARS[k].noun}</span></button>`; }).join("");
  $("chars").querySelectorAll("button").forEach(b => b.onclick = () => { if(!charOwned(b.dataset.c)){ openShop("char"); return; } me=b.dataset.c; store("vs6_char",me); applyChar(); updRules(); });
}
const pickFox = applyChar;
function trackMode(m,ms){ const t=$("trk"); clearTimeout(tkT); t.classList.remove("sprint","trip","cheer","rest","ready","getset","spent"); if(m){ void t.offsetWidth; t.classList.add(m); if(ms) tkT=setTimeout(()=>t.classList.remove(m),ms); } }
function moveFox(){ $("trk").style.setProperty("--d", Math.min(1,dist/goalN)); }
function moveHare(){ $("trk").style.setProperty("--h", Math.min(1,oppD[0]/goalN)); $("trk").style.setProperty("--h2", Math.min(1,oppD[1]/goalN)); }
// who is in front: "me", a rival id, or "tie"
const leader = () => { const R=(window.MPR&&MPR.on)?["#0","#1"]:rivals(), all=[["me",dist],[R[0],oppD[0]],[R[1],oppD[1]]].sort((a,b)=>b[1]-a[1]); return all[0][1]===all[1][1] ? "tie" : all[0][0]; };
const placeOf = () => (window.MPR&&MPR.on) && MPR.place() ? MPR.place() : 1 + oppD.filter(d=>d>dist).length;
const leadTag = k => k[0]==="#" ? MPR.nm()[+k[1]] : CHARS[k].em+" "+CHARS[k].name;

/* ==== js/19-sound.js ==== */
// ----- sound: everything is made in the browser, no audio files.
// Two busses, each with its own switch and volume: sounds (with a little room echo) and music; both end in a soft limiter.
// The settings are remembered on this iPad if storage works. -----
const sndPct=(k,d)=>{ const v=parseInt(store(k),10); return isNaN(v)?d:Math.max(0,Math.min(100,v)); };
const SND = { ctx:null, duck:1,
  sfxOn: store("vs6_snd")==="1",
  musOn: store("vs6_mus")==="1" || (store("vs6_mus")==null && store("vs6_snd")==="1"),   // before v0.9.2 music came with sound
  sfxVol: sndPct("vs6_vol",70), musVol: sndPct("vs6_mvol",60) };
const sndAny=()=>SND.sfxOn||SND.musOn;
function sndSave(){ try{ store("vs6_snd",SND.sfxOn?"1":"0"); store("vs6_mus",SND.musOn?"1":"0"); store("vs6_vol",String(SND.sfxVol)); store("vs6_mvol",String(SND.musVol)); }catch(e){} sndUI(); }
// the speaker button: everything off, or back to how it was (both on if it was never set)
function sndToggleAll(){ if(sndAny()){ SND.was=[SND.sfxOn,SND.musOn]; SND.sfxOn=SND.musOn=false; } else { const w=SND.was||[true,true]; SND.sfxOn=w[0]; SND.musOn=w[1]; } sndSave(); }
function ac(){ if(!sndAny()) return null; try{
    if(!SND.ctx){ const c=SND.ctx=new (window.AudioContext||window.webkitAudioContext)(), lim=c.createDynamicsCompressor();
      lim.threshold.value=-10; lim.ratio.value=6; lim.connect(c.destination);
      SND.sfxBus=c.createGain(); SND.sfxBus.connect(lim);
      SND.musBus=c.createGain(); SND.musBus.connect(lim);
      const room=c.createConvolver(), wet=c.createGain(); room.buffer=roomIR(c); wet.gain.value=.16; SND.sfxBus.connect(room); room.connect(wet); wet.connect(lim);
      setVol(); }
    if(SND.ctx.state==="suspended") SND.ctx.resume(); return SND.ctx; }catch(e){ return null; } }
const fxc=()=>SND.sfxOn?ac():null;      // effects only play when "Sounds" is on
function setVol(){ if(!SND.ctx) return; const t=SND.ctx.currentTime, k=v=>Math.pow(v/100,1.5);
  SND.sfxBus.gain.setTargetAtTime(k(SND.sfxVol),t,.03); SND.musBus.gain.setTargetAtTime(k(SND.musVol)*.6*SND.duck,t,SND.duck<1?.05:.3);  try{ window.MUSICFILE&&MUSICFILE.vol(); }catch(e){} }
function roomIR(c){ const n=Math.floor(c.sampleRate*.8), b=c.createBuffer(2,n,c.sampleRate);
  for(let ch=0;ch<2;ch++){ const a=b.getChannelData(ch); for(let k=0;k<n;k++) a[k]=(Math.random()*2-1)*Math.pow(1-k/n,3.5); } return b; }
let NOISEBUF=null;
function noiseBuf(c){ if(!NOISEBUF){ const n=Math.floor(c.sampleRate*1.5); NOISEBUF=c.createBuffer(1,n,c.sampleRate); const a=NOISEBUF.getChannelData(0); for(let k=0;k<n;k++) a[k]=Math.random()*2-1; } return NOISEBUF; }
// pulse waves (12.5 % and 25 %) as in old game consoles
const WAVES={};
function pulseWave(c,type){ if(!/^pulse/.test(type)) return null;
  if(!WAVES[type]){ const d=type==="pulse12"?.125:.25, N=48, re=new Float32Array(N), im=new Float32Array(N); for(let n=1;n<N;n++) re[n]=2*Math.sin(Math.PI*n*d)/(Math.PI*n); WAVES[type]=c.createPeriodicWave(re,im); }
  return WAVES[type]; }
const jit=(x,p)=>x*(1+(Math.random()*2-1)*(p||.06));   // a little chance in pitch and timing, so a sound never repeats exactly
// one short note: f → f2 (glide), quick attack, fades out over d seconds
function tone(f,d,type="sine",v=.15,when=0,f2,out){ const c=fxc(); if(!c) return; try{
  const t=c.currentTime+Math.max(0,when), o=c.createOscillator(), g=c.createGain(), w=pulseWave(c,type);
  if(w) o.setPeriodicWave(w); else o.type=type; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.006); g.gain.exponentialRampToValueAtTime(.0008,t+d);
  o.connect(g); g.connect(out||SND.sfxBus); o.start(t); o.stop(t+d+.05); }catch(e){} }
// v1.0.12: a note with a late gentle vibrato and two quiet echoes, like the lead in the music
function etone(f,d,type="pulse25",v=.05,when=0){ const c=fxc(); if(!c) return; try{
  [[0,1],[.11,.35],[.22,.15]].forEach(([dt,k])=>{ const t=c.currentTime+Math.max(0,when)+dt, o=c.createOscillator(), g=c.createGain(), w=pulseWave(c,type), lfo=c.createOscillator(), lg=c.createGain();
    if(w) o.setPeriodicWave(w); else o.type=type; o.frequency.setValueAtTime(f,t);
    lfo.frequency.value=6; lg.gain.setValueAtTime(0,t); if(d>.25) lg.gain.linearRampToValueAtTime(16,t+Math.min(.3,d*.6)); lfo.connect(lg); lg.connect(o.detune);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*k,t+.01); g.gain.setValueAtTime(v*k*.8,t+d*.5); g.gain.exponentialRampToValueAtTime(.0008,t+d);
    o.connect(g); g.connect(SND.sfxBus); [o,lfo].forEach(x=>{ x.start(t); x.stop(t+d+.05); }); }); }catch(e){} }
// a burst of noise through a filter: hp/lp = high-/low-pass edge; with "sweep" the band moves from hp to lp (a whoosh)
function noise(d,v=.3,when=0,hp=800,lp,out,sweep){ const c=fxc(); if(!c) return; try{
  const t=c.currentTime+Math.max(0,when), src=c.createBufferSource(), g=c.createGain(); src.buffer=noiseBuf(c);
  let node=src;
  if(sweep){ const f=c.createBiquadFilter(); f.type="bandpass"; f.Q.value=1.2; f.frequency.setValueAtTime(hp,t); f.frequency.exponentialRampToValueAtTime(lp,t+d); node.connect(f); node=f; }
  else { const h=c.createBiquadFilter(); h.type="highpass"; h.frequency.value=hp; node.connect(h); node=h;
    if(lp){ const l=c.createBiquadFilter(); l.type="lowpass"; l.frequency.value=lp; node.connect(l); node=l; } }
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+(sweep?d*.45:.004)); g.gain.exponentialRampToValueAtTime(.0008,t+d);
  node.connect(g); g.connect(out||SND.sfxBus); src.start(t,Math.random()*.8); src.stop(t+d+.05); }catch(e){} }
// an engine: two detuned saw waves through a low-pass that opens with the revs; "wob" makes the motor rumble
// v1.0.15: an engine in the handheld style: a soft square tone and a triangle an octave down that glide up with the revs,
// a gentle "putt-putt" (a fast wobble of the volume) and a low-pass, so it purrs instead of buzzing
function engine(d,f1,f2,v=.1,when=0){ const c=fxc(); if(!c) return; try{
  const t=c.currentTime+Math.max(0,when), g=c.createGain(), lp=c.createBiquadFilter(), am=c.createGain(), lfo=c.createOscillator(), lg=c.createGain();
  lp.type="lowpass"; lp.Q.value=.7; lp.frequency.setValueAtTime(900,t); lp.frequency.linearRampToValueAtTime(1800,t+d*.8);
  lfo.type="triangle"; lfo.frequency.setValueAtTime(f1/3.2,t); lfo.frequency.linearRampToValueAtTime(f2/3.2,t+d*.8); lg.gain.value=.35; am.gain.value=.65; lfo.connect(lg); lg.connect(am.gain);
  [["pulse25",1,.55],["triangle",.5,1]].forEach(([ty,k,vv])=>{ const o=c.createOscillator(), w=pulseWave(c,ty), og=c.createGain(); if(w) o.setPeriodicWave(w); else o.type=ty;
    o.frequency.setValueAtTime(f1*k,t); o.frequency.exponentialRampToValueAtTime(f2*k,t+d*.8); og.gain.value=vv; o.connect(og); og.connect(am); o.start(t); o.stop(t+d+.05); });
  am.connect(lp); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.06); g.gain.setValueAtTime(v,t+d*.65); g.gain.exponentialRampToValueAtTime(.0008,t+d);
  lp.connect(g); g.connect(SND.sfxBus); lfo.start(t); lfo.stop(t+d+.05); }catch(e){} }
const oneOf=a=>a[Math.floor(Math.random()*a.length)];
let sndRow=0, sndRowT=0;
const sfx = {
  // v1.0.12: the effects use the sound of the GBA/DS-style music: soft square tones with a late vibrato and a little echo (etone)
  // right: two quick square notes up and a ringing chime. It climbs a step with every right answer in a row.
  ok:()=>{ const now=performance.now(); sndRow = now-sndRowT<20000 ? Math.min(sndRow+1,7) : 0; sndRowT=now;
    const r=523*Math.pow(2,[0,2,4,5,7,9,11,12][sndRow]/12);
    // v1.0.13: more depth: each square note doubled a hair apart (wider), and the chime is a full chord over a warm bass
    [[1,0],[1.5,.07]].forEach(([k,w])=>{ tone(r*k,.09,"pulse25",.048,w); tone(r*k*1.006,.09,"pulse25",.024,w); });
    etone(r*2,.5,"pulse12",.048,.14); etone(r*2.52,.45,"pulse12",.024,.14); etone(r*3,.4,"pulse12",.018,.14);
    tone(r*2,.42,"triangle",.1,.14); tone(r,.45,"sine",.055,.14); tone(r/2,.5,"triangle",.13,.14); },
  // wrong: two soft notes going down, friendly rather than harsh
  // v1.0.13: fuller: doubled square notes, a triangle under each note and a soft low thump on the second
  bad:()=>{ sndRow=0; tone(311,.14,"pulse25",.035); tone(311*1.006,.14,"pulse25",.018); tone(156,.14,"triangle",.08);
    tone(233,.34,"pulse25",.035,.12,220); tone(233*1.006,.34,"pulse25",.018,.12,220); tone(117,.4,"triangle",.11,.12,110); tone(78,.28,"sine",.1,.12,60); },
  // countdown: two low blips, then a high one that rings (v1.0.14: doubled and with a bass under it)
  beep:hi=>{ if(hi){ etone(1047,.5,"pulse25",.05); tone(1053,.45,"pulse25",.02); tone(523,.45,"triangle",.12); tone(262,.4,"triangle",.1); }
    else { tone(523,.14,"pulse25",.05); tone(526,.14,"pulse25",.02); tone(262,.14,"triangle",.09); } },
  shot:()=>{ noise(.28,.32,0,400); tone(150,.16,"triangle",.22,0,60); tone(70,.22,"sine",.18,0,35); },                            // starting pistol, softer
  jump:()=>{ const p=jit(1,.05); tone(330*p,.16,"pulse12",.05,0,990*p); tone(333*p,.16,"pulse12",.02,0,1000*p); tone(165*p,.16,"triangle",.08,0,495*p); etone(1320*p,.2,"pulse12",.025,.12); },
  camera:()=>{ noise(.02,.25,0,2500); tone(1760,.04,"pulse12",.03,.02); noise(.04,.14,.06,1500,5000); },  // photo finish: click and a blip
  vroom:()=>{ engine(.45,110,220,.09); engine(.8,130,330,.085,.4); },                              // engine start: two revs                                 // engine start: two revs
  // car, right answer: just a short rush of air past the car
  swish:()=>noise(jit(.3,.1),.045,0,jit(700,.15),3200,null,true),
  // car, streak flames: a rev with a gear change or one long rev, and a rush of air; always a bit different
  turbo:()=>{ const p=jit(1,.08); if(Math.random()<.5){ engine(.34,140*p,280*p,.075); engine(.4,190*p,380*p,.07,.3); } else engine(.6,140*p,400*p,.08);
    noise(.45,.03,.1,600,3000,null,true); etone(1047*p,.3,"pulse12",.018,.25); },
  skid:()=>{ tone(jit(1250,.06),.5,"pulse12",.025,0,700); noise(.5,.09,0,1800,6000); tone(90,.18,"sine",.14,.42,50); },
  // horse, right answer: hoofbeats in one of a few rhythms, sometimes a snort
  gallop:()=>{ oneOf([[0,.08,.16,.24],[0,.1,.17],[0,.07,.18,.25,.33],[0,.09,.15,.27]]).forEach((w,k)=>{ const t=jit(w||.001,.08), p=jit(1,.1);
      noise(.06,k%2?.22:.32,t,90,jit(900,.2)); tone(160*p,.07,"sine",.18,t,70*p); });
    if(Math.random()<.25) noise(.28,.06,.35,500,1400); },
  // horse, wrong answer: a short whinny with a quick wobble
  neigh:()=>{ const c=fxc(); if(!c) return; try{ const t=c.currentTime, p=jit(1,.1), o=c.createOscillator(), bp=c.createBiquadFilter(), g=c.createGain(), lfo=c.createOscillator(), lg=c.createGain();
      o.type="sawtooth"; o.frequency.setValueAtTime(650*p,t); o.frequency.linearRampToValueAtTime(1150*p,t+.18); o.frequency.exponentialRampToValueAtTime(520*p,t+.75);
      lfo.frequency.value=jit(17,.15); lg.gain.value=45*p; lfo.connect(lg); lg.connect(o.frequency);
      bp.type="bandpass"; bp.frequency.value=1500; bp.Q.value=2.5; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.12,t+.05); g.gain.exponentialRampToValueAtTime(.0008,t+.8);
      o.connect(bp); bp.connect(g); g.connect(SND.sfxBus); [o,lfo].forEach(x=>{ x.start(t); x.stop(t+.85); }); }catch(e){} noise(.2,.05,.62,600,2000); },
  bell:()=>{ [[1,.1],[2.76,.04],[5.4,.02]].forEach(([k,v])=>etone(988*k,1.2,"triangle",v)); tone(494,1,"triangle",.08); tone(247,.9,"sine",.06); },   // horse race starting bell, with a body
  // medal (v1.0.14): a handheld-style fanfare with depth: three quick notes up (doubled), then a held major chord
  // with vibrato and echo over a pad and a bass that steps down and home, a soft cymbal and a sparkle at the end
  medal:()=>{ [784,1047,1319].forEach((f,k)=>{ tone(f,.1,"pulse25",.055,k*.09); tone(f*1.006,.1,"pulse25",.025,k*.09); });
    etone(1568,.8,"pulse25",.055,.27); etone(1319,.75,"pulse12",.026,.27);
    [262,196,262].forEach((f,k)=>{ tone(f,k<2?.12:.75,"triangle",.14,k*.135); tone(f/2,k<2?.1:.6,"sine",.06,k*.135); });
    },
  // crowd (v1.0.14): a fuller swell of voices, claps in a loose rhythm and two little whistles going up
  cheer:()=>{ noise(1.6,.12,0,250,1600,null,true); noise(1.4,.07,.05,700,2400,null,true); noise(1.2,.04,.1,1500,3800,null,true);
    for(let k=0;k<11;k++) noise(.03,.11,jit(.08+k*.11,.25),1200,5000);
    [[.15,1],[.55,1.12]].forEach(([w,p])=>{ tone(1300*p,.28,"pulse12",.018,w,2300*p); tone(2300*p,.18,"pulse12",.012,w+.28,2000*p); });
    tone(196,.9,"triangle",.05,0,262); },
  step:()=>{ [0,.11,.22].forEach(t=>{ const w=jit(t||.001,.1); noise(.03,.07,w,400,jit(1600,.2)); tone(jit(190,.08),.05,"triangle",.09,w,90); }); },   // runner: quick steps
  tap:()=>tone(jit(1760,.02),.035,"pulse12",.022),                                                  // a button: a soft menu blip
  whoosh:()=>{ tone(700,.09,"pulse12",.018,0,1400); noise(.18,.03,0,500,2600,null,true); },           // page change: a little glide
  flip:()=>{ tone(1175,.04,"pulse12",.03); tone(1568,.06,"pulse12",.03,.05); tone(392,.08,"triangle",.04,.05); },                        // a card turns over
  coin:(when=0,p=1)=>{ tone(1319*p,.06,"pulse12",.045,when); etone(1976*p,.24,"pulse12",.045,when+.055); tone(988*p,.12,"triangle",.05,when+.055); },
  coins:n=>{ for(let k=0;k<Math.min(n||5,7);k++) sfx.coin(.12+k*.09,Math.pow(2,k/24)); },
  buy:()=>{ sfx.coin(0,1); sfx.coin(.1,1.26); [1047,1319,1568,2093].forEach((f,k)=>tone(f,.12,"pulse25",.04,.24+k*.06)); etone(2093,.5,"triangle",.07,.48); tone(523,.45,"triangle",.11,.48); tone(262,.4,"sine",.07,.48); },   // bought
  stamp:(when=0,big)=>{ tone(big?120:150,big?.24:.14,"sine",big?.3:.18,when,45); tone(big?240:300,.06,"triangle",big?.1:.07,when,100);
    noise(big?.09:.05,big?.14:.08,when,100,1200); if(big){ tone(60,.3,"sine",.14,when+.01,35); etone(784,.35,"pulse12",.02,when+.05); } }
};
function sndUI(){ ["snd0","snd1","snd2"].forEach(id=>{ const b=$(id); b.textContent=sndAny()?"🔊":"🔇"; b.setAttribute("aria-pressed",String(sndAny())); }); }
function hitFx(){ const b=document.body; b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit"); setTimeout(()=>b.classList.remove("hit"),520); }
function flyPts(el,n){
  if(!(n>0)) return; const r=el.getBoundingClientRect(), p=$("pts").getBoundingClientRect(), s=document.createElement("span"), x=r.left+r.width/2, y=r.top+r.height/2;
  s.className="pfly"; s.textContent="+"+n; s.style.left=x+"px"; s.style.top=y+"px";
  s.style.setProperty("--tx",(p.left+p.width/2-x)+"px"); s.style.setProperty("--ty",(p.top+p.height/2-y)+"px");
  document.body.appendChild(s); setTimeout(()=>s.remove(),900);
}
function crowdWave(){ const t=$("trk"); t.classList.remove("wave"); void t.offsetWidth; t.classList.add("wave"); sfx.cheer(); clearTimeout(crowdWave.t); crowdWave.t=setTimeout(()=>t.classList.remove("wave"),1900); }

/* ==== js/20-effects.js ==== */
// ----- effects -----
function toast(t){ const e=$("toast"); e.textContent=t; e.classList.add("on"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("on"),2200); }
function burst(el,n=12){
  const r=el.getBoundingClientRect(), E=["⭐","✨","🎉","🏅","👟","💫"];
  for(let k=0;k<n;k++){
    const s=document.createElement("span"); s.className="fx"; s.textContent=E[k%E.length];
    s.style.left=(r.left+r.width/2)+"px"; s.style.top=(r.top+r.height/2)+"px";
    s.style.setProperty("--dx",(Math.random()*280-140)+"px"); s.style.setProperty("--dy",(Math.random()*-220-20)+"px"); s.style.setProperty("--r",(Math.random()*540-270)+"deg");
    document.body.appendChild(s); setTimeout(()=>s.remove(),1000);
  }
}
function confetti(n){
  const C=["#e8553a","#ffcc29","#2f6df6","#3dbb5e","#ffffff","#ff8fb1"];
  for(let k=0;k<n;k++){
    const s=document.createElement("span"); s.className="conf"; s.style.left=Math.random()*100+"vw"; s.style.background=C[k%C.length];
    s.style.setProperty("--d",(2.2+Math.random()*2.2)+"s"); s.style.setProperty("--r",(Math.random()*900-450)+"deg"); s.style.animationDelay=Math.random()*.9+"s";
    document.body.appendChild(s); setTimeout(()=>s.remove(),5500);
  }
}
function tween(el,to,ms=600){ const from=+el.dataset.v||0; el.dataset.v=to; const t=performance.now(); (function f(n){ const k=Math.min(1,(n-t)/ms); el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(f); })(t); }

/* ==== js/21-game-core.js ==== */
// ----- game -----
// ----- card-box system (Leitner): every word sits in box 0 (new) to 5; right → one box up, wrong → back to box 1 (the box only decides how often a word comes up) -----
const BOXW=[3,4,2.4,1.4,.7,.35];
const bkey = w => w.verb ? "v|"+w.verb.inf+"|"+w.f : tkey(w);
const vkey = (v,f) => "v|"+v.inf+"|"+f;
function boxes(){ try{ return JSON.parse(store("vs6_box")||"{}")||{}; }catch(e){ return {}; } }
// learnt = right 2 times in a row, at least one of them typed (a typed answer cannot be a lucky tap). Kept as key → [right in a row, typed 0/1].
const LEARN_ROW=2;
function learnState(){ try{ return JSON.parse(store("vs6_learn")||"{}")||{}; }catch(e){ return {}; } }
function isLearnt(s){ return !!s && s[0]>=LEARN_ROW && s[1]===1; }
function boxMark(w,ok,typed){ const m=boxes(), k=bkey(w), b=m[k]||0, S=learnState(); m[k] = ok ? Math.min(5,b+1) : 1;
  if(ok){ const s=S[k]||[0,0]; S[k]=[Math.min(9,s[0]+1), (s[1]||typed)?1:0]; } else delete S[k];   // a mistake starts the row again
  try{ store("vs6_box",JSON.stringify(m)); store("vs6_learn",JSON.stringify(S)); }catch(e){} }
// update from the old rule (3 in a row): learnt words stay learnt, words at box 2 need one more typed answer
(function(){ try{ if(store("vs6_learn")!=null) return; const m=boxes(), S={};
  Object.keys(m).forEach(k=>{ if(m[k]>=3) S[k]=[LEARN_ROW,1]; else if(m[k]===2) S[k]=[1,0]; }); store("vs6_learn",JSON.stringify(S)); }catch(e){} })();
// weighted pick without replacement: words in low boxes come up more often, well-known ones rarely
function wpick(list,n,keyFn){ const m=boxes(); return list.map(x=>({x,r:Math.pow(Math.random(),1/(BOXW[m[keyFn(x)]||0]))})).sort((a,b)=>b.r-a.r).slice(0,n).map(o=>o.x); }
function learnt(list){ try{ const S=learnState(); return list.filter(w=>isLearnt(S[bkey(w)])).length; }catch(e){ return 0; } }
function start(tr){
  if(topic==="listen") primeSpeech();
  tricky=!!tr;
  if(tricky){ const T=trickyWords().slice(0,15); if(!T.length) return; revAt=99; qs=assignTypes(shuffle(T)); }
  else if(topic==="verbs"){ const S=verbSel(); if(!S || !S.length) return; unit=0; revAt=99; qs=verbQs(shuffle(wpick(S,20,v=>vkey(v,vform==="pp"?"pp":"past")))); }
  else {
  const S=selection(); if(!S) return; unit=S.u;
  const curW=S.cur, revW=S.rev;
  const nCur = Math.min(revW.length ? 15 : 20, curW.length), nRev = revW.length ? 20-nCur : 0;   // a race is 20 questions: 15 + 5 review (iteration 25)
  const groups=Object.keys(UNITS).map(Number).filter(u=>u<unit).map(u=>wpick(revW.filter(w=>w.b===u),999,tkey)), revPick=[];
  for(let k=0; revPick.length<nRev && groups.some(g=>g.length>k); k++) groups.forEach(g=>{ if(g[k] && revPick.length<nRev) revPick.push(g[k]); });
  const seq=[...shuffle(wpick(curW,nCur,tkey)), ...shuffle(revPick)];
  revAt = nRev ? nCur : 99;
  qs = [...assignTypes(seq.slice(0,nCur)), ...assignTypes(seq.slice(nCur))];
  }
  setTiers(qs.length); runId++; paused=false; goalN=qs.length; dist=0; oppD=[0,0]; finishing=false; $("trk").className="trk"; $("hurdle").className="hurdle"; trackMode(null); moveFox(); moveHare();
  lastStreak=0; i=0; score=0; streak=0; maxSt=0; wrong=[]; broke=false; missed=[]; still=[]; retried=false; retryAt=-1; retryShown=false; lostIdx=-1;
  $("pts").dataset.v=0; $("pts").textContent=0; document.body.classList.remove("onfire");
  show("play"); renderTop(); countdown(next);
}
// the solo countdown is short (about 1.5 s): the race should start almost at once, like in a learning app (v0.10.23)
const CD_STEP=500, CD_GO=450;
function countdown(done){
  setKb(false); sheetClose(); const id=runId;
  cancelAnimationFrame(raf); $("card").hidden=true; $("msg").textContent=""; $("fill").style.transform="scaleX(1)";
  const car=theme==="car";
  $("ans").innerHTML='<div class="cd">'+(car?'<div class="lights" id="lights"><i></i><i></i><i></i></div>':'')+'<b id="cdt"></b><p>Beat '+rivalNames()+' to the finish!</p></div>';
  trackMode("ready"); const W = TH().cd; let k=0;
  (function step(){
    const t=$("cdt"); if(!t || id!==runId) return; t.textContent=W[k];
    if(car) [...$("lights").children].forEach((l,j)=>{ l.className = k===2 ? "g" : j<=k ? "r" : ""; }); t.classList.remove("pop"); void t.offsetWidth; t.classList.add("pop");
    if(k===2){ sfx.beep(true); if(car) sfx.vroom(); else if(theme==="horse") sfx.bell(); else sfx.shot(); if(window.MUSIC) MUSIC.race(); trackMode("sprint",700); setTimeout(()=>{ if(id===runId) done(); },CD_GO); } else { sfx.beep(false); $("trk").classList.toggle("getset",k===1); k++; setTimeout(step,CD_STEP); }
  })();
}
// Types come from the level's mix (shuffled), are swapped where a word can't take its type,
// then the questions are reordered so the same kind of task never comes twice in a row.
const FAM = {lsDe:"mc", lsEn:"ls", lsType:"write", lsGap:"gap", vTf:"tf", vMc:"mc", vRow:"row", vGap:"gap", vGapType:"gap", vType:"write", tf:"tf", mcEnDe:"mc", mcDeEn:"mc", cloze:"gap", clozeType:"gap", type:"write", scramble:"scr", opp:"opp", wf:"wf"};
const LTYPES={easy:["lsDe","lsEn","lsDe","lsEn","lsDe","lsEn"], normal:["lsEn","lsDe","lsType","lsEn","lsType","lsDe","lsGap"], hard:["lsType","lsGap","lsType","lsEn","lsGap","lsType"]};
const curTypes = () => topic==="listen" ? LTYPES[lvl] : L.types;
function assignTypes(words){
  const T=curTypes(), bag=shuffle(words.map((_,k)=>T[k%T.length])), qs2=words.map((w,k)=>({w,t:bag[k]}));
  qs2.forEach((q,k)=>{
    if(q.w.x){ q.t=/^opp:/.test(q.w.x)?"opp":"wf"; return; }
    if(okT(q.w,q.t)) return;
    const j=qs2.findIndex((o,m)=>m!==k && !o.w.x && okT(q.w,o.t) && okT(o.w,q.t));
    if(j>=0){ const t=qs2[j].t; qs2[j].t=q.t; q.t=t; } else q.t = topic==="listen" ? (L===LV.hard && typable(q.w) ? "lsType" : L===LV.easy ? "lsDe" : "lsEn") : (L===LV.hard && typable(q.w)) ? "type" : (L===LV.hard ? "mcDeEn" : "mcEnDe");
  });
  return mixQs(qs2);
}
function mixQs(list){
  const pool=shuffle(list), out=[];
  while(pool.length){
    const last=out.length ? out[out.length-1].t : null, lf=last ? FAM[last] : null, cnt={};
    pool.forEach(q=>{ cnt[FAM[q.t]]=(cnt[FAM[q.t]]||0)+1; });
    let cand=pool.filter(q=>FAM[q.t]!==lf); if(!cand.length) cand=pool.filter(q=>q.t!==last); if(!cand.length) cand=pool;
    const best=Math.max(...cand.map(q=>cnt[FAM[q.t]])), top=cand.filter(q=>cnt[FAM[q.t]]===best), pick=top[Math.floor(Math.random()*top.length)];
    out.push(pick); pool.splice(pool.indexOf(pick),1);
  }
  return out;
}
function altType(w){ const prev=qs.find(x=>x.w===w).t; if(w.verb){ const p=VTYPES[lvl].filter(t=>t!==prev && okV(w,t)); return shuffle(p)[0] || prev; } const pool=[...curTypes(), ...(w.x && topic!=="listen" ? [/^opp:/.test(w.x)?"opp":"wf"] : [])].filter(t=>t!==prev && okT(w,t)); return shuffle(pool)[0] || prev; }
let lastStreak=0;
function renderStreak(){
  const n=streak, lv = n>=10?3 : n>=5?2 : n>=2?1 : 0, bonus=Math.min(Math.max(n-1,0),5), el=$("streak");
  const lab = n<2 ? "streak" : n>=10 ? "unstoppable!" : n>=6 ? "max bonus!" : "in a row";
  el.className = "stk lv"+lv+(n>lastStreak ? " up" : "")+(n===0 && lastStreak>=2 ? " out" : "");
  el.innerHTML = '<svg class="flm" viewBox="0 0 24 30" aria-hidden="true"><path class="fo" d="M12 1c1.5 5.5 9 8.5 9 17a9 9 0 0 1-18 0c0-4.5 2.5-7 4-10.5 1 3 2.2 4 3.4 4.4C10 8 10.5 4.2 12 1z"/><path class="fi" d="M12.5 13c.8 3.4 4.5 4.6 4.5 8.6a5 5 0 0 1-10 0c0-2.4 1.3-3.8 2.2-5.6.5 1.2 1.2 1.8 2 2 .1-1.8.3-3.4 1.3-5z"/></svg>'
    + '<b class="n">'+n+'</b><span class="sm"><small>'+lab+'</small><span class="seg">'+[1,2,3,4,5].map(k=>'<i'+(k<=bonus?' class="on"':'')+'></i>').join("")+'</span></span><em>'+(bonus?"+"+bonus*20:"")+'</em>';
  el.setAttribute("aria-label", n+" in a row"+(bonus ? ", bonus "+bonus*20+" points" : ""));
  lastStreak=n;
  $("card").classList.toggle("hot", n>=3); $("card").classList.toggle("fire", n>=6);
  document.body.classList.toggle("onfire", n>=6);
  const lit=!$("trk").classList.contains("fire") && n>=5; $("trk").classList.toggle("fire", n>=5); if(lit && theme==="car") sfx.turbo();   // car: the engine roars when the flames come
}
function renderGoal(){
  const t=tierOf(score); let nx=TIERS[t+1]; if(nx && nx.gm && !gmOpen()) nx=null;
  const gm=k=>`<i class="gm">${medalSVG(k)}</i>`;
  if(!nx){ if($("goalt").dataset.k!=="max"){ $("goalt").dataset.k="max"; $("goalt").innerHTML=gm(t)+(t>=5?"Grandmaster!":"Diamond reached!"); } $("goalb").style.width="100%"; return; }
  const lo=t<0?0:TIERS[t].at; if($("goalt").dataset.k!==String(t+1)){ $("goalt").dataset.k=t+1; $("goalt").innerHTML=gm(t+1)+"Next: "+nx.n+" · "+nx.at+(nx.gm?" · no mistakes!":""); } $("goalb").style.width=Math.min(100,(score-lo)/(nx.at-lo)*100)+"%";
}
function renderTop(){
  const p=$("pts"); if(+p.dataset.v!==score){ tween(p,score,500); p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); }
  $("combo").textContent = Math.min(i+1,qs.length)+"/"+qs.length; $("progf").style.width = Math.min(100, i/(qs.length||1)*100)+"%"; renderStreak(); renderGoal();
}

/* ==== js/22-verbs.js ==== */
// ----- irregular verbs: each question asks one form (2nd or 3rd) of one verb -----
function verbQs(list){
  const words=list.map((v,k)=>{ const f = vform==="both" ? (k%2 ? "pp" : "past") : vform;
    return {verb:v, f, en:v.inf+" – "+v.past+(v.pp?" – "+v.pp:""), de:v.de, em:f==="past"?"⏮️":"✅", b:0, ex:"", x:""}; });
  const T=VTYPES[lvl], bag=shuffle(words.map((_,k)=>T[k%T.length])), qs2=words.map((w,k)=>({w,t:bag[k]}));
  qs2.forEach((q,k)=>{ if(okV(q.w,q.t)) return;
    const j=qs2.findIndex((o,m)=>m!==k && okV(q.w,o.t) && okV(o.w,q.t));
    if(j>=0){ const t=qs2[j].t; qs2[j].t=q.t; q.t=t; } else q.t = lvl==="hard" ? "vType" : "vMc"; });
  return mixQs(qs2);
}
const okV = (w,t) => t==="vGap"||t==="vGapType" ? !!(w.f==="past" ? w.verb.sp : w.verb.spp) : t==="vRow" ? (vform==="both" && !!w.verb.pp) : true;
function regular(v){ if(v.inf==="lie"||v.inf==="hang") return ""; const b=v.inf.split(" "), x=b[0]; b[0] = /e$/.test(x) ? x+"d" : /[^aeiou]y$/.test(x) ? x.slice(0,-1)+"ied" : x+"ed"; return b.join(" "); }
function buildVerb(q){
  const w=q.w, v=w.verb, past=q.w.f==="past", right=past ? v.past : v.pp, label=past?"simple past":"3rd form";
  const others=shuffle(VERBS.filter(o=>o!==v && (past || o.pp)).map(o=>past?o.past:o.pp));
  const wrongs=[...new Set([regular(v), past?v.pp:v.past, v.inf, ...others].filter(x=>x && x!==right && !right.split("/").includes(x)))];
  const sent=(past?v.sp:v.spp)||"", m=sent.match(/\{([^}]*)\}$/), gapAns=m?m[1]:right, gapQ=sent.replace(/\{[^}]*\}$/,"");
  switch(q.t){
    case "vTf": { const real=Math.random()<.5, shown=real?right:wrongs[Math.random()<.5?0:1]||wrongs[0];
      return {dir:"Is this the "+label+"?", q:"(to) "+v.inf+" → "+shown, kind:"mc", two:true, opts:["True","False"], correct:real?"True":"False", reveal:"(to) "+v.inf+" → "+right}; }
    case "vMc": return {dir:"What is the "+label+" of “"+v.inf+"”?", q:"(to) "+v.inf+" ("+v.de+")", kind:"mc", opts:shuffle([right, ...wrongs.slice(0,3)]), correct:right};
    case "vGap": return {dir:"Which form fits?", q:gapQ, kind:"mc", opts:shuffle([gapAns, ...[...new Set([regular(v), past?v.pp:v.past, v.inf, ...others])].filter(x=>x && x!==gapAns && x!==right && !right.split("/").includes(x)).slice(0,3)]), correct:gapAns, long:true, em:"🧩"};
    case "vGapType": return {dir:"Type the right form of the verb", q:gapQ, kind:"type", answer:gapAns, long:true, em:"✍️"};
    case "vType": return {dir:"Type the "+label+" of “"+v.inf+"” ("+v.de+")", q:"(to) "+v.inf+" → ___", kind:"type", answer:right.split("/")[0], alt:right.split("/").slice(1)};
    case "vRow": { const row=(a,b)=>v.inf+" – "+a+" – "+b, ok=row(v.past,v.pp), r=regular(v)||v.past.split(" ")[0]+"ed";
      const opts=[...new Set([ok, row(v.pp,v.past), row(r,r), row(v.past,r), row(r,v.pp), row(v.past,v.past), row(v.pp,v.pp)])].filter(x=>x!==ok);
      return {dir:"Which line is correct?", q:"(to) "+v.inf+" ("+v.de+")", kind:"mc", opts:shuffle([ok,...opts.slice(0,3)]), correct:ok, em:"🔁"}; }
  }
}

/* ==== js/23-listen-and-race.js ==== */
// ===== Listen & spell: the iPad reads English words and sentences aloud (built-in voice, works offline) =====
let VOICE=null, VOICES=[];
function canSpeak(){ return typeof window!=="undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window; }   // v1.0: a function, so the start page can ask before this line (crashed when Listen & spell was the last choice)
// German iPads read English with a German voice unless we pick an English voice ourselves.
const GOOD=/Daniel|Kate|Serena|Arthur|Martha|Oliver|Stephanie|Jamie|Google UK|Samantha|Karen|Moira|Tessa|Rishi|Aaron|Nicky|Fred/i;
function pickVoice(){ try{ const vs=speechSynthesis.getVoices()||[]; VOICES=vs.filter(v=>/^en[-_]/i.test(v.lang)).sort((a,b)=>(/en[-_]GB/i.test(b.lang)-/en[-_]GB/i.test(a.lang)) || (GOOD.test(b.name)-GOOD.test(a.name)) || (/enhanced|premium|erweitert/i.test(b.name)-/enhanced|premium|erweitert/i.test(a.name)));
  const want=store("vs6_voice"); VOICE = VOICES.find(v=>v.voiceURI===want) || VOICES[0] || null; renderVoice(); }catch(e){} }
if(canSpeak()){ try{ pickVoice(); speechSynthesis.onvoiceschanged=pickVoice; let n=0; const iv=setInterval(()=>{ if(VOICES.length || ++n>20){ clearInterval(iv); } else pickVoice(); },400); }catch(e){} }
function say(text,slow){ if(!canSpeak()||!text) return; try{ if(!VOICE) pickVoice(); speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang=VOICE?VOICE.lang:"en-GB"; if(VOICE) u.voice=VOICE; u.rate=slow?.5:.88; u.pitch=1; speechSynthesis.speak(u); }catch(e){} }
function renderVoice(){ const box=document.getElementById("voicebox"); if(!box) return; const sel=$("voicesel"), info=$("voiceinfo");
  if(!canSpeak()){ info.textContent="This device can’t read words aloud."; info.className="hint bad"; sel.hidden=true; return; }
  if(!VOICES.length){ info.innerHTML=""; info.className="hint bad"; info.append("No English voice found on this iPad. Ask your teacher, or install one: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Englisch → e.g. “Daniel” (UK). Then reload this page."); sel.hidden=true; return; }
  sel.hidden=false; sel.innerHTML=""; VOICES.forEach(v=>{ const o=document.createElement("option"); o.value=v.voiceURI; o.textContent=v.name+" ("+v.lang.replace("_","-")+")"; if(VOICE&&v.voiceURI===VOICE.voiceURI) o.selected=true; sel.appendChild(o); });
  info.className="hint"; info.textContent="English voice: "+(VOICE?VOICE.name:"–")+". Tap “Test” to hear it."; }
function primeSpeech(){ if(!canSpeak()) return; try{ const u=new SpeechSynthesisUtterance(" "); u.volume=0; speechSynthesis.speak(u); }catch(e){} }
function sayText(w){ return disp(w.en).split("/")[0].replace(/\bsb\./g,"somebody").replace(/\bsth\./g,"something").replace(/…|\.\.\./g," ").replace(/[()]/g,"").replace(/\s+/g," ").trim(); }
function misspell(s){ const low=s.toLowerCase(); if(!/^[a-z]{4,}$/.test(low)) return "";
  const tries=[], V="aeiou";
  for(let k=1;k<low.length-1;k++){ tries.push(low.slice(0,k)+low[k+1]+low[k]+low.slice(k+2)); tries.push(low.slice(0,k)+low.slice(k+1)); if(!V.includes(low[k])) tries.push(low.slice(0,k)+low[k]+low.slice(k)); else tries.push(low.slice(0,k)+V[(V.indexOf(low[k])+1)%5]+low.slice(k+1)); }
  const ok=shuffle(tries).find(t=>t!==low && !ALLEN.has(t)); return ok||""; }
function buildListen(q){
  const w=q.w, sp=sayText(w), ans=disp(w.en).replace(/\s+(sth|sb)\.?$/,""), shown=disp(w.en).split("/")[0].trim();
  const same=shuffle(WORDS.filter(x=>x!==w && x.b===w.b && x.en!==w.en && x.de!==w.de && !x.x)), all=[...same, ...shuffle(WORDS.filter(x=>x!==w && x.b!==w.b && x.en!==w.en && x.de!==w.de && !x.x))];
  const uniq=(arr,f,first)=>{ const seen=new Set([first]); return arr.filter(x=>{ const v=f(x); if(seen.has(v)) return false; seen.add(v); return true; }); };
  switch(q.t){
    case "lsDe": return {dir:"Listen. What does it mean?", q:"", say:sp, kind:"mc", opts:shuffle([w.de,...uniq(all,x=>x.de,w.de).slice(0,L.opts-1).map(x=>x.de)]), correct:w.de, reveal:shown+" = "+w.de, em:"🎧"};
    case "lsEn": { const near=all.filter(x=>Math.abs(disp(x.en).length-shown.length)<=3 && /^[a-zA-Z' -]+$/.test(disp(x.en).split("/")[0].trim())).sort((a,b)=>(b.en[0]===w.en[0])-(a.en[0]===w.en[0]));
      const ms=misspell(shown), others=uniq(near.length>=3?near:all,x=>disp(x.en).split("/")[0].trim(),shown).slice(0,ms?2:3).map(x=>disp(x.en).split("/")[0].trim());
      return {dir:"Listen. Which word do you hear?", q:"", say:sp, kind:"mc", opts:shuffle([shown,...(ms?[ms]:[]),...others]), correct:shown, reveal:shown+" = "+w.de, em:"🎧"}; }
    case "lsType": return {dir:"Listen and write the word"+(lvl!=="hard"?" ("+w.de+")":""), q:"", say:sp, kind:"type", answer:ans, em:"🎧"};
    case "lsGap": return {dir:"Listen and write the missing word", q:w.ex, say:w.ex.replace("___",ans), kind:"type", answer:ans, long:true, em:"🎧"};
  }
}
function speakerUI(){
  const box=document.createElement("span"); box.className="lsbtns"+(cur.q?" small":"");
  const a=document.createElement("button"), b=document.createElement("button");
  a.type=b.type="button"; a.className="lsplay"; a.innerHTML="🔊<small>Play</small>"; a.setAttribute("aria-label","Play again");
  b.className="lsslow"; b.innerHTML="🐢<small>Slow</small>"; b.setAttribute("aria-label","Play slowly");
  a.onclick=e=>{ e.stopPropagation(); say(cur.say); a.classList.remove("ping"); void a.offsetWidth; a.classList.add("ping"); };
  b.onclick=e=>{ e.stopPropagation(); say(cur.say,true); };
  box.append(a,b); $("q").appendChild(box); setTimeout(()=>{ if(cur && cur.say) a.click(); },380); }
function build(q){
  if(q.w.verb) return buildVerb(q);
  if(/^ls/.test(q.t)) return buildListen(q);
  const w=q.w, uniq=(arr,f)=>{ const seen=new Set([f(w)]); return arr.filter(x=>{ const v=f(x); if(seen.has(v)) return false; seen.add(v); return true; }); };
  const same=shuffle(WORDS.filter(x=>x!==w && x.b===w.b && x.en!==w.en && x.de!==w.de && !(window.SIM&&SIM(x,w)))), all=[...same, ...shuffle(WORDS.filter(x=>x!==w && x.b!==w.b && x.en!==w.en && x.de!==w.de && !(window.SIM&&SIM(x,w))))];
  const ans=disp(w.en).replace(/\s+(sth|sb)\.?$/,"");
  switch(q.t){
    case "mcEnDe": return {dir:"What does it mean in German?", q:disp(w.en), kind:"mc", opts:shuffle([w.de,...uniq(all,x=>x.de).slice(0,L.opts-1).map(x=>x.de)]), correct:w.de};
    case "mcDeEn": return {dir:"Which English word fits?", q:w.de, kind:"mc", opts:shuffle([w.en,...uniq(all,x=>x.en).slice(0,3).map(x=>x.en)]), correct:w.en};
    case "cloze":  return {dir:"Which word is missing?", q:w.ex, kind:"mc", opts:shuffle([disp(w.en),...uniq(same.length>=3?same:all,x=>disp(x.en)).slice(0,3).map(x=>disp(x.en))]), correct:disp(w.en), long:true, em:"🧩"};
    case "clozeType": return {dir:"Type the missing word (German: "+w.de+")", q:w.ex, kind:"type", answer:ans, long:true, em:"✍️"};
    case "tf": { const real=Math.random()<.5, de=real?w.de:same[0].de; return {dir:"Is this translation correct?", q:disp(w.en)+" = "+de, kind:"mc", two:true, opts:["True","False"], correct:real?"True":"False", reveal:disp(w.en)+" = "+w.de}; }
    case "type": return {dir:"Write the English word", q:w.de, kind:"type", answer:w.en};
    case "scramble": { const n=norm(w.en); let s=n; for(let k=0;k<9 && s===n;k++) s=shuffle(n.split("")).join(""); return {dir:"Unscramble the letters (German: "+w.de+")", q:s, kind:"type", answer:w.en, tiles:true}; }
    case "opp": return {dir:"Type the opposite", q:w.en+" ↔ ?", kind:"type", answer:w.x.slice(4), em:"↔️"};
    case "wf": return {dir:"Word formation: type the noun", q:"(to) "+w.x.slice(3)+" → ___", kind:"type", answer:w.en, em:"🧱"};
  }
}
function next(){
  sheetClose();
  if(i>=qs.length){ if(!retried && missed.length){ retried=true; retryAt=i; window.MISS_REST=missed.slice(8); missed=missed.slice(0,8); qs=qs.concat(mixQs(missed.map(w=>({w,t:altType(w),retry:true})))); } else return finish(); }
  if(i===revAt && !broke && !retried){ broke=true; return interlude("review"); }
  if(i===retryAt && !retryShown){ retryShown=true; return interlude("retry"); }
  locked=false; const q=qs[i]; cur=build(q); secs=SECS[q.t]*L.time; renderTop();
  const rev=q.w.b<unit, card=$("card");
  card.hidden=false; card.classList.remove("fok","fbad","enter"); void card.offsetWidth; card.classList.add("enter");
  $("tag").textContent = q.retry ? "Second chance" : q.w.verb ? "Irregular verbs · "+(q.w.f==="past"?"Simple past":"3rd form") : tricky ? "Tricky word · Unit "+q.w.b : rev ? "Review: Unit "+q.w.b : "Unit "+q.w.b; $("tag").className = "tag"+((rev||q.retry)?" rev":"");
  const trk=$("trk"), hrd=$("hurdle"); trk.classList.toggle("nap", false); hrd.className="hurdle";
  if(rev && !q.retry){ trk.style.setProperty("--hd", Math.min(1,dist/goalN)); void hrd.offsetWidth; hrd.className="hurdle on"; }
  buddyNext();
  $("em").textContent = cur.em || q.w.em || ""; $("em").classList.remove("pop"); void $("em").offsetWidth; $("em").classList.add("pop");
  const deHint=taskHead($("dir"),cur.dir); $("q").textContent=cur.q; $("q").className=(cur.long||cur.q.length>26?"long":"")+(cur.tiles?" tiles":""); if(cur.say) speakerUI();
  if(deHint){ const sm=document.createElement("small"); sm.className="qde"; sm.textContent="("+deHint+")"; $("q").append(" ",sm); }
  $("msg").textContent=""; $("ans").innerHTML=""; setKb(COARSE && cur.kind==="type");
  if(cur.kind==="mc"){
    const box=document.createElement("div"); box.className="opts"+(cur.two?" two":"");
    cur.opts.forEach((o,k) => { const b=document.createElement("button"); b.textContent=o; b.dataset.k="ABCDE"[k]; b.style.setProperty("--i",k); b.onclick=()=>answer(b,o===cur.correct,cur.reveal||cur.correct); box.appendChild(b); });
    $("ans").appendChild(box);
  } else {
    const n=norm(cur.answer), box=document.createElement("div"); box.className="type";
    box.innerHTML='<div class="pat"></div><input autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="English word"><button class="primary" style="margin:0">Check</button>';
    box.querySelector(".pat").textContent = (cur.tiles || !L.hint) ? n.length+" letters" : n.split("").map((c,k)=>k===0?c.toUpperCase():"_").join(" ");
    const inp=box.querySelector("input"), btn=box.querySelector("button");
    const n2=norm2(cur.answer), alts=(cur.alt||[]).map(norm), check=()=>{ if(!inp.value.trim()){ inp.classList.remove("v4shake"); void inp.offsetWidth; inp.classList.add("v4shake"); inp.focus(); return; } const t=norm(/\b(sth|sb)\b/.test(String(cur.answer))&&window.STRIPFILL?STRIPFILL(inp.value):inp.value), exact=t===n||t===n2||alts.includes(t), near=!exact && L.typo && n.length>=5 && lev(t,n)<=1; answer(inp, exact||near, cur.answer, false, near); };
    btn.onclick=check; inp.onkeydown=e=>{ if(e.key==="Enter") check(); }; if(COARSE) inp.addEventListener("focus",()=>setTimeout(()=>window.scrollTo(0,0),350));
    $("ans").appendChild(box);
    // v1.0.33: pairs and sentence order replace this field at once; the keyboard must not come up for them
    if(cur.kind==="type"){ if(window.VK) VK.show(inp,check); setTimeout(()=>inp.focus({preventScroll:true}),60); }
  }
  t0=performance.now(); tick();
}
function interlude(kind){
  setKb(false); sheetClose(); cancelAnimationFrame(raf); $("card").hidden=true; $("msg").textContent=""; $("hurdle").className="hurdle"; $("trk").classList.toggle("nap", false); $("fill").style.transform="scaleX(1)"; $("fill").classList.remove("low");
  $("ans").innerHTML = kind==="retry"
    ? '<div class="brk"><div class="em" aria-hidden="true">🔄</div><b>Second chance!</b><p>'+fillT(TH().nap)+' Catch up now! Here are the words you missed. Mistakes cost no points in this round, and correct answers give half points.</p><button class="primary">Go</button></div>'
    : '<div class="brk"><div class="em" aria-hidden="true">🔁</div><b>'+TH().obst+" ahead!"+'</b><p>Now come '+(qs.length-revAt)+' words from earlier units. Answer right to jump the '+TH().obst.toLowerCase()+'!</p><button class="primary">Continue</button></div>';
  $("ans").querySelector("button").onclick = () => next();
}
function tick(){
  if(paused){ raf=requestAnimationFrame(tick); return; }
  const left=Math.max(0,1-(performance.now()-t0)/(secs*1000));
  $("fill").style.transform="scaleX("+left+")"; $("fill").classList.toggle("low", left<.3);
  if(left<=0 && !locked){ answer(null,false,cur.reveal||cur.correct||cur.answer,true); return; }
  raf=requestAnimationFrame(tick);
}
function answer(el,ok,correct,timeout,near){
  if(locked) return; locked=true; if(window.VK) VK.hide(); cancelAnimationFrame(raf); const sc0=score;
  const q=qs[i], card=$("card"), trk=$("trk"), hrd=$("hurdle"), hOn=hrd.classList.contains("on"), leadB=leader();
  let quiet=false;
  if(ok){
    const before=tierOf(score), speed=Math.max(0,1-(performance.now()-t0)/(secs*1000)), old=score;
    if(!q.retry){ trickyMark(q.w,true); boxMark(q.w,true,cur&&cur.kind==="type"); } buddyPose("cheer");
    streak++; maxSt=Math.max(maxSt,streak); score += Math.round((BASE[q.t] + Math.round(speed*60) + Math.min(streak-1,5)*20)*(q.retry?.5:1)*L.mult);
    dist++; moveFox(); trackMode("sprint",900); sfx.ok(); if(theme==="car") sfx.swish(); else if(theme==="horse") sfx.gallop(); else sfx.step();
    if(hOn){ hrd.classList.add("pass"); trk.classList.add("jump"); setTimeout(()=>trk.classList.remove("jump"),700); sfx.jump(); }
    if(el){ el.classList.add("ok"); burst(el, streak>=5?18:12); flyPts(el, score-old); }
    card.classList.add("fok");
    $("msg").textContent = near ? "Correct! Watch the spelling: " + correct : ["Correct!","Great!","Yes!","Nice!","Spot on!"][Math.floor(Math.random()*5)];
    const after=tierOf(score); if(after>before){ quiet=true; medalPop(after); burst($("pts"),20); }
    else if([5,10].includes(streak)){ quiet=true; toast("🔥 "+streak+" in a row!"); }
    if([5,10,15,20].includes(streak)) crowdWave();
  } else {
    streak=0; buddyPose("sad"); if(!q.retry){ trickyMark(q.w,false); boxMark(q.w,false); } if(q.retry){ still.push([q.w.en, q.w.de]); } else { score=Math.max(0,score-L.pen); wrong.push([q.w.en, q.w.de]); missed.push(q.w); }
    trackMode("trip",1300); sfx.bad(); if(theme==="car") sfx.skid(); if(theme==="horse") sfx.neigh(); hitFx();
    if(hOn) hrd.classList.add("hit");
    if(el) el.classList.add("bad");
    if(cur.kind==="mc") [...$("ans").querySelectorAll("button")].forEach(b => { if(b.textContent===cur.correct) b.classList.add("ok"); });
    card.classList.add("fbad"); try{ navigator.vibrate && navigator.vibrate(120); }catch(e){}
    $("msg").textContent = (timeout ? "Time’s up. " : "Not quite. ") + "Correct: " + correct;
  }
  if(!q.retry && !(window.MPR&&MPR.on)){ const bo=ok?0:L.hare*.5, st=window.CONTRIVALS?0:1; oppD[0]=Math.min(goalN, oppD[0]+L.hare*st+bo); oppD[1]=Math.min(goalN, oppD[1]+Math.max(.3, L.hare+(Math.random()-.6)*.4)*st+bo); if(!ok){ trk.classList.add("rdash"); setTimeout(()=>trk.classList.remove("rdash"),900); } moveHare(); }
  const leadA=leader();
  if(!quiet && leadA!==leadB && leadA!=="tie" && dist+oppD[0]>=3) toast(leadA==="me" ? CHARS[me].em+" You take the lead!" : leadTag(leadA)+" takes the lead!");
  renderTop();
  $("ans").querySelectorAll("button,input").forEach(b => b.disabled=true);
  const id=runId, praise=["Great!","Nice!","Awesome!","Spot on!","Correct!"][Math.floor(Math.random()*5)];
  sheetOpen(ok, ok ? (near ? "Almost perfect!" : praise) : (timeout ? "Time’s up!" : "Not quite"),
    ok ? (near ? "Watch the spelling: "+correct : "+"+(score-sc0)+" points") : "Correct answer: "+correct,
    ()=>{ if(id===runId){ i++; next(); } }, ok ? 1200 : 2800);
}
// v1.0.16: the task line: a small line icon, a short name for the kind of task and the instruction as a quiet hint
const TKI={
  tr:'<path d="M4 6h9M8.5 4v2M6 6c.5 3 2.5 5.5 5 6.5M11 6c-.5 3-3 5.8-6.5 7"/><path d="M12.5 20l3.8-9 3.7 9M13.9 17h4.8"/>',
  tf:'<path d="M5 12.5l3.5 3.5L15 9"/><path d="M15 19l4-4m0 4l-4-4"/>',
  gap:'<path d="M3 15h4M17 15h4"/><rect x="9" y="11" width="6" height="7" rx="1.5"/>',
  mix:'<rect x="3" y="8" width="5" height="8" rx="1.3"/><rect x="9.5" y="5" width="5" height="8" rx="1.3"/><rect x="16" y="9" width="5" height="8" rx="1.3"/>',
  ord:'<path d="M4 7h7M4 12h11M4 17h16"/>',
  pair:'<path d="M9.5 14.5l5-5"/><path d="M11 6.5l1.6-1.6a3.6 3.6 0 015.1 5.1L16 11.6M13 17.5l-1.6 1.6a3.6 3.6 0 01-5.1-5.1L8 12.4"/>',
  pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
  ear:'<path d="M5 10v4h3l4 4V6L8 10z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/>',
  verb:'<path d="M4 7h10M4 12h7M4 17h10"/><path d="M16 10l3 3-3 3"/>'};
const TASKS=[
  [/^Listen/i,"ear","Listen"],
  [/^What does it mean in German/i,"tr","Translate","English → German"],
  [/^Which English word fits/i,"tr","Translate","German → English"],
  [/^Is this translation correct/i,"tf","True or false?","Is the translation right?"],
  [/^Is this the /i,"tf","True or false?"],
  [/^Unscramble the letters/i,"mix","Scrambled letters"],
  [/right order/i,"ord","Word order","Build the sentence"],
  [/^Find the pairs/i,"pair","Pairs","Match English and German"],
  [/^Which word is missing|^Which form fits|^Type the missing word/i,"gap","Fill the gap"],
  [/^Type the opposite/i,"pen","Opposite","Type the opposite word"],
  [/^Word formation/i,"pen","Word family","Type the noun"],
  [/^Write the English word/i,"pen","Spell it","Type the English word"],
  [/^What is the |^Type the |^Which line is correct/i,"verb","Verb forms"]];
function taskHead(el,dir){ const t=TASKS.find(x=>x[0].test(dir||""));
  // v1.0.16b: a German hint in brackets at the end goes into the speech bubble (small, in brackets after the word)
  const br=/\s*\(([^()]*)\)\s*$/.exec(dir||""), de=br ? br[1].replace(/^German:\s*/,"") : "", plain=br ? dir.slice(0,br.index) : (dir||"");
  if(!t){ el.textContent=plain; el.classList.remove("tkrow"); el.removeAttribute("aria-label"); el.removeAttribute("data-k"); return de; }
  const hint=t[2]==="Listen" ? plain.replace(/^Listen\.?\s*/,"") : t[3] || (t[2]==="Scrambled letters" ? "Put the letters in order" : plain);
  const tg=document.getElementById("tag"), tt=tg&&tg.textContent.trim();
  el.classList.add("tkrow"); el.dataset.k=t[1]; el.setAttribute("aria-label",t[2]+". "+hint);
  el.innerHTML='<span class="tkchip"><span class="tki" aria-hidden="true"><svg viewBox="0 0 24 24">'+TKI[t[1]]+'</svg></span><b class="tkn"></b></span><span class="tkh"></span><span class="tku"></span>';
  el.querySelector(".tkn").textContent=t[2]; el.querySelector(".tkh").textContent=hint; el.querySelector(".tku").textContent=tt||"";
  return de; }

// v1.0.37: at the finish 1st place cheers; 2nd and 3rd are out of breath for a moment ("spent"), then stand there smiling
function goalPose(won){ const t=$("trk"); t.classList.remove("nap","fire"); trackMode(won?"cheer":"rest"); if(!won){ t.classList.add("spent"); setTimeout(()=>t.classList.remove("spent"),1300); } }
function finish(){
  if(finishing) return; finishing=true; cancelAnimationFrame(raf); setKb(false); sheetClose(); const id=runId;
  $("card").hidden=true; $("ans").innerHTML=""; $("msg").textContent=""; $("hurdle").className="hurdle";
  const t=$("trk"); t.classList.remove("nap","fire"); const won=placeOf()===1; goalPose(won);
  // "Photo finish!" only when it was close: you and the nearest rival less than one step apart (iteration 18)
  const close=Math.abs(dist-Math.max(oppD[0]||0,oppD[1]||0))<1;
  if(close){ t.classList.add("photo"); document.body.classList.add("photo"); sfx.camera(); setTimeout(sfx.camera,180); }
  const over=()=>{ t.classList.remove("photo"); document.body.classList.remove("photo"); };
  if(close) setTimeout(over,1400); const sign=placeSign(document.body.classList.contains("norivals")&&!(window.MPR&&MPR.on)?0:placeOf(),close?620:140);   // "Race without rivals": no place, a star
  setTimeout(()=>{ over(); sign.remove(); if(id===runId) showEnd(); }, won?1650:2000);
}
// v1.0.42: a rosette with a number, cut from paper (finish, class podium)
const ROSE=["#4f7fd9","#e09a00","#8d9bb0","#b8622a"];
function roseSVG(n,cls){ const c=ROSE[n]||ROSE[0]; return `<svg class="${cls||"rose"}" viewBox="-18 -18 36 44" aria-hidden="true"><path d="M-9 8l-5 15 6-3 5 5 4-15zM9 8l5 15-6-3-5 5-4-15z" fill="${c}" stroke="#000" stroke-opacity=".12" stroke-width=".8"/><circle r="16" fill="${c}"/><circle r="12.4" fill="#fffdf6"/><text y="7.6" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="21" fill="#2b2233">${n||"★"}</text></svg>`; }
// v1.0.42: your place pops up where the questions were, until the result page comes ("Photo finish!" keeps you waiting a little longer)
function placeSign(p,wait){ const b=document.createElement("div"); b.id="finsign"; b.style.setProperty("--w",wait+"ms"); b.setAttribute("role","status");
  b.innerHTML=(p===1?'<i class="paprays"></i>':"")+roseSVG(p)+"<b></b>"; b.querySelector("b").textContent=!p?"Finished!":p===1?"You won!":p+(["","st","nd","rd"][p]||"th")+" place"; $("card").after(b); return b; }
function podiumSVG(place){
  const car=theme==="car", hor=theme==="horse", R=rivals();
  const runAt=(x,feet,id,cls)=>`<svg x="${x}" y="${feet-85}" width="80" height="92" viewBox="0 0 80 92" overflow="visible" class="${cls}">${charSVG(id)}</svg>`;
  const carAt=(x,top,svg,cls)=>`<svg x="${x}" y="${top-46}" width="80" height="50" viewBox="0 0 96 60" overflow="visible" class="${cls}">${svg}</svg>`;
  const horseAt=(x,top,svg,cls)=>`<svg x="${x-8}" y="${top-75}" width="96" height="78" viewBox="0 0 110 90" overflow="visible" class="${cls}">${svg}</svg>`;
  const draw=(id,x,top)=>{ const mine=id===me; if(mine && rideOn()) return `<svg x="${x-12}" y="${top-84}" width="104" height="87" viewBox="0 0 120 100" overflow="visible" class="ride">${rideSVG(EQ.ride,me)}</svg>`; return car ? carAt(x,top,charCar(id),mine?"fox car":"car rcar") : hor ? horseAt(x,top,horseSVG(id,!mine),mine?"fox horse":"rh") : runAt(x,top,id,mine?"fox":"opp"); };
  // order: me at my place, rivals fill the other places (the faster rival first)
  const order=[null,null,null]; order[place-1]=me; const rs=[[R[0],oppD[0]],[R[1],oppD[1]]].sort((a,b)=>b[1]-a[1]).map(a=>a[0]); let j=0; for(let k=0;k<3;k++) if(!order[k]) order[k]=rs[j++];
  const name=id=>id===me?"you":CHARS[id].name;
  return `<svg viewBox="0 -12 300 192" class="still" role="img" aria-label="1st: ${name(order[0])}, 2nd: ${name(order[1])}, 3rd: ${name(order[2])}">
  <rect x="110" y="86" width="80" height="94" rx="6" fill="#ffcc29"/><rect x="110" y="86" width="80" height="10" rx="5" fill="#ffe27a"/>
  <rect x="30" y="112" width="80" height="68" rx="6" fill="#c9d4e6"/><rect x="30" y="112" width="80" height="9" rx="4.5" fill="#eef3fa"/>
  <rect x="190" y="132" width="80" height="48" rx="6" fill="#e9a26c"/><rect x="190" y="132" width="80" height="8" rx="4" fill="#f6c39b"/>
  <g font-family="Nunito,sans-serif" font-weight="900" font-size="30" text-anchor="middle" fill="#1b2140" opacity=".75"><text x="150" y="146">1</text><text x="70" y="160">2</text><text x="230" y="170">3</text></g>
  ${draw(order[2],190,132)}${draw(order[1],30,112)}<g class="champ won happy">${draw(order[0],110,86)}</g></svg>`;
}
function showEnd(){
  show("end"); document.body.classList.remove("onfire"); trackMode(null);
  const done=retried ? retryAt : Math.min(i,qs.length), right=done-wrong.length, t=tierOf(score), place=placeOf(), won=place===1;
  $("who").textContent = (tricky ? "🧠 Tricky words · " : topic==="verbs" ? "🔁 "+VFORMS[vform].name+" · " : "")+LV[lvl].ico+" "+LV[lvl].name; $("acc").textContent = right+"/"+done; $("place").textContent = ["1st","2nd","3rd"][place-1];
  $("podium").innerHTML = podiumSVG(place);
  $("emedal").innerHTML = medalBig(t,"reveal");
  $("tier").textContent = t<0 ? "No medal yet" : TIERS[t].n+" medal!"; $("tier").classList.remove("pop"); void $("tier").offsetWidth; $("tier").classList.add("pop");
  if(t>=0) setTimeout(()=>{ try{ sfx.medal(); }catch(e){} }, 750);
  { const got=addCoins(Math.max(15,(score/({easy:110,normal:90,hard:70}[lvl]||100) + [0,4,8,14,22,35,120][t+1]) * (tricky?.5:1) * 3.3)); const cg=$("coinsgot"); cg.innerHTML=""; const s1=document.createElement("b"); s1.textContent="+"+got+" 🪙"; const db=dailyBonus(); const s2=document.createElement("span"); s2.textContent=" for this race · you have "+COINS.toLocaleString("en")+" coins"; cg.append(s1,s2);
    if(db){ const s3=document.createElement("span"); s3.className="daily"; s3.textContent="🎁 Daily bonus +"+db.coins+" · day "+db.day; cg.append(document.createElement("br"),s3); giftPop(db,2600); }
    cg.classList.remove("pop"); void cg.offsetWidth; cg.classList.add("pop");
    qEvent("race",{lvl, tier:t, place, right, maxSt, topic, tricky}); }
  $("total").dataset.v=0; tween($("total"),score,1400);
  $("sum").textContent = right + " of " + done + " correct" + "." + (retried ? " Second chance: " + (missed.length-still.length) + " of " + missed.length + " fixed." : "") + " You" + (dist>=goalN ? " reached the finish line" : " ran " + dist + " of " + goalN + " steps") + (won ? " and won the race!" : " and came "+["","2nd","3rd"][place-1]+".");
  const nx=TIERS[t+1], lo=t<0?0:TIERS[t].at;
  $("next").innerHTML = nx ? `${nx.at-score} points to ${nx.n}<i><b id="nb"></b></i>` : "You reached the highest medal!";
  if(nx) setTimeout(()=>{ const b=$("nb"); if(b) b.style.width=Math.max(4,(score-lo)/(nx.at-lo)*100)+"%"; },60);
  const list = retried ? still.concat((window.MISS_REST||[]).map(w=>[w.en,w.de])) : wrong; $("miss").innerHTML = list.length ? "<p>Words to practise again:</p>" : "<p>Perfect! Every word was right.</p>";
  list.forEach(([a,b]) => { const li=document.createElement("li"); li.innerHTML="<span></span><span></span>"; li.children[0].textContent=a; li.children[1].textContent=b; $("miss").appendChild(li); });
  const b=bests(); if(!tricky && !window.PRACT && (!b[lvl] || b[lvl].s<score)){ b[lvl]={s:score,t}; store(bestKey(),JSON.stringify(b)); }
  if(won) sfx.cheer();
  if(t>=0 || won) confetti(40+Math.max(t,0)*20);
}

/* ==== js/24-boot.js ==== */
// ----- runner choice, sound switch, first draw -----
["snd0","snd1","snd2"].forEach(id => $(id).onclick = () => { sndToggleAll(); sfx.ok(); });
sndUI();
document.querySelectorAll(".pickc").forEach(b => b.onclick = () => { theme=b.dataset.t; store("vs6_theme",theme); applyTheme(); show("start"); });
$("back").onclick = () => show("pick");
applyTheme();
pickFox();

/* ==== js/25-figure-data.js ==== */

/* ==== js/25b-front-figures.js ==== */
// v1.0.40: all six figures from the front drawn anew (menus, next to the question, shop, podium). Without clothes they are ready-made pictures (img/<x>b_<pose>.webp); with clothes or in gold
// front.js puts the figure together once, and from then on it is one finished picture. Made by drafts/puppe/spiel_vorn.sh.
// All sizes are pixels of the plain pictures (a figure is 220 high), counted from the middle of the face and the lower edge; a figure always has the same size, a hat sticks out.
(function(){
  const BOX={"fox":{"smile":[-108.83,-212,200,219.5],"point":[-126.5,-211.67,217.5,218.5],"think":[-108.83,-218.67,194.5,226],"shrug":[-132.5,-215,263.5,222],"wow":[-108.83,-212.67,200,220],"sad":[-114.83,-180,228.5,187.5],"wave":[-136.5,-215,229.5,222],"cheer":[-122.5,-211.67,243.5,218.5]},"hare":{"smile":[-68.17,-213.33,135,220.5],"point":[-119.5,-213,186,220],"think":[-104.83,-201,185,208.5],"shrug":[-116.5,-215.33,231.5,222.5],"wow":[-67.17,-214.33,133,221.5],"sad":[-89.17,-151.67,177,159],"wave":[-123.5,-215.33,197.5,222.5],"cheer":[-110.5,-213,219.5,220]},"panda":{"smile":[-89.5,-212.33,177.5,219.5],"point":[-132.5,-212,220.5,219],"think":[-104.83,-218.33,184.5,225.5],"shrug":[-130.5,-215,259.5,222],"wow":[-88.83,-212.67,176.5,220],"sad":[-93.17,-207,185,214.5],"wave":[-140.5,-215,234.5,222],"cheer":[-125.5,-212,249.5,219]},"cat":{"smile":[-87.5,-213.33,173.5,220.5],"point":[-136.5,-213,222.5,220],"think":[-100.17,-220,181,227.5],"shrug":[-132.5,-216.33,263.5,223.5],"wow":[-87.5,-214.33,173.5,221.5],"sad":[-116.83,-183.33,232.5,190.5],"wave":[-140.5,-216.33,228.5,223.5],"cheer":[-125.5,-213,249.5,220]},"frog":{"smile":[-89.83,-211.33,178.5,218.5],"point":[-134.5,-211,222.5,218],"think":[-95.5,-215.67,177.5,223],"shrug":[-134.5,-213,267.5,220],"wow":[-89.83,-211.33,178.5,218.5],"sad":[-89.83,-208.33,178.5,215.5],"wave":[-146.5,-213,237.5,220],"cheer":[-131.5,-211,261.5,218]},"penguin":{"smile":[-90.5,-211.67,180,219],"point":[-129.17,-211.33,218.5,218.5],"think":[-95.5,-211.33,185,218.5],"shrug":[-131.83,-211.33,262.5,218.5],"wow":[-90.5,-211.67,180,219],"sad":[-90.5,-208.67,180,216],"wave":[-111.17,-211.33,201.5,218.5],"cheer":[-114.17,-211.33,227,218.5]}}, PV='?v=1cc6266d', C={fox:"f",hare:"h",panda:"p",cat:"c",frog:"r",penguin:"g"}, NOPE=/^(phones)$/, F=v=>+v.toFixed(3);
  let lib=null;
  const load=()=>lib||(lib=new Promise((ok,no)=>{ const s=document.createElement("script"); s.src='front.js?v=8b808888'; s.onload=()=>ok(window.FRONTART); s.onerror=()=>{ s.remove(); lib=null; no(new Error("front.js")); }; document.head.appendChild(s); }));
  // ---- finished pictures: key = figure|pose|clothes|g, one for each size q (2 = as sharp as the plain pictures)
  const DONE={}, WAIT={}, LINE=[]; let busy=false, lastNew=0;
  const have=(k,q)=>DONE[k]&&DONE[k].q>=q?DONE[k]:null;
  const seen=e=>e.isConnected&&e.getBoundingClientRect().width>0;
  function get(k,q,el){ const d=have(k,q); if(d) return Promise.resolve(d); const w=WAIT[k]; if(w&&(w.q>=q||!w.on)){ w.q=Math.max(w.q,q); w.els.push(el); return w.p; }
    const j={k,q,els:[el]}; j.p=new Promise(ok=>j.ok=ok); WAIT[k]=j; LINE.push(j); lastNew=performance.now(); kick(0); return j.p; }
  function kick(ms){ if(busy) return; busy=true; setTimeout(step,ms); }
  // one after the other with a pause in between: first what can be seen, the other poses only when nobody has changed anything for a moment
  function step(){ for(let i=LINE.length-1;i>=0;i--) if(!LINE[i].els.some(e=>e.isConnected)){ const j=LINE.splice(i,1)[0]; if(WAIT[j.k]===j) delete WAIT[j.k]; j.ok(null); }
    if(!LINE.length){ busy=false; return; } let i=LINE.findIndex(j=>j.els.some(seen)); const quick=i>=0; if(!quick){ if(performance.now()-lastNew<600){ setTimeout(step,200); return; } i=0; }
    const j=LINE.splice(i,1)[0], next=()=>{ if(WAIT[j.k]===j) delete WAIT[j.k]; setTimeout(step,quick?16:90); }; j.on=true;
    make(j).then(v=>{ keep(j.k,v); j.ok(v); next(); },()=>{ j.ok(null); next(); }); }
  function make({k,q}){ const [id,pose,wear,g]=k.split("|"), w={}; wear.split("+").forEach(n=>{ if(n) w[OSLOT[n]]=n; });
    return stored(k,q).then(s=>s||load().then(art=>{ const A=art(id), o={wear:w,gold:!!g}, rest=()=>new Promise(r=>setTimeout(r,30)); return A.KLEID.load(Object.values(w)).then(rest).then(()=>{ o.drawn=A.VORN.first(pose,q,o); return rest(); }).then(()=>{ const p=A.VORN.cropped(pose,q,o), v={q,x:F(p.x),y:F(p.y),w:F(p.c.width/q),h:F(p.c.height/q)};
      return new Promise((ok,no)=>p.c.toBlob(b=>{ A.free(); p.c.width=p.c.height=0; if(!b) return no(0); store(k,v,b); show(v,b).then(ok,no); },"image/png")); }); })); }
  const show=(v,b)=>new Promise((ok,no)=>{ v.url=URL.createObjectURL(b); const im=new Image(); im.onload=()=>ok(v); im.onerror=no; im.src=v.url; });
  // finished pictures stay on the device, so the next time the game opens there is nothing to put together (without this storage it still works, just anew each time)
  const VER='vs-front-1cc6266d8b808888', shelf=(()=>{ try{ return caches.open(VER).then(c=>{ caches.keys().then(K=>K.forEach(n=>{ if(n.startsWith("vs-front-")&&n!==VER) caches.delete(n); })); c.keys().then(K=>K.slice(0,Math.max(0,K.length-60)).forEach(r=>c.delete(r))); return c; }).catch(()=>null); }catch(e){ return Promise.resolve(null); } })();
  const at=(k,q)=>"front-picture/"+encodeURIComponent(k)+"/"+q;
  const stored=(k,q)=>shelf.then(c=>c&&c.match(at(k,q))).then(r=>r?r.blob().then(b=>show(JSON.parse(r.headers.get("x-at")),b)):null).catch(()=>null);
  function store(k,v,b){ const {q,x,y,w,h}=v; shelf.then(c=>c&&c.put(at(k,q),new Response(b,{headers:{"content-type":"image/png","x-at":JSON.stringify({q,x,y,w,h})}}))).catch(()=>{}); }
  // not more than 80 finished pictures; the oldest that nobody shows goes first
  function keep(k,v){ const o=DONE[k]; delete DONE[k]; DONE[k]=v; if(o) setTimeout(()=>drop(o),4000); const K=Object.keys(DONE); if(K.length>80) for(const n of K.slice(0,20)) if(!document.querySelector(`image[href="${DONE[n].url}"]`)){ const d=DONE[n]; delete DONE[n]; drop(d); break; } }
  const drop=d=>{ if(!document.querySelector(`image[href="${d.url}"]`)) URL.revokeObjectURL(d.url); };
  // ---- the figure as text for a drawing; look() fills it in before it is painted
  const list=w=>[...new Set((w||[]).filter(n=>OSLOT[n]&&!NOPE.test(n)))].sort().join("+");
  // cx = middle, bottom = lower edge, the plain figure is as large as maxH x maxW allows; gold: 1 mine, 2 somebody else's
  function tag(id,pose,wear,gold,cx,bottom,maxH,maxW){ const P=BOX[id], b=P[pose]||P.smile, m=P.smile, s=Math.min(maxH/m[3],maxW/m[2]), w=list(wear), at=[cx-(m[0]+m[2]/2)*s,bottom-(m[1]+m[3])*s,s];
    const pic=`href="img/${C[id]}b_${P[pose]?pose:"smile"}.webp${PV}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}"`; if(!asked){ asked=true; Promise.resolve().then(look); }
    return `<g class="ncg" data-at="${at.map(F).join()},${F(cx)},${F(bottom)}" transform="translate(${F(at[0])} ${F(at[1])}) scale(${F(s)})">${w?`<image class="ncu" ${pic}/>`:""}<image class="nc${w?" ncd":""}" data-fr="${id}|${P[pose]?pose:"smile"}|${w}"${gold?` data-gold="${gold}"`:""} ${pic}/></g>`; }
  let asked=false;
  function look(){ asked=false; document.querySelectorAll("image[data-fr]:not([data-ok])").forEach(e=>{ e.setAttribute("data-ok","1"); if(e.getAttribute("data-fr").endsWith("|")) return; if(golden(e)) return; fill(e,false); }); }
  // these are painted in gold by js/90 (fill with gold = true); the figures of the picker need both, the gold fades in over the plain one
  const golden=e=>!!(e.closest(".goldpv")||e.getAttribute("data-gold")==="2"||(e.getAttribute("data-gold")==="1"&&window.GOLDON&&GOLDON()&&!e.closest(".ppc-i")));
  const sharp=e=>{ if(e.closest(".ppc-i,#goldcel,.pd")) return 2; if(e.closest("#buddy")) return 1.5; const r=e.getBoundingClientRect().height*(window.devicePixelRatio||1)/(+e.getAttribute("height")||220); return !r||r<=1.05?1:r<=1.6?1.5:2; };
  // the finished picture for an element: {url,x,y,w,h}; null when the element is gone or it could not be made
  const picture=(e,gold)=>{ const k=e.getAttribute("data-fr")+(gold?"|g":"|"); return get(k,sharp(e),e); };
  function set(e,v){ e.setAttribute("href",v.url); e.setAttribute("x",v.x); e.setAttribute("y",v.y); e.setAttribute("width",v.w); e.setAttribute("height",v.h); fit(e,v); }
  function fill(e,gold){ const w=e.getAttribute("data-fr")+(gold?"|g":"|"); e.setAttribute("data-want",w); const d=have(w,sharp(e)); if(d){ set(e,d); return Promise.resolve(d.url); }
    return picture(e,gold).then(v=>{ if(!v||e.getAttribute("data-want")!==w) return null; set(e,v); return v.url; }); }
  // back to the figure without gold
  function plain(e){ const [id,pose,w]=e.getAttribute("data-fr").split("|"); if(w) return fill(e,false); e.removeAttribute("data-want"); const b=BOX[id][pose]; set(e,{url:"img/"+C[id]+"b_"+pose+".webp"+PV,x:b[0],y:b[1],w:b[2],h:b[3]}); }
  // where the drawing is cut at its edge (shop, small tiles) the whole figure gets a little smaller until the hat fits in
  function fit(e,v){ const g=e.parentNode, sv=e.ownerSVGElement; if(!sv||!g.dataset.at||getComputedStyle(sv).overflow!=="hidden") return; const B=sv.viewBox.baseVal; if(!B||!B.width) return;
    const [x,y,s,cx,bt]=g.dataset.at.split(",").map(Number), w=v.w*s, f=Math.min(1,(bt-B.y-.6)/(bt-(y+v.y*s)),(B.width-.8)/w), l=cx+(x+v.x*s-cx)*f, go=Math.max(0,B.x+.4-l)+Math.min(0,B.x+B.width-.4-l-w*f);   // go: a little to the side, so nothing is cut
    g.setAttribute("transform",`translate(${F(cx+(x-cx)*f+go)} ${F(bt+(y-bt)*f)}) scale(${F(s*f)})`); }
  // address of a plain picture, for an <img>
  const src=(id,pose)=>"img/"+(C[id]||"f")+"b_"+(pose||"smile")+".webp"+PV;
  window.FRONT={tag,src,fill,picture,plain,look,BOX,DONE,LINE};
})();

/* ==== js/26-paper-characters.js ==== */
// ===== Paper characters for the menus =====
(function(){
  const V=document.documentElement.dataset.imgv||"1";
  function worn(id){ if(window.BUSTWHO) return BUSTWHO.wear||[]; if(HAT_OVR!==null) return HAT_OVR?[HAT_OVR]:[]; if(id!==me) return []; return ["neck","hat","face"].map(sl=>EQ[sl]).filter(k=>k&&OWN.has("hat:"+k)); }
  // v1.0.30: window.BUSTWHO={wear,gold} draws the next bust as another player's (podium of the friend race)
  // the drawn figures (js/25b): FXPOSE = which picture belongs to which pose
  const FXPOSE={stand:"smile",point:"point",think:"think",shrug:"shrug",wow:"wow",sad:"sad",wave0:"wave",wave1:"wave",cheer0:"cheer",cheer1:"wave",sit:"smile",rstand:"smile"}, NEWC={fox:"f",hare:"h",panda:"p",frog:"r",cat:"c",penguin:"g"};
  // a figure from the front, the plain one fitted inside maxW x maxH, standing on "bottom", its middle on cx; clothes stick out. "full": the running picture (js/30b)
  function felix(id,pose,cx,bottom,maxH,maxW){ const wear=worn(id), gold=window.BUSTWHO?(BUSTWHO.gold?2:0):(id===me&&EQ.gold&&OWN.has("char:gold"))?1:0;
    if(pose==="full") return window.NEWFOX?`<svg x="${cx-maxW/2}" y="${bottom-maxH}" width="${maxW}" height="${maxH}" viewBox="${NEWFOX.box("run_"+id)}" preserveAspectRatio="xMidYMax meet" overflow="visible">${NEWFOX.tag("run_"+id,wear,!!gold)}</svg>`:"";
    return FRONT.tag(id,FXPOSE[pose]||"smile",wear,gold,cx,bottom,maxH,maxW); }
  const layers=(id,pose)=>felix(id,pose,55-CHARS[id].off,54,id==="hare"?69:63,59);
  window.bustSVG=id=>layers(id,"stand");
  window.bustPose=layers; window.NEWCX=NEWC;
  window.buddySVG=function(id){ const L=p=>layers(id,p), P=(n,parts)=>`<g class="bp bp-${n}">${parts}</g>`;
    return P("stand",`<g class="bp-f">${L("stand")}</g>`)+P("point",`<g class="bp-f">${L("point")}</g>`)+P("think",`<g class="bp-f">${L("think")}</g>`)
      +P("shrug",`<g class="bp-f">${L("shrug")}</g>`)+P("wow",`<g class="bp-f">${L("wow")}</g>`)+P("sad",`<g class="bp-f">${L("sad")}</g>`)
      +P("wave",`<g class="bp-f bw0">${L("wave0")}</g><g class="bp-f bw1">${L("wave1")}</g>`)
      // one cheer pose per answer (no flip-flopping); which one is picked anew each time the buddy cheers
      +P("cheer",`<g class="bp-f"><g class="fxc-a">${L("cheer0")}</g><g class="fxc-b">${L("cheer1")}</g></g>`); };
  (function(){ const b=document.getElementById("buddy"); if(!b||!window.MutationObserver) return; let last=b.getAttribute("data-p");
    new MutationObserver(()=>{ const p=b.getAttribute("data-p"); if(p==="cheer" && last!=="cheer") b.classList.toggle("fxb",Math.random()<.5); last=p; }).observe(b,{attributes:true,attributeFilter:["data-p"]}); })();
  // full body in the 80 x 92 runner box
  window.charSVG=id=>felix(id,"full",40,91,id==="frog"?52:68,70);
  window.rideSVG=(r,id)=>charSVG(id);   // the rides: js/32
  window.trackPreview=function(id){ return `<svg viewBox="0 0 300 140" class="tkpv"><image href="img/tr_${id}.jpg?v=${V}" width="300" height="140" preserveAspectRatio="xMidYMid slice"/></svg>`; };
  try{ applyChar(); }catch(e){}
})();
// question timer shown in the question bubble: mirror the (hidden) timer bar into the card
window.TIMEFILL=function(card,v){ let t=card._tf; if(!t || !t.isConnected){ const b=card.querySelector(".bubble"); if(!b) return; const w=document.createElement("i"); w.className="tfw"; w.setAttribute("aria-hidden","true"); t=document.createElement("i"); t.className="tfill"; w.appendChild(t); const p=document.createElement("i"); p.className="tpl"; p.setAttribute("aria-hidden","true"); b.prepend(w,p); card._tf=t; } t.style.transform="scaleX("+v.toFixed(4)+")"; };
(function(){ const f=document.getElementById("fill"), c=document.getElementById("card"); if(!f||!c||!window.MutationObserver) return;
  // v1.0.33: the colour is a layer of its own that is only squeezed (TIMEFILL); before, the whole bubble was painted again 60 times a second
  const upd=()=>{ const m=/scaleX\(([\d.e-]+)\)/.exec(f.style.transform||""), v=m?Math.max(0,Math.min(1,+m[1])):1; TIMEFILL(c,v);
    const tk=document.getElementById("trk"); if(tk && !document.body.classList.contains("cam")) tk.style.setProperty("--tl",v.toFixed(4)); c.classList.toggle("tlow",f.classList.contains("low")&&v>0); c.classList.toggle("tout",v<=0.001); };
  new MutationObserver(upd).observe(f,{attributes:true,attributeFilter:["style","class"]}); upd(); })();
// camera moments on the paper track: a short zoom on your runner when you jump a hurdle, trip, overtake or cheer at the finish
(function(){ const t=document.getElementById("trk"); if(!t) return;
  const w=document.createElement("div"); w.className="trkw"; t.parentNode.insertBefore(w,t); w.appendChild(t);
  const calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  let until=0, last=0, tmr=0, ahead=null;
  const on=()=>{ const b=document.body.classList; return b.contains("rv")&&b.contains("pp")&&!b.contains("kb")&&!b.contains("th-car")&&!b.contains("th-phorse")&&!b.contains("th-horse")&&!t.classList.contains("hidden"); };
  function zoom(s,ms,force){ const now=performance.now(); if(calm||!on()) return; if(!force&&(now<until||now-last<2500)) return;
    const r=document.getElementById("runner"); if(!r) return;
    if(window.CAMBOX&&CAMBOX()) return; t.style.transformOrigin=(r.offsetLeft+r.offsetWidth/2)+"px "+(r.offsetTop+r.offsetHeight*.55)+"px";
    t.style.transform="scale("+s+")"; t.classList.add("zoomed"); until=now+ms; last=now; clearTimeout(tmr); tmr=setTimeout(()=>{ t.style.transform=""; t.classList.remove("zoomed"); },ms); }
  let prev=t.className;
  new MutationObserver(()=>{ const c=t.classList, was=" "+prev+" "; prev=t.className;
    // no zoom for right answers (hurdle jump, overtaking) – only for mistakes, the fire tail and the finish
    if(c.contains("fire")&&!was.includes(" fire ")) zoom(1.45,1300,true);
    else if(c.contains("trip")&&!was.includes(" trip ")) zoom(1.4,1300,true);
    else if(c.contains("cheer")&&!was.includes(" cheer ")) zoom(1.6,2400,true);
    if(c.contains("hidden")){ t.style.transform=""; ahead=null; } }).observe(t,{attributes:true,attributeFilter:["class"]});
  // (an overtaking check used to measure the runners 4x per second here; its result was never used – removed)
})();
// race screen: best medal of this race next to the points (replaces the streak box and the next-medal bar),
// and a streak sets the card's background on fire: 3 in a row = a glow, 6 = flames, 10 = full blaze
(function(){ const play=document.getElementById("play"), pts=document.getElementById("pts"), main=document.querySelector("main"); if(!play||!pts||!main) return;
  const mw=document.createElement("span"); mw.id="medw"; mw.setAttribute("aria-live","polite"); pts.parentNode.insertBefore(mw,pts);
  const bn=document.createElement("div"); bn.className="burn"; bn.setAttribute("aria-hidden","true"); bn.innerHTML='<i class="g"></i><i class="f1"><b></b></i><i class="f2"><b></b></i>'; main.prepend(bn);
  const B=document.body.classList, clear=()=>{ B.remove("burn1","burn2","burn3"); };
  let shown=-2;
  const rs=renderStreak; renderStreak=function(){ rs.apply(this,arguments);
    try{ const n=streak, onPlay=!play.classList.contains("hidden"); clear(); if(onPlay && n>=5) B.add("burn1");   // v0.8: only the paler flames (the strong level is gone)
      const t=tierOf(score); if(t!==shown){ mw.innerHTML=t>=0?medalSVG(t):""; mw.title=t>=0?TIERS[t].n+" medal":""; mw.setAttribute("aria-label",mw.title);
        if(t>shown && t>=0){ mw.classList.remove("pop"); void mw.offsetWidth; mw.classList.add("pop"); } shown=t; } }catch(e){} };
  new MutationObserver(()=>{ if(play.classList.contains("hidden")){ clear(); shown=-2; mw.innerHTML=""; } }).observe(play,{attributes:true,attributeFilter:["class"]});
})();
// paper-notes menus: tape strips on the big note, "Back to menu" after a race, the paper race preview with busts,
// and a tidier home screen
(function(){ const main=document.querySelector("main"); if(!main) return;
  const tp=document.createElement("div"); tp.className="tapes"; tp.setAttribute("aria-hidden","true"); tp.innerHTML="<i></i><i></i><i></i><i></i>"; main.appendChild(tp);
  const a2=document.getElementById("again2"); if(a2) a2.textContent="Back to menu";
  const bk=document.getElementById("back"); if(bk) bk.setAttribute("aria-label","Back to menu");
  // save box: the explanation and the two buttons fold away
  const sb=document.querySelector(".savebox"); if(sb && !sb.querySelector("details")){ const h=sb.querySelector("h2"), rest=[...sb.children].filter(e=>e!==h);
    const d=document.createElement("details"); const s=document.createElement("summary"); s.innerHTML=h.innerHTML+' <span style="font-weight:700">▾</span>'; d.appendChild(s); rest.forEach(e=>d.appendChild(e)); sb.innerHTML=""; sb.appendChild(d); }
  // race setup preview
  const sc=document.querySelector("#start .scene"); if(!sc) return;
  const box=document.createElement("div"); box.className="ppscene"; box.setAttribute("aria-hidden","true"); sc.appendChild(box);
  // v1.0.33: only when the start page can be seen; it was drawn again behind every single answer of a race
  let owed=false; const page=document.getElementById("start");
  function draw(){ if(document.body.classList.contains("racing")){ owed=true; return; } owed=false; try{ const R=rivals(), run=!document.body.classList.contains("th-horse");
      const pp=run && !!(window.PAPERMAP?PAPERMAP():!trackOn()); document.body.classList.toggle("ppstart",pp); box.style.display=pp?"":"none"; if(!pp) return;
      const B=(id,c)=>`<svg class="${c}" viewBox="${CHARS[id].vb}">${bustSVG(id)}</svg>`;
      box.innerHTML=B(R[1],"b-r2")+B(R[0],"b-r1")+B(me,"b-me")+`<span class="tag" style="left:5%">${CHARS[R[1]].name}</span><span class="tag" style="left:29%">${CHARS[R[0]].name}</span><span class="tag t-me" style="left:62%">You</span>`;
      box.querySelectorAll("svg").forEach(s=>{ const vb=s.viewBox.baseVal; s.style.width=(s.getBoundingClientRect().height*vb.width/vb.height||0)+"px"; }); }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); draw(); return r; };
  new MutationObserver(()=>draw()).observe(document.getElementById("start"),{attributes:true,attributeFilter:["class"]});
  let sig=""; new MutationObserver(()=>{ const b=document.body.classList, k=[b.contains("racing"),b.contains("th-horse"),b.contains("th-car"),b.contains("th-phorse"),b.contains("focus"),b.contains("goldfx")].join(); if(k===sig && !owed) return; sig=k; draw(); }).observe(document.body,{attributes:true,attributeFilter:["class"]});
  window.addEventListener("resize",draw); draw();
})();

/* ==== js/27-paper-icons-medals.js ==== */
// ===== round 2 =====
(function(){
  // 1) paper icons instead of emojis (not inside the race questions)
  const EM={"🎁":"gift","🗺️":"map","🗺":"map","📘":"book","🔁":"verbs","🎧":"phones","📝":"test","💾":"key","❓":"help","🪙":"coin","🔊":"snd","🔇":"mute","🏆":"trophy","⭐":"star","🔥":"fire"};
  const RX=new RegExp(Object.keys(EM).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
  const skip=el=>el.closest&&el.closest("#card,#ans,.word,.bubble,script,style,textarea,input,select,option,title,svg");
  function fix(root){ if(!root) return; const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); const hits=[];
    for(let n=w.nextNode();n;n=w.nextNode()){ RX.lastIndex=0; if(RX.test(n.nodeValue) && !skip(n.parentElement)) hits.push(n); }
    hits.forEach(n=>{ const f=document.createDocumentFragment(); let last=0, s=n.nodeValue; s.replace(RX,(m,i)=>{ if(i>last) f.appendChild(document.createTextNode(s.slice(last,i)));
      const im=document.createElement("img"); im.className="ei"; im.alt=""; im.src="img/ic_"+EM[m]+".webp"; f.appendChild(im); last=i+m.length; return m; });
      if(last<s.length) f.appendChild(document.createTextNode(s.slice(last).replace(/^️/,""))); n.parentNode.replaceChild(f,n); }); }
  // v1.0.33: only the texts that are new are looked through (before: the whole page, at every change of the points)
  let q=0, todo=new Set(); const run=()=>{ q=0; const T=todo; todo=new Set(); T.forEach(n=>{ if(!n.isConnected) return; if(n.nodeType===3) one(n); else fix(n); }); };
  const one=n=>{ RX.lastIndex=0; if(RX.test(n.nodeValue) && n.parentElement) fix(n.parentElement); };
  new MutationObserver(ms=>{ ms.forEach(m=>{ if(m.type==="characterData") todo.add(m.target); else m.addedNodes.forEach(n=>{ if(n.nodeType===3||n.nodeType===1) todo.add(n); }); }); if(!q && todo.size) q=requestAnimationFrame(run); }).observe(document.body,{subtree:true,childList:true,characterData:true});
  fix(document.body);
  // 2) paper medals (bronze ... grandmaster, a padlock for "none yet")
  medalSVG=function(t){ const f=t<0?"mlock":"m"+Math.min(5,t); return `<svg viewBox="0 0 100 132"><image href="img/ic_${f}.webp" x="-12" y="8" width="124" height="124"/></svg>`; };
  // 3) gift animation: the paper chest
  const gp=giftPop; giftPop=function(){ const r=gp.apply(this,arguments); const iv=setInterval(()=>{ const s=document.querySelector("#giftpop .gsvg"); if(s){ s.classList.add("ppchest"); clearInterval(iv); } },50); setTimeout(()=>clearInterval(iv),5000); return r; };
  // 4) home screen: the Running picture as the paper track with three small busts
  function pick(){ try{ const sv=document.getElementById("pk-run"); if(!sv) return; const R=rivals();
      const B=(id,x,h)=>{ const v=CHARS[id].vb.split(" ").map(Number), w=h*v[2]/v[3]; return `<svg x="${x}" y="${146-h}" width="${w}" height="${h}" viewBox="${CHARS[id].vb}" overflow="visible">${bustSVG(id)}</svg>`; };
      sv.innerHTML=`<defs><clipPath id="pkrc"><rect width="300" height="140" rx="20"/></clipPath></defs><g clip-path="url(#pkrc)"><image href="img/${PAPERMAP&&(PAPERMAP()&&PAPERMAP()!=="meadow")?PAPERMAP()+"_scene":"pp_scene"}.webp" x="0" y="0" width="300" height="140" preserveAspectRatio="xMidYMid slice"/>`+RUNPIC(me)+`</g>`; }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); pick(); return r; };
  new MutationObserver(pick).observe(document.getElementById("pick"),{attributes:true,attributeFilter:["class"]}); setTimeout(pick,300);
  // 5) vocab test: a random character comments on the grade
  const res=document.getElementById("tres"); if(res){ const box=document.createElement("div"); box.className="tfb"; const tg=res.querySelector(".tgrade"); tg.parentNode.insertBefore(box,tg.nextSibling);
    const SAY={1:[["Top grade.","Almost everything right – that's a 1."],["Excellent.","You know these words."]],
      2:[["Good result.","A little more and it's a 1."],["Well done.","Solid work."]],
      3:[["Okay.","Practise the words you missed and try again."],["Decent.","A few mistakes – go over them once more."]],
      4:[["Room to improve.","Practise the tricky words, then take another test."],["Keep practising.","Each test helps."]],
      5:[["Not there yet.","Go through the words again, then retry."],["Practise first.","Start with a few words, then test again."]],
      6:[["Practise these words.","Then try a new test."],["Start again.","Learn a few words at a time."]]};
    function fb(){ if(res.hidden) return; try{ const g=document.getElementById("tgrade").textContent.trim(), k=Math.min(6,Math.max(1,parseInt(g)||6));
        const ids=Object.keys(CHARS).filter(c=>window.NEWCX&&NEWCX[c]), who=ids.includes(me)?me:ids[Math.floor(Math.random()*ids.length)], pool=SAY[k], m=pool[Math.floor(Math.random()*pool.length)];
        const pose=k<=2?"cheer0":k<=3?"stand":k<=4?"point":"sad";
        box.innerHTML=`<svg viewBox="${CHARS[who].vb}" aria-hidden="true">${(window.bustPose||bustSVG)(who,pose)}</svg><div class="tb"><b></b><span></span></div>`;
        box.querySelector("b").textContent=m[0]; box.querySelector("span").textContent=m[1]; }catch(e){} }
    new MutationObserver(fb).observe(res,{attributes:true,attributeFilter:["hidden"]}); }
})();

/* ==== js/28-podium.js ==== */
// ===== round 3: result screen – cardboard winners' podium with the three busts, the winner cheers and says one line =====
(function(){
  const SAY_ME=["First place!","Fastest today!","That was quick!","I won! One more?","What a race!"];
  const SAY_RIVAL=["Good race. Rematch?","Keep practising!","Not bad – try again?","Every race helps."];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  // a bust placed with its bottom centre at (cx,bottom); h = height of a standard bust (vb height 64); the hare is scaled the same, so its ears stick out above
  function bustAt(id,pose,cx,bottom,h,cls,who){ try{ window.BUSTWHO=who||null; const v=CHARS[id].vb.split(" ").map(Number), k=h/64, x0=v[0], y1=v[1]+v[3];
      const inner=pose.map((p,i)=>`<g class="pd-f pd-f${i}">${window.bustPose(id,p)}</g>`).join("");
      return `<g class="pd-b ${cls}"><g transform="translate(${(cx-v[2]*k/2).toFixed(1)} ${(bottom-v[3]*k).toFixed(1)}) scale(${k.toFixed(4)}) translate(${-x0} ${-v[1]})">${inner}</g></g>`; }catch(e){ return ""; } finally{ window.BUSTWHO=null; } }
  // v1.0.18: painted paper steps in gold, silver and bronze with a lighter lid, a side shade, a rosette with the place and a name tag
  function block(x,top,w,n,label,strip,cls){ const H=216-top, g="pdg"+n, cx=x+w/2, r=n===1?16:n===2?14:13, ry=top+(n===1?30:n===2?27:24), ty=ry+r+6, tilt=n===2?-3:n===3?3:-1;
    return `<g class="pd-blk ${cls}">
      <path d="M${x+5} ${top-7} H${x+w-5} L${x+w} ${top} H${x} Z" fill="url(#${g}t)"/>
      <rect x="${x}" y="${top}" width="${w}" height="${H}" fill="url(#${g})"/>
      <rect x="${x}" y="${top}" width="${w}" height="${H}" fill="url(#pdgrain)" opacity=".5"/>
      <rect x="${x+w-9}" y="${top}" width="9" height="${H}" fill="#000" opacity=".1"/>
      <rect x="${x}" y="${top}" width="${w}" height="3" fill="#fff" opacity=".55"/>
      <rect x="${x}" y="${top-7}" width="${w}" height="${H+7}" fill="none"/>
      <g transform="rotate(${tilt} ${cx} ${ry})" filter="url(#pdsh)">
        <path d="M${cx-9} ${ry+8} l-4 ${(r*.5+4).toFixed(1)} l6 -3 l4 5 Z M${cx+9} ${ry+8} l4 ${(r*.5+4).toFixed(1)} l-6 -3 l-4 5 Z" fill="${strip}" stroke="#000" stroke-opacity=".12" stroke-width=".8"/>
        <circle cx="${cx}" cy="${ry}" r="${r}" fill="${strip}"/><circle cx="${cx}" cy="${ry}" r="${r-3.5}" fill="#fffdf6"/>
        <text x="${cx}" y="${ry+7.5}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${n===1?22:20}" fill="#2b2233">${n}</text></g>
      <g transform="rotate(${-tilt/2} ${cx} ${ty+8})"><rect x="${cx-31}" y="${ty}" width="62" height="16" rx="8" fill="#fffdf6" opacity=".94"/>
      <text class="pd-name" x="${cx}" y="${ty+12}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="11.5" fill="#4a3216">${label}</text></g></g>`; }
  // sun rays and twinkling stars behind the winner
  function glory(){ let r=""; for(let k=0;k<14;k++){ const a=k*Math.PI*2/14, a2=a+Math.PI/14*.55, R=120;
      r+=`<path d="M150 74 L${(150+R*Math.cos(a)).toFixed(1)} ${(74+R*Math.sin(a)).toFixed(1)} L${(150+R*Math.cos(a2)).toFixed(1)} ${(74+R*Math.sin(a2)).toFixed(1)}Z"/>`; }
    const st=(x,y,s,d)=>`<path class="pd-st" style="animation-delay:${d}s" transform="translate(${x} ${y}) scale(${s})" d="M0 -6 C.8 -1.5 1.5 -.8 6 0 C1.5 .8 .8 1.5 0 6 C-.8 1.5 -1.5 .8 -6 0 C-1.5 -.8 -.8 -1.5 0 -6Z" fill="#ffd34d" stroke="#e0a100" stroke-width=".6"/>`;
    return `<g class="pd-rays" fill="url(#pdray)">${r}</g>${st(96,52,1.1,0)}${st(206,40,.9,.6)}${st(214,86,.7,1.1)}${st(88,92,.75,.3)}${st(120,28,.6,.9)}`; }
  podiumSVG=function(place){ try{
    const R=rivals(), order=[null,null,null], NM=((window.MPR&&MPR.on) && MPR.podium) ? MPR.podium() : null; order[place-1]=me;
    if(NM) NM.forEach((e,k)=>{ order[k]=e.k; }); else { const rs=[[R[0],oppD[0]],[R[1],oppD[1]]].sort((a,b)=>b[1]-a[1]).map(a=>a[0]); let j=0; for(let k=0;k<3;k++) if(!order[k]) order[k]=rs[j++]; }
    const nm=(id,k)=>NM ? (NM[k].me?"You":NM[k].n) : id===me?"You":CHARS[id].name, esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    const W3=k=>NM&&NM[k]&&!NM[k].me?{wear:NM[k].wear||[],gold:!!NM[k].gold}:null, win=order[0], wme=NM?NM[0].me:win===me, line=wme?pick(SAY_ME):pick(SAY_RIVAL);
    const svg=`<svg viewBox="0 20 300 200" class="still pd" role="img" aria-label="1st: ${esc(nm(order[0],0))}, 2nd: ${esc(nm(order[1],1))}, 3rd: ${NM&&!NM[2]?"–":esc(nm(order[2],2))}">
      <defs><pattern id="pdcard" width="6" height="40" patternUnits="userSpaceOnUse"><rect width="6" height="40" fill="#d9a066"/><rect width="2.2" height="40" fill="#c98f55" opacity=".7"/></pattern>
      <filter id="pdsh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.2" flood-color="#3a2a10" flood-opacity=".35"/></filter>
      <pattern id="pdgrain" width="5" height="40" patternUnits="userSpaceOnUse"><rect width="1.6" height="40" fill="#fff" opacity=".35"/></pattern>
      <linearGradient id="pdg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd95e"/><stop offset="1" stop-color="#f0a81c"/></linearGradient>
      <linearGradient id="pdg1t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset="1" stop-color="#ffe07a"/></linearGradient>
      <linearGradient id="pdg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef5"/><stop offset="1" stop-color="#aeb9c9"/></linearGradient>
      <linearGradient id="pdg2t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef2f7"/></linearGradient>
      <linearGradient id="pdg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b783"/><stop offset="1" stop-color="#cf7a3a"/></linearGradient>
      <linearGradient id="pdg3t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdcbc"/><stop offset="1" stop-color="#f9c79b"/></linearGradient>
      <radialGradient id="pdray" cx="150" cy="74" r="120" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#ffe27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs>
      ${glory()}
      <ellipse cx="150" cy="216" rx="150" ry="7" fill="#7cb342" opacity=".45"/><ellipse cx="150" cy="216" rx="128" ry="4" fill="#3a2a10" opacity=".18"/>
      ${block(18,132,86,2,esc(nm(order[1],1)),"#8d9bb0","pd-2")}${NM&&!NM[2]?"":block(196,156,86,3,esc(nm(order[2],2)),"#b8622a","pd-3")}${block(107,104,86,1,esc(nm(order[0],0)),"#e09a00","pd-1")}
      ${NM&&!NM[2]?"":bustAt(order[2],["shrug"],239,156,62,"pd-b3",W3(2))}${bustAt(order[1],["stand"],61,132,66,"pd-b2",W3(1))}${bustAt(order[0],["cheer0"],150,104,82,"pd-b1",W3(0))}
    </svg>`;
    return `<div class="pd-bub" aria-live="polite"><b>${esc(line)}</b><span>${esc(NM?NM[0].n:CHARS[win].name)}${wme?" (you)":""}</span></div>`+svg;
  }catch(e){ return ""; } };
})();

/* ==== js/29-carousel.js ==== */
// ===== round 4: choose your character inside the race preview – a sideways carousel, the chosen one big in the middle =====
(function(){
  const sc=document.querySelector("#start .scene"), list=document.getElementById("chars"); if(!sc||!list) return;
  const h2=list.previousElementSibling; if(h2&&h2.tagName==="H2") h2.classList.add("pp-hide"); list.classList.add("pp-hide");
  const wrap=document.createElement("div"); wrap.className="ppcar";
  wrap.innerHTML=`<div class="ppc-s" role="radiogroup" aria-label="Choose your character" tabindex="0"></div><button type="button" class="ppc-a ppc-l" aria-label="Previous character">‹</button><button type="button" class="ppc-a ppc-r" aria-label="Next character">›</button>`;
  sc.appendChild(wrap);
  const sl=wrap.querySelector(".ppc-s"), keys=()=>Object.keys(CHARS);
  let busy=false, t=0, raf=0;
  const W=()=>{ const it=sl.querySelector(".ppc-i"); return it?it.getBoundingClientRect().width:1; };
  const idx=()=>Math.max(0,Math.min(keys().length-1,Math.round(sl.scrollLeft/W())));
  // the closer a figure is to the middle, the bigger and the more in front
  function look(){ raf=0; const r=sl.getBoundingClientRect(), mid=r.left+r.width/2, w=W();
    sl.querySelectorAll(".ppc-i").forEach(it=>{ const b=it.getBoundingClientRect(), d=Math.min(2,Math.abs(b.left+b.width/2-mid)/w);
      it.style.setProperty("--k",(1-.32*Math.min(1,d)-.08*Math.max(0,d-1)).toFixed(3)); it.style.zIndex=String(10-Math.round(d*3));
      const was=it.classList.contains("mid"), now=d<.5; it.classList.toggle("mid",now);
      // the figure being swiped away takes its accessories off; swiped back, they pop on again
      if(was&&!now&&it.querySelector(".ncd")){ it.classList.remove("pop"); it.classList.add("unpop"); }
      else if(!was&&now&&it.classList.contains("unpop")){ it.classList.remove("unpop"); void it.offsetWidth; it.classList.add("pop"); } }); }
  const queue=()=>{ if(!raf) raf=requestAnimationFrame(look); };
  function build(){ try{
      let html=keys().map(k=>{ const lock=!charOwned(k);
        return `<div class="ppc-i${lock?" lock":""}" role="radio" aria-checked="${k===me}" aria-label="${CHARS[k].name}${lock?", locked":""}" data-c="${k}"><svg viewBox="${CHARS[k].vb}" aria-hidden="true">${bustSVG(k)}</svg>`+
          `<span class="tag">${lock?`<img class="ei" src="img/ic_coin.webp" alt=""> ${CHARS[k].price.toLocaleString("en")}`:CHARS[k].name}</span></div>`; }).join("");
      sl.innerHTML=`<i class="ppc-pad"></i>`+html+`<i class="ppc-pad"></i>`;
      sl.querySelectorAll(".ppc-i").forEach((d,i)=>d.onclick=()=>{ if(i!==idx()) sl.scrollTo({left:i*W(),behavior:"smooth"}); else if(d.classList.contains("lock")) openShop("char"); });
      sync(); popped=-1; pop(); }catch(e){} }
  function sync(){ const i=keys().indexOf(me); if(i<0||!sl.clientWidth) return; busy=true; sl.scrollTo({left:i*W(),behavior:"instant"}); arrows(i); look(); setTimeout(()=>busy=false,80); }
  function arrows(i){ wrap.querySelector(".ppc-l").disabled=i<=0; wrap.querySelector(".ppc-r").disabled=i>=keys().length-1; }
  let popped=-1;
  function pop(force){ const i=idx(); if(i===popped && !force) return; popped=i; sl.querySelectorAll(".ppc-i.pop").forEach(e=>e.classList.remove("pop"));
    const it=sl.querySelectorAll(".ppc-i")[i]; if(it){ void it.offsetWidth; it.classList.add("pop"); } }
  function settle(){ if(drag&&drag.on){ clearTimeout(t); t=setTimeout(settle,140); return; } const K=keys(), i=idx(), k=K[i]; arrows(i);
    if(k && k!==me && charOwned(k)){ me=k; store("vs6_char",me); applyChar(); updRules(); } else pop(); }   // k is empty while the picker has no width (page hidden)
  sl.addEventListener("scroll",()=>{ queue(); if(busy) return; arrows(idx()); clearTimeout(t); t=setTimeout(settle,140); },{passive:true});
  wrap.querySelector(".ppc-l").onclick=()=>sl.scrollBy({left:-W(),behavior:"smooth"});
  wrap.querySelector(".ppc-r").onclick=()=>sl.scrollBy({left:W(),behavior:"smooth"});
  // own swipe: drag inside the preview window moves the strip, letting go snaps to the nearest figure (works the same on iPad, phone and with a mouse)
  let drag=null, moved=false;
  sl.addEventListener("pointerdown",e=>{ if(e.button>0) return; drag={x:e.clientX,y:e.clientY,s:sl.scrollLeft,t:performance.now(),id:e.pointerId,on:false}; moved=false; });
  sl.addEventListener("pointermove",e=>{ if(!drag||e.pointerId!==drag.id) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(!drag.on){ if(Math.abs(dx)<8) return; if(Math.abs(dy)>Math.abs(dx)){ drag=null; return; } drag.on=true; moved=true; try{ sl.setPointerCapture(e.pointerId); }catch(_){} }
    sl.scrollLeft=drag.s-dx; e.preventDefault(); });
  const end=e=>{ if(!drag||(e&&e.pointerId!==drag.id)) return; const d=drag; drag=null; if(!d.on) return; const w=W(), dx=sl.scrollLeft-d.s, fast=Math.abs(dx)/(performance.now()-d.t)>.4;
    let i=Math.round(d.s/w)+(Math.abs(dx)>w*.5?Math.round(dx/w):(fast||Math.abs(dx)>w*.18)?Math.sign(dx):0); i=Math.max(0,Math.min(keys().length-1,i)); sl.scrollTo({left:i*w,behavior:"smooth"}); };
  sl.addEventListener("pointerup",end); sl.addEventListener("pointercancel",end);
  sl.addEventListener("click",e=>{ if(moved){ e.stopPropagation(); e.preventDefault(); moved=false; } },true);
  let wq=0, wt=0; sl.addEventListener("wheel",e=>{ const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:0; if(!d) return; e.preventDefault(); wq+=d; clearTimeout(wt); wt=setTimeout(()=>wq=0,180);
    if(Math.abs(wq)>40){ sl.scrollTo({left:(idx()+Math.sign(wq))*W(),behavior:"smooth"}); wq=0; } },{passive:false});
  sl.addEventListener("keydown",e=>{ if(e.key==="ArrowLeft"||e.key==="ArrowRight"){ e.preventDefault(); sl.scrollBy({left:(e.key==="ArrowLeft"?-1:1)*W(),behavior:"smooth"}); } });
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); build(); return r; };
  // v0.9.2: react only when the menu opens or closes (the screen-change classes tr-f/tr-kids also change "class";
  // reacting to those played the gold shine and the item pop a second time)
  { const stEl=document.getElementById("start"); let wasHidden=stEl.classList.contains("hidden");
    new MutationObserver(()=>{ const h=stEl.classList.contains("hidden"); if(h===wasHidden) return; wasHidden=h;
      requestAnimationFrame(()=>{ sync(); if(!h) pop(true); }); }).observe(stEl,{attributes:true,attributeFilter:["class"]}); }
  window.addEventListener("resize",()=>requestAnimationFrame(sync));
  build();
})();
// shop: the accessory you just put on pops onto the figure
(function(){ const g=document.getElementById("shopgrid"); if(!g) return;
  g.addEventListener("click",e=>{ const b=e.target.closest(".sitem button"); if(!b||shopTab!=="hat") return; const n=[...g.querySelectorAll(".sitem")].indexOf(b.closest(".sitem"));
    setTimeout(()=>{ const c=g.querySelectorAll(".sitem")[n]; if(c&&c.classList.contains("on")){ const sv=c.querySelector("svg"); if(sv){ sv.classList.remove("pop"); void sv.getBoundingClientRect(); sv.classList.add("pop"); } } },0); },true);
})();

/* ==== js/30-title-themes-backdrop.js ==== */
// ===== round 7: title picture instead of the "You vs ..." row on the home screen =====
(function(){ const vs=document.querySelector("#pick .vs, .vs"); if(!vs||document.querySelector(".ttlpic")) return;
  const f=document.createElement("figure"); f.className="ttlpic";
  f.innerHTML=`<img src="img/title2.webp" alt="Felix, Harry and Penny sprint to the finish line in a paper stadium" width="1200" height="508" decoding="async">`;
  vs.parentNode.insertBefore(f,vs); vs.classList.add("vs-off"); })();
// ===== round 8: the "Headphones" item is gone. Kept in the save-code tables so old codes still load; whoever owned it gets the 1,500 coins back =====
(function(){ try{
  SHOP.hat=SHOP.hat.filter(r=>r[0]!=="phones");
  delete OSLOT.phones;   // v1.0.30: nor can test pupils or other players wear them (js/99 takes the outfits from this list)
  function strip(){ let ch=false;
    if(EQ.hat==="phones"){ EQ.hat=""; ch=true; }
    if(OWN.has("hat:phones")){ OWN.delete("hat:phones"); COINS+=1500; ch=true; setTimeout(()=>{ try{ toast("🪙 The headphones are gone from the shop – you got 1,500 coins back"); }catch(e){} },1200); }
    if(ch){ saveShop(); updCoins(); applyChar(); } }
  const as=applySave; applySave=function(){ const r=as.apply(this,arguments); try{ strip(); }catch(e){} return r; };
  strip();
}catch(e){} })();
// ===== round 9: paper track themes. Internal ids stay (save codes!), "desert" is now the Museum =====
window.PAPERMAP=function(){ if(!trackOn()) return "meadow"; return ({desert:"museum",beach:"london",autumn:"autumn",winter:"winter",night:"night",candy:"candy",space:"space"})[EQ.track]||null; };
(function(){ try{
  SHOP.track.forEach(r=>{ if(r[0]==="desert") r[1]="Museum"; if(r[0]==="beach") r[1]="London"; });
  const tp=trackPreview; trackPreview=function(id){ const PV={classic:"pp",desert:"museum",beach:"london",autumn:"autumn",winter:"winter",night:"night",candy:"candy",space:"space"}; if(PV[id]) return `<svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice" class="tkpv"><defs><clipPath id="tkc_${id}"><rect width="300" height="140" rx="18"/></clipPath></defs><image clip-path="url(#tkc_${id})" href="img/${PV[id]}_scene.webp" x="0" y="0" width="300" height="140" preserveAspectRatio="xMidYMid slice"/></svg>`; return tp.apply(this,arguments); };
  function mapClass(){ const m=PAPERMAP(); document.documentElement.style.setProperty("--mapbg",`url(img/${m||"meadow"}_bgs.webp?v=6)`); document.documentElement.classList.toggle("map-museum",m==="museum"); document.documentElement.classList.toggle("map-london",m==="london"); document.documentElement.classList.toggle("map-autumn",m==="autumn"); document.documentElement.classList.toggle("map-winter",m==="winter"); document.documentElement.classList.toggle("map-night",m==="night"); document.documentElement.classList.toggle("map-candy",m==="candy"); document.documentElement.classList.toggle("map-space",m==="space"); }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); mapClass(); return r; };
  const ad=applyDesign; applyDesign=function(){ const r=ad.apply(this,arguments); mapClass(); return r; };
  mapClass();
}catch(e){} })();
// ===== round 10: the "Running" card on the home screen shows your own figure sprinting =====
window.RUNSZ={};
window.RUNPIC=function(id){ const z=RUNSZ[id]||[524,472]; let h=130, w=h*z[0]/z[1]; if(w>190){ w=190; h=w*z[1]/z[0]; } const x=150-w/2+18, y=139-h;
  const ln=(yy,l)=>`<rect x="${(x-l-4).toFixed(1)}" y="${yy}" width="${l}" height="5" rx="2.5" fill="#fffdf6" opacity=".9"/>`;
  return `<g opacity=".95">${ln(y+h*.35,38)}${ln(y+h*.52,54)}${ln(y+h*.69,30)}</g><image href="img/run_${id}.webp" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" style="filter:drop-shadow(0 3px 3px rgba(60,40,15,.3))"/>`; };
// ===== round 12: the blurred page backdrop scrolls with the race (GPU transform on one layer, no repaint) =====
(function(){ const wb=document.getElementById("worldbg"); if(!wb) return;
  const sc=document.createElement("div"); sc.className="wbscroll"; wb.appendChild(sc);
  // the old backdrop code rewrites #worldbg: put the scrolling layer back each time
  const ensure=()=>{ if(sc.parentNode!==wb) wb.appendChild(sc); };
  try{ const wf=worldBG; worldBG=function(){ const r=wf.apply(this,arguments); ensure(); return r; }; }catch(e){}
  // v1.0.33: the strip keeps the small size of its picture and is enlarged by the graphics chip (it was 20,000 points wide before)
  let k=1; function size(){ k=Math.max(1,innerHeight/116); sc.style.width=Math.ceil(1712+innerWidth/k+4)+"px"; }
  size(); addEventListener("resize",size);
  window.WBSCROLL=function(px){ if(sc.parentNode!==wb) ensure(); sc.style.transform="translate3d("+(-(px%(1712*k))).toFixed(1)+"px,0,0) scale("+k+")"; }; WBSCROLL(0);
})();

/* ==== js/30a-paper-effects.js ==== */
// ===== v1.0.42: the paper effects of the race: streak flame, dust, speed strips. Cut out of coloured paper like the figures (white edge, layers,
// fine ribs), drawn here with a few lines instead of pictures, so they are sharp in every size and the same in the single, class and friend race. =====
(function(){
  const TAU=Math.PI*2, sheet=(w,h)=>{ const c=document.createElement("canvas"); c.width=Math.max(1,Math.ceil(w)); c.height=Math.max(1,Math.ceil(h)); return c; };
  const EDGE="#fffaf0", clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  // ---- the flame: four layers of paper, tongues that run backwards along it, a flake that comes off at the end. N pictures make one round; each is held for a moment (like the figures)
  const N=8, FPS=14, ROOM=[-478,-200,560,372];   // room of a picture around the root of the flame (units of the figures, the flame points to the left)
  const TONE={warm:["#e2412c","#ff8522","#ffcb35","#fff1bd"],blue:["#1f63c9","#3aa2f5","#9adcff","#f2fcff"]};
  // one layer: s = its size, ph = where its tongues are
  function pieces(s,ph,k,few){ const L=350*s, H=98*s, P=[], wave=x=>Math.sin(x/105-ph*TAU)*15*Math.min(1,-x/280), hull=u=>H*Math.pow(Math.max(0,1-u),.8)*(.84+.16*Math.cos(u*4));
    const b=new Path2D(); b.moveTo(0,-H*.6); for(let i=0;i<=12;i++){ const u=i/12, x=-L*u; b.lineTo(x,-hull(u)*.6+wave(x)); } for(let i=12;i>=0;i--){ const u=i/12, x=-L*u; b.lineTo(x,hull(u)*.6+wave(x)); } b.bezierCurveTo(H*.62,H*.6,H*.62,-H*.6,0,-H*.6); b.closePath(); P.push(b);
    for(const [n,side,q,o] of few?[[2,-1,1,0],[2,1,.8,.5]]:[[3,-1,1,0],[2,1,.86,.35]]) for(let i=0;i<n;i++){ const u=((i+ph+o)/n)%1, g=Math.pow(Math.sin(Math.PI*Math.min(1,u*.94+.06)),.62)*(.88+.12*Math.sin(i*2.4+k*1.9)); if(g<.14) continue;
        const x=-L*(.02+.76*u), y=wave(x), r=side*hull(u*.85)*.3, w=96*s*g*q, tx=x-150*s*g*q, ty=side*(hull(u*.85)*.56+74*s*g*q)+y; const p=new Path2D();
        p.moveTo(x+w*.72,y+r*.3); p.bezierCurveTo(x+w*.42,y+r+side*w*.62,x-w*.35,y+r+side*w*.72,tx,ty); p.bezierCurveTo(x-w*.72,y+r+side*w*.34,x-w*.62,y+r+side*w*.02,x-w*.95,y+r*.1); p.closePath(); P.push(p); }
    return P; }
  const leaf=(x,y,l,a)=>{ const p=new Path2D(), c=Math.cos(a), s=Math.sin(a), at=(u,v)=>[x+u*c-v*s,y+u*s+v*c]; p.moveTo(...at(-l,0)); p.quadraticCurveTo(...at(-l*.1,-l*.62),...at(l*.8,0)); p.quadraticCurveTo(...at(-l*.1,l*.5),...at(-l,0)); p.closePath(); return p; };
  function ribs(g,w,h,z){ g.globalCompositeOperation="source-atop"; for(let x=0;x<w;x+=5.2*z){ g.fillStyle="rgba(90,20,0,.05)"; g.fillRect(x,0,1.6*z,h); g.fillStyle="rgba(255,255,255,.06)"; g.fillRect(x+2.4*z,0,1.4*z,h); } g.globalCompositeOperation="source-over"; }
  function cut(k,tone,z){ const ph=k/N, W=ROOM[2]*z, H=ROOM[3]*z, out=sheet(W,H), o=out.getContext("2d"), t=sheet(W,H), g=t.getContext("2d"), base=c=>c.setTransform(z,0,0,z,-ROOM[0]*z,-ROOM[1]*z);
    const v=ph, fl=[leaf(-338-104*v,-22-Math.sin(v*3+.4)*34,25*Math.pow(1-v,.6)+3,.5+v)], v2=(ph+.5)%1; fl.push(leaf(-318-120*v2,34+20*v2,19*Math.pow(1-v2,.6)+2,-.4-v2));
    [[1,0,0],[.72,.28,0],[.45,.6,2],[.22,.1,3]].forEach(([s,d,y],i)=>{ const L=pieces(s,(ph+d)%1,k,i>1); if(!i) L.push(...fl);
      g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,t.width,t.height); base(g); g.lineJoin="round"; if(!i){ g.strokeStyle=g.fillStyle=EDGE; g.lineWidth=17; L.forEach(p=>{ g.stroke(p); g.fill(p); }); const w=sheet(W,H), q=w.getContext("2d"); base(q); q.fillStyle=TONE[tone][0]; L.forEach(p=>q.fill(p)); q.setTransform(1,0,0,1,0,0); ribs(q,W,H,z); g.setTransform(1,0,0,1,0,0); g.drawImage(w,0,0); }
      else { g.fillStyle=TONE[tone][i]; L.forEach(p=>g.fill(p)); g.setTransform(1,0,0,1,0,0); ribs(g,W,H,z); }
      o.save(); o.shadowColor=i?"rgba(110,20,0,.38)":"rgba(40,28,14,.3)"; o.shadowBlur=(i?5:7)*z; o.shadowOffsetY=(i?3:5)*z; o.shadowOffsetX=i?-2*z:0; o.drawImage(t,0,y*z); o.restore(); });
    t.width=t.height=0; return out; }
  const FL=new Map(), SIZES=[.16,.3,.5,.8,1.15];
  const flamePic=(tone,k,z)=>{ const s=SIZES.find(x=>x>=z*.86)||SIZES[SIZES.length-1], id=tone+k+"|"+s; let c=FL.get(id); if(!c) FL.set(id,c=cut(k,tone,s)); return c; };
  // g stands on the figure's ground point; (x,y) = where the flame comes out, s = size, a = tilt (radians), t = seconds, grow 0..1
  function flame(g,x,y,s,a,t,grow,tone){ if(grow<=.02) return; const m=g.getTransform(), z=Math.hypot(m.a,m.b)*s, c=flamePic(tone||"warm",Math.floor(t*FPS)%N,z); g.save(); g.translate(x,y); g.rotate(a||0); g.scale(s*grow,s*(.35+.65*grow)); g.drawImage(c,...ROOM); g.restore(); }
  // ---- v1.0.43: the flame on the ground, at the feet, tyres or hooves: a flat wedge, highest right behind the foot and running out to a point, its tongues lick backwards
  const LOW=[-376,-196,440,228], GLOW=["#f4511e","#ff8f1f","#ffcd38","#fff3c4"];
  function wedge(s,ph,k,few){ const L=300*s, H=104*s, P=[], n=3, top=u=>H*Math.pow(1-u,.95)*Math.min(1,.5+u*4), nose=26*s;
    const b=new Path2D(); b.moveTo(nose*.4,0); b.bezierCurveTo(nose*1.5,-top(0)*.1,nose*.9,-top(0)*.8,-10*s,-top(.03)*.62); for(let i=1;i<=10;i++){ const u=i/10; b.lineTo(-L*u,-top(u)*.5*(1+.12*Math.sin(u*9-ph*TAU))); } b.lineTo(-L,0); b.closePath(); P.push(b);
    for(let i=0;i<n;i++){ const u=(i+ph)/n, g=top(u*.9)/H*Math.min(1,(1-u)*4)*(.92+.12*Math.sin(i*2.4+k*1.9)); if(g<.12) continue; const x=-L*(.03+.78*u), w=112*s*(.3+.7*g), h=H*1.45*g, tx=x-w*.95, p=new Path2D();
      p.moveTo(x+w*.52,0); p.bezierCurveTo(x+w*.72,-h*.42,x+w*.12,-h*.58,x-w*.12,-h*.74); p.quadraticCurveTo(x-w*.45,-h*.94,tx,-h); p.bezierCurveTo(x-w*.62,-h*.78,x-w*.72,-h*.5,x-w*.62,-h*.3); p.quadraticCurveTo(x-w*.6,-h*.1,x-w*.95,0); p.closePath(); P.push(p); }
    return P; }
  function cutLow(k,z){ let rim=null; const ph=k/N, W=LOW[2]*z, H=LOW[3]*z, out=sheet(W,H), o=out.getContext("2d"), t=sheet(W,H), g=t.getContext("2d"), base=c=>c.setTransform(z,0,0,z,-LOW[0]*z,-LOW[1]*z), v=ph, fl=leaf(-232-96*v,-84-44*v,19*Math.pow(1-v,.6)+2,.5+v*.6);
    [[1,0],[.76,.12],[.52,.3],[.28,.55]].forEach(([s,d],i)=>{ const L=wedge(s,(ph+d)%1,k,i>1); if(!i) L.push(fl); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,t.width,t.height); base(g); g.lineJoin="round";
      if(!i){ g.strokeStyle=g.fillStyle=EDGE; g.lineWidth=15; L.forEach(p=>{ g.stroke(p); g.fill(p); }); const w=sheet(W,H), q=w.getContext("2d"); base(q); q.fillStyle=GLOW[0]; L.forEach(p=>q.fill(p)); q.setTransform(1,0,0,1,0,0); ribs(q,W,H,z); g.setTransform(1,0,0,1,0,0); g.drawImage(w,0,0); rim=w; }
      else { g.fillStyle=GLOW[i]; L.forEach(p=>g.fill(p)); g.setTransform(1,0,0,1,0,0); ribs(g,W,H,z); g.globalCompositeOperation="destination-in"; g.drawImage(rim,0,0); g.globalCompositeOperation="source-over"; }   // no layer reaches over the white edge
      o.save(); o.shadowColor=i?"rgba(110,20,0,.38)":"rgba(40,28,14,.3)"; o.shadowBlur=(i?4:6)*z; o.shadowOffsetY=(i?0:3)*z; o.shadowOffsetX=i?-2*z:0; o.drawImage(t,0,0); o.restore(); });
    t.width=t.height=rim.width=rim.height=0; return out; }
  // x = where its front edge is (under the foot), y = the ground, a = tilt; k = moves the round on, so two flames of one ride do not lick alike
  function ground(g,x,y,s,a,t,grow,k){ if(grow<=.02) return; const m=g.getTransform(), z=Math.hypot(m.a,m.b)*s, q=SIZES.find(v=>v>=z*.86)||SIZES[SIZES.length-1], f=(Math.floor(t*FPS)+(k||0))%N, id="low"+f+"|"+q; let c=FL.get(id); if(!c) FL.set(id,c=cutLow(f,q));
    g.save(); g.translate(x,y); g.rotate(a||0); g.scale(s*(.3+.7*grow),s*grow); g.drawImage(c,...LOW); g.restore(); }
  // the pictures of a flame are cut before it is needed, one at a time
  function warm(z,tone){ for(let k=0;k<N;k++) setTimeout(()=>{ try{ flamePic(tone||"warm",k,z); }catch(e){} },k*40); }

  // ---- dust: little clouds of paper (the ones that puff up on a right answer in a streak). Three shapes, two kinds of paper: sand, and pale for snow and dark maps
  const CLOUD=[[[0,0,.62],[-.6,.2,.42],[.58,.22,.4],[.08,-.42,.42]],[[0,.05,.6],[.55,-.1,.45],[-.55,.12,.44],[-.1,-.4,.38],[.2,.38,.4]],[[-.05,0,.66],[.52,.2,.42],[-.5,-.22,.4]]], DUST={sand:["#f3e6cf","#d8bf96"],pale:["#ffffff","#c9d6e6"]}, PF=new Map(), PR=1.3;
  function puffPic(kind,tone,px){ const r=px<=14?14:px<=28?28:px<=56?56:96, id=kind+tone+r; let c=PF.get(id); if(c) return c; const n=2*PR*r; c=sheet(n,n); const g=c.getContext("2d"), dots=(d,x,y)=>{ g.beginPath(); CLOUD[kind].forEach(([u,v,w])=>{ g.moveTo((u+x+w+d)*r+n/2,(v+y)*r+n/2); g.arc((u+x)*r+n/2,(v+y)*r+n/2,(w+d)*r,0,TAU); }); g.fill(); };
    g.fillStyle=EDGE; dots(.09,0,0); g.fillStyle=DUST[tone][1]; dots(0,0,0); g.globalCompositeOperation="source-atop"; g.fillStyle=DUST[tone][0]; dots(-.03,-.1,-.13); PF.set(id,c); return c; }
  function puff(g,kind,x,y,r,tone){ if(r<.6) return; const m=g.getTransform(); g.drawImage(puffPic(kind%3,tone||"sand",r*Math.hypot(m.a,m.b)),x-r*PR,y-r*PR,2*r*PR,2*r*PR); }
  // left = where the picture ends: they are gone before they get there
  // a trail of them behind a wheel or a hoof. P = the clouds in the air; they stay behind on the ground (v = its speed in units a second), rise a little, swell up and are gone
  const trail=()=>({P:[],a:0,i:0});
  function blow(T,x,y,r,n){ for(let k=0;k<n;k++) T.P.push({x:x+(Math.random()-.5)*r*1.2,y,r:r*(.7+.6*Math.random()),u:0,l:.5+.34*Math.random(),h:(20+42*Math.random())*r/24,s:.4+.24*Math.random(),k:T.i++}); if(T.P.length>26) T.P.splice(0,T.P.length-26); }
  function drift(T,dt,v){ T.P=T.P.filter(p=>{ p.u+=dt/p.l; p.x-=v*p.s*dt; return p.u<1; }); }
  function dust(g,T,tone,up,left){ for(const p of T.P){ const e=1-(1-p.u)*(1-p.u), q=(p.u<.62?.55+.65*Math.min(1,p.u/.35):1.2*Math.pow((1-p.u)/.38,.8))*(left==null?1:clamp((p.x-left-p.r*1.5)/90,0,1)); puff(g,p.k,p.x,p.y-p.h*e+(up||0),p.r*q,tone); } }
  const tone=()=>{ const m=(window.PAPERMAP&&PAPERMAP())||"meadow"; return /^(winter|night|space)$/.test(m)?"pale":"sand"; };

  // ---- speed strips: thin pointed strips of paper that flit past behind the figures. Each lives for less than half a second, never two rounds alike
  const lines=()=>({L:[],a:0});
  function shoot(Q,x,y,len,th,way,life){ if(Q.L.length<22) Q.L.push({x,y,len,th,way,l:life,u:0}); }
  // dt = seconds, k = how fast it is (0..1), W, H = size of the picture in the units of g
  function rush(Q,dt,k,W,H){ Q.a+=k>0?dt*(3+7*k):0; while(Q.a>1){ Q.a--; const near=Math.random()<.4, y=near?H*(.6+.34*Math.random()):H*(.07+.4*Math.random()), f=near?1.35:1; shoot(Q,W*(.3+.85*Math.random()),y,W*(.13+.13*Math.random())*f*(.7+.5*k),H*(.0068+.005*Math.random())*f,W*(.42+.3*Math.random())*f,.34+.16*Math.random()); } }
  // a few of them right behind somebody who darts forward (x, y = his back, h = his height)
  function dash(Q,x,y,h){ [-.62,-.36,-.12,.1].forEach((d,i)=>shoot(Q,x-h*(.02+.1*(i%2)),y+h*d*.72,h*(.8+.3*((i*7)%3)/2),h*.018,h*(.5+.16*((i*5)%3)),.4+.05*(i%2))); }
  function strips(g,Q,dt){ if(!Q.L.length) return; Q.L=Q.L.filter(s=>(s.u+=dt/s.l)<1); for(const pass of [0,1]){ g.fillStyle=pass?"#fffdf6":"rgba(60,40,15,.2)"; g.beginPath(); for(const s of Q.L){ const e=1-Math.pow(1-s.u,1.7), x=s.x-s.way*e, n=Math.pow(Math.sin(Math.PI*Math.min(1,s.u*.94+.06)),.75), l=s.len*n, h=s.th*(.55+.45*n), y=s.y+(pass?0:s.th*.55);
        g.moveTo(x-l*.5,y); g.lineTo(x-l*.4,y-h); g.lineTo(x+l*.5,y-h*.12); g.lineTo(x+l*.5,y+h*.12); g.lineTo(x-l*.43,y+h); g.closePath(); } g.fill(); } }
  window.PFX={flame,ground,warm,puff,trail,blow,drift,dust,tone,lines,rush,dash,shoot,strips,ROOM,N};
})();

/* ==== js/30b-new-figures.js ==== */
// ---- part 1: dresses the figures and sets them on the rides
// Dresses the new figures from finished pictures (kleid/*, made by kleid_export.sh) and shows them on foot and on every ride. Used by the try-on page, made so that the game can use it as well.
// Lengths in figure units: the ground is y = 0, the middle x = 0; a head lies around its neck point. An outfit is {hat, face, neck}, each a name or ''.
// Drawing order, the same as in the workshop (kleid_figur.js, ritt_figur.js): white edge of ears, head and neck wear -> body with its white edge -> neck wear -> near arm -> the scarf's part around the neck -> ears -> head. Shadows only fall on what is already there.
window.ANZUG=(()=>{
const RAD=Math.PI/180, TAU=Math.PI*2, Z=1.1, PAD=14, HB=[-215,-360,490,460], IM='img/fig/', DIR={fox:IM+'fox/',hare:IM+'hare/',panda:IM+'panda/',cat:IM+'cat/',frog:IM+'frog/',penguin:IM+'penguin/'}, V='?v=f2263174';
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c;};
// ---- pictures: ready to draw (decoded beforehand, so nothing stops while something runs). What has not been used for longest goes when they take up too much room; it is loaded again when it is needed.
// Pinned pictures stay: those on the stage (hold) and those somebody is waiting for (during). One movement alone can need 32 million px, so a new one must not push itself out while it is loading
const MEM=new Map(), PIN=new Map(), HEADS=24;let tick=0,full=0,room=36e6;
// Most pictures lie together in packs: one after the other, below are pack > folder > name:length. A pack is fetched once and stays
const PACKS={}, AT={}, SUM={};for(const l of `fox_augen~0ee165>fox>augen:17188
fox_k0~8b42ac>fox>k0:84704
fox_k1~431e99>fox>k1:51248
fox_k2~54b97e>fox>k2:103310
fox_k3~8b42ac>fox>k3:84704
fox_sachen~703634>fox>sachen:93352
fox_lauf1~502f4f>fox>lauf1:139974
fox_lauf2~ed12cc>fox>lauf2:137714
fox_sprung~00fad8>fox>sprung:142734
fox_klein~f7de7e>fox>cheer:10300 fist:10044 ready:9818 set:9954 stand:8002 tired:7638 trip:10934 tuck:8126
fox_arm_lauf~878f51>fox>arm_lauf1:35340
fox_arm_start~c21127>fox>arm_lauf2:35818 arm_ready:3246 arm_set:2920 arm_stand:2876
fox_arm~fdaf7d>fox>arm_cheer:3118 arm_fist:2936 arm_sprung:36224 arm_tired:2574 arm_trip:3274 arm_tuck:2910
fox_ritt1~fb1e9f>fox>ritt_kart:17756 ritt_horse:14234
fox_ritt2~fa1c60>fox>ritt_skate:21216 ritt_skates:14306 ritt_hover:19094 ritt_turtle:15140
fox_ritt3~465f31>fox>ritt_broom:20660 ritt_carpet:18926 ritt_rocket:15004 ritt_ufo:15098
fox_ritt4~1ae4ba>fox>ritt_unicorn:14234 ritt_elephant:14724 ritt_snail:15604
hare_augen~606816>hare>augen:25334
hare_k0~59589b>hare>k0:80686
hare_k1~601e21>hare>k1:60120
hare_k2~90a3e3>hare>k2:92740
hare_k3~9dad08>hare>k3:67070
hare_ohren~9e9b93>hare>ohren:7496
hare_sachen~ba60ec>hare>sachen:88768
hare_faust0~35eab7>hare>faust0:121544
hare_jubel~933278>hare>jubel:205808
hare_lauf0~a7712f>hare>lauf0:100380
hare_lauf1~52ed06>hare>lauf1:98198
hare_lauf2~7f399f>hare>lauf2:94010
hare_lauf3~04d74d>hare>lauf3:91376
hare_lauf4~df12f3>hare>lauf4:92674
hare_lauf5~eed6ac>hare>lauf5:95872
hare_lauf6~2e5f34>hare>lauf6:97726
hare_sprung~347b8e>hare>sprung:125270
hare_klein~9202a1>hare>ready:6934 set:6900 stand:6862 tired:5630 trip:7878
hare_arm_lauf~2f1578>hare>arm_lauf1:32318
hare_arm_start~e2ef2b>hare>arm_lauf2:32796 arm_lauf3:27496 arm_lauf4:23548 arm_lauf5:37236 arm_lauf6:34080 arm_ready:2916 arm_set:2606 arm_stand:2796
hare_arm~1aa934>hare>arm_faust0:41764 arm_jubel:63574 arm_lauf0:32528 arm_sprung:38548 arm_tired:2520 arm_trip:3102
hare_ritt1~4b20fe>hare>ritt_kart:15454 ritt_horse:10598
hare_ritt2~5d5a8e>hare>ritt_skate:11782 ritt_skates:12208 ritt_hover:13616 ritt_turtle:11528
hare_ritt3~769949>hare>ritt_broom:16296 ritt_carpet:13050 ritt_rocket:13072 ritt_ufo:13046
hare_ritt4~079f76>hare>ritt_unicorn:10634 ritt_elephant:11538 ritt_snail:12474
panda_augen~940b6a>panda>augen:16800
panda_k0~354ad3>panda>k0:63932
panda_k1~7cd9e0>panda>k1:45428
panda_k2~f551bc>panda>k2:75358
panda_k3~042396>panda>k3:51668
panda_ohren~651b9a>panda>ohren:3754
panda_sachen~c411b0>panda>sachen:97424
panda_f_auf2~612b6c>panda>f_auf2:86784
panda_f_herz~ddb0d9>panda>f_herz:58520
panda_f_herzaus~227fbe>panda>f_herzaus:82284
panda_f_huepf~38aec1>panda>f_huepf:154286
panda_f_klatsch~926a06>panda>f_klatsch:216036
panda_f_klatschan~1a670e>panda>f_klatschan:73732
panda_f_lachen~8527ae>panda>f_lachen:105574
panda_f_los~d7f11c>panda>f_los:119264
panda_f_nick1~73b88d>panda>f_nick1:193028
panda_f_plumps~ff9e6f>panda>f_plumps:161898
panda_f_runter~7c077d>panda>f_runter:134930
panda_f_set~c0a6d8>panda>f_set:57136
panda_f_setzen~0f839e>panda>f_setzen:112928
panda_f_weiter~c5d511>panda>f_weiter:98050
panda_lauf2~d6c677>panda>lauf2:121772
panda_lauf3~789a78>panda>lauf3:126184
panda_lauf4~b0a36d>panda>lauf4:124958
panda_klein~d71c7c>panda>stand:5996
panda_arm_lauf~00a6c3>panda>arm_lauf2:40334
panda_arm_start~613368>panda>arm_f_los:37962 arm_f_runter:52652 arm_f_set:19388 arm_stand:2680
panda_arm~a195d3>panda>arm_f_auf2:34618 arm_f_herz:24128 arm_f_herzaus:28834 arm_f_huepf:61022 arm_f_klatsch:78140 arm_f_klatschan:27116 arm_f_lachen:40222 arm_f_nick1:70836 arm_f_plumps:63366 arm_f_setzen:48270 arm_f_weiter:40740 arm_lauf3:39404 arm_lauf4:39386
panda_ritt1~3b38c3>panda>ritt_kart:15338 ritt_horse:10974
panda_ritt2~d3d8e1>panda>ritt_skate:12352 ritt_skates:12192 ritt_hover:15084 ritt_turtle:11668
panda_ritt3~8490bf>panda>ritt_broom:16096 ritt_carpet:14390 ritt_rocket:13378 ritt_ufo:13090
panda_ritt4~90efd8>panda>ritt_unicorn:10972 ritt_elephant:11452 ritt_snail:12176
cat_augen~0fe5d4>cat>augen:42802
cat_k0~b1cd89>cat>k0:84966
cat_k1~d7dc4c>cat>k1:60944
cat_k2~2185b0>cat>k2:95370
cat_k3~06d854>cat>k3:69410
cat_ohren~b0c0e0>cat>ohren:5292
cat_sachen~9a39e8>cat>sachen:94944
cat_f_aufstehen~d933c1>cat>f_aufstehen:162402
cat_f_hinlegen~a34a10>cat>f_hinlegen:171608
cat_f_laessig~566448>cat>f_laessig:64822
cat_f_lockern~1f8cce>cat>f_lockern:63356
cat_f_los~586ebf>cat>f_los:126718
cat_f_runter~6edc57>cat>f_runter:151458
cat_f_salto~40dc87>cat>f_salto:226878
cat_f_set~58a6c4>cat>f_set:138096
cat_f_sprung0~4aa30c>cat>f_sprung0:177266
cat_f_stolpern~572dcf>cat>f_stolpern:161086
cat_f_stolz~79618d>cat>f_stolz:79982
cat_f_tunso~505daf>cat>f_tunso:169092
cat_f_warten~f6c943>cat>f_warten:156834
cat_lauf2~028789>cat>lauf2:122224
cat_leap0~91d2d2>cat>leap0:125148
cat_rise~d794fc>cat>rise:127210
cat_start~0a1524>cat>start:127694
cat_vier~2be371>cat>vier:117004
cat_arm_lauf~bf3ca3>cat>arm_lauf2:34678
cat_arm_start~a545fd>cat>arm_f_los:35692 arm_f_runter:45190 arm_f_set:31532 arm_f_warten:34572
cat_arm~141088>cat>arm_f_aufstehen:49486 arm_f_hinlegen:54572 arm_f_laessig:16576 arm_f_lockern:20598 arm_f_salto:73948 arm_f_sprung0:53294 arm_f_stolpern:45770 arm_f_stolz:24208 arm_f_tunso:41396 arm_leap0:38410 arm_rise:38620 arm_start:37982 arm_vier:36984
cat_ritt1~990a4a>cat>ritt_kart:16474 ritt_horse:11818
cat_ritt2~49f721>cat>ritt_skate:13634 ritt_skates:13910 ritt_hover:13512 ritt_turtle:12466
cat_ritt3~55a419>cat>ritt_broom:15844 ritt_carpet:12972 ritt_rocket:14584 ritt_ufo:14576
cat_ritt4~9c2a3a>cat>ritt_unicorn:11842 ritt_elephant:12686 ritt_snail:13208
frog_augen~5520ae>frog>augen:83404
frog_k0~d675b9>frog>k0:67144
frog_k1~18707b>frog>k1:55700
frog_k2~e8f97a>frog>k2:69884
frog_k3~01a489>frog>k3:56232
frog_sachen~57076e>frog>sachen:102404
frog_f_fertig~8ac170>frog>f_fertig:99142
frog_f_freude~c251ab>frog>f_freude:154988
frog_f_hoch~b36ddf>frog>f_hoch:194226
frog_f_plumps~d1b204>frog>f_plumps:279930
frog_f_satz~493dc8>frog>f_satz:226872
frog_f_sprung~1514b4>frog>f_sprung:224212
frog_f_start~bf3310>frog>f_start:168612
frog_f_stolpern~610fb4>frog>f_stolpern:248026
frog_f_tanz~553278>frog>f_tanz:372682
frog_f_warten~b84c1f>frog>f_warten:111922
frog_f_weiter~51bc42>frog>f_weiter:90926
frog_lauf0~5376ab>frog>lauf0:158250
frog_lauf1~681146>frog>lauf1:159250
frog_lauf2~1dd4a8>frog>lauf2:158400
frog_arm_lauf~21b701>frog>arm_lauf0:52124
frog_arm_start~04e855>frog>arm_f_start:49896 arm_f_warten:36460
frog_arm~db8d7c>frog>arm_f_fertig:32556 arm_f_freude:48464 arm_f_hoch:64734 arm_f_plumps:78544 arm_f_satz:74812 arm_f_sprung:66298 arm_f_stolpern:81816 arm_f_tanz:118476 arm_f_weiter:27114 arm_lauf1:27326 arm_lauf2:50974
frog_ritt1~71e305>frog>ritt_kart:17092 ritt_horse:12378
frog_ritt2~6769e3>frog>ritt_skate:18192 ritt_skates:13152 ritt_hover:17780 ritt_turtle:12958
frog_ritt3~e2b4cd>frog>ritt_broom:18150 ritt_carpet:17356 ritt_rocket:14236 ritt_ufo:13776
frog_ritt4~575f63>frog>ritt_unicorn:12394 ritt_elephant:13116 ritt_snail:14056
penguin_augen~186b56>penguin>augen:43982
penguin_k0~d064c0>penguin>k0:92478
penguin_k1~a26b52>penguin>k1:72140
penguin_k2~59ed0a>penguin>k2:103154
penguin_k3~6045d6>penguin>k3:80092
penguin_sachen~f99e3d>penguin>sachen:100194
penguin_f_fertig~675e6f>penguin>f_fertig:76582
penguin_f_freude~40df91>penguin>f_freude:149108
penguin_f_hoch~cd1069>penguin>f_hoch:137022
penguin_f_jubel~849837>penguin>f_jubel:493834
penguin_f_plumps~429309>penguin>f_plumps:192370
penguin_f_rutsch~be45b5>penguin>f_rutsch:289006
penguin_f_sprung~ececdf>penguin>f_sprung:195052
penguin_f_start~273922>penguin>f_start:162694
penguin_f_stolpern~cf3d37>penguin>f_stolpern:227920
penguin_f_warten~f94dd1>penguin>f_warten:148140
penguin_f_weiter~cfd5c7>penguin>f_weiter:74574
penguin_lauf0~717c96>penguin>lauf0:117020
penguin_lauf1~ca0648>penguin>lauf1:120276
penguin_lauf2~fc3b7d>penguin>lauf2:121152
penguin_arm_lauf~09cce1>penguin>arm_lauf0:30400
penguin_arm_start~091c37>penguin>arm_f_start:47056 arm_f_warten:43710
penguin_arm~4ebad4>penguin>arm_f_fertig:24920 arm_f_freude:35058 arm_f_hoch:44142 arm_f_jubel:151078 arm_f_plumps:62170 arm_f_rutsch:82294 arm_f_sprung:49542 arm_f_stolpern:64056 arm_f_weiter:19708 arm_lauf1:28638 arm_lauf2:30786
penguin_ritt1~9f0ee7>penguin>ritt_kart:17266 ritt_horse:11382
penguin_ritt2~ce11a1>penguin>ritt_skate:11766 ritt_skates:14474 ritt_hover:11794 ritt_turtle:12698
penguin_ritt3~241ec7>penguin>ritt_broom:16700 ritt_carpet:11552 ritt_rocket:14962 ritt_ufo:15534
penguin_ritt4~1a674c>penguin>ritt_unicorn:11326 ritt_elephant:11874 ritt_snail:12450
ritt_klein~ba8c66>ritt>bowtie:7940 s_frage:2402 s_ruf:2084 s_strahl1:1184 s_strahl2:1230 s_strahl3:1152 s_tropfen:1346 scarfe:7434 scarfp:10434 schleim:5234`.split('\n')){const [q,d,L]=l.split('>'),[p,sum]=q.split('~');SUM[p]=sum;let n=0;for(const x of L.split(' ')){const [k,z]=x.split(':');AT[IM+d+'/'+k+'.webp']=[p,n,n+=+z];}}
// v1.0.44: they queue up, four at a time; what is needed first goes first. rank(n,f): what f asks for has the rank n (0 = at once). Asked for again with a better rank it moves up. One that hangs makes room after 15 s
const LINE=[];const ONE={"front_kart":"734f65","front_rocket":"7d2bca","front_skates":"140c25","front_ufo":"64ec95","r_broom":"3b8ffa","r_carpet":"a83c13","r_elephant":"5de9f5","r_elephant_trunk":"802c9a","r_horse":"d7e848","r_hover":"cf5611","r_kart":"9ca887","r_rocket":"501006","r_rocket_flame":"4f221f","r_skate":"b038a9","r_skates":"8c4dbf","r_snail":"9c3f95","r_turtle":"4c1fd4","r_ufo":"396acb","r_unicorn":"59abc1","rad_kart":"60f8c6","rad_skate":"8abd13","rad_skates":"e16812"};let RANK=0,busy=0;const rank=(n,f)=>{const o=RANK;RANK=n;try{return f();}finally{RANK=o;}};
const lift=u=>{u=u.split('#')[0];const k=AT[u]?AT[u][0]:u;for(const j of LINE)if(j.k===k&&j.rank>RANK)j.rank=RANK;};
const next=()=>{while(busy<4&&LINE.length){let b=0;LINE.forEach((j,i)=>{if(j.rank<LINE[b].rank)b=i;});const j=LINE.splice(b,1)[0];let gone=false;const free=()=>{if(gone)return;gone=true;clearTimeout(t);busy--;next();},t=setTimeout(free,15000);busy++;j.f(j.rank).then(v=>{free();j.ok(v);},e=>{free();j.no(e);});}};
const turn=(k,f)=>new Promise((ok,no)=>{LINE.push({k,rank:RANK,f,ok,no});next();});
const packOf=p=>{if(PACKS[p]){lift(p);return PACKS[p];}return PACKS[p]=turn(p,n=>fetch(IM+p+'.webp?v='+SUM[p],{priority:n>1?'low':'high'}).then(r=>{if(!r.ok)throw new Error(p);return r.blob();})).catch(e=>{delete PACKS[p];throw e;});};
const pic=(src,name,after,n)=>new Promise((ok,no)=>{const i=new Image;if(n!=null)i.fetchPriority=n>1?'low':'high';i.onload=()=>{ok(i);if(after)setTimeout(after,1000);};i.onerror=()=>no(new Error(name));i.src=src;});
const fetchPic=u=>{const a=AT[u];if(!a)return turn(u,n=>pic(u.replace('/ritt/','/')+'?v='+(ONE[u.slice(IM.length+5,-5)]||''),u,null,n));return packOf(a[0]).then(b=>{const o=URL.createObjectURL(b.slice(a[1],a[2],'image/webp'));return pic(o,u,()=>URL.revokeObjectURL(o));});};
// the golden look: '#g' behind an address = the same picture in gold. Brightness stays as it is (white edges stay white, eyes stay dark), the colour becomes gold; the second coat deepens the shades, the third makes it shine. Clothes keep their own colours
const GOLD='#g', G=(S,u)=>S.g?u+GOLD:u, bodily=n=>/^(kopf|hoch|ohr|schnabel):/.test(n);
const gild=im=>{const c=sheet(im.width,im.height),g=c.getContext('2d'),coat=(op,col,a)=>{g.globalCompositeOperation=op;g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,c.width,c.height);};g.drawImage(im,0,0);coat('color','#e0a024',1);coat('color-burn','#e0c070',.45);coat('overlay','#e8b030',.3);g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);return c;};
const load=u=>{let e=MEM.get(u);if(e){e.at=++tick;e.t=performance.now();if(!e.img)lift(u);return e.p;}e={at:++tick,px:0,img:null};MEM.set(u,e);
 e.p=(u.endsWith(GOLD)?(p=>load(p).then(i=>{const c=gild(i),e=MEM.get(p);if(e&&e.img&&!PIN.has(p)){MEM.delete(p);full-=e.px;}return c;}))(u.slice(0,-GOLD.length)):fetchPic(u).catch(()=>new Promise(r=>setTimeout(r,500)).then(()=>fetchPic(u)))).then(async i=>{let b=i;if(i.naturalWidth)try{b=await createImageBitmap(i);}catch{}e.img=b;e.px=b.width*b.height;full+=e.px;e.at=++tick;e.t=performance.now();tidy();return b;}).catch(x=>{MEM.delete(u);throw x;});return e.p;};
const got=u=>{const e=MEM.get(u);if(e&&e.img){e.at=++tick;e.t=performance.now();return e.img;}return null;}, all=L=>Promise.all([...new Set(L)].map(load));
// what was fetched or drawn within the last two seconds always stays: one movement can need more than the room, and throwing its pictures away would only mean to load them again at once
const tidy=()=>{if(full<room)return;const now=performance.now();for(const [u,e] of [...MEM].filter(([u,e])=>e.img&&!PIN.has(u)&&!(now-e.t<2000)).sort((a,b)=>a[1].at-b[1].at)){if(full<room*.75)break;MEM.delete(u);full-=e.px;}};
const pin=(L,n)=>{for(const u of L){const k=(PIN.get(u)||0)+n;k>0?PIN.set(u,k):PIN.delete(u);}if(n<0)tidy();};
// does f, which needs the pictures L for the outfit S. They stay until whoever waited for it has drawn
const during=async(S,L,f)=>{L=[...new Set(L)];pin(L,1);S.used++;try{return await f();}finally{setTimeout(()=>{pin(L,-1);S.used--;trim();});}};
let held=[],worn=null;const hold=(L,S=null)=>{L=[...new Set(L)];pin(L,1);if(S)S.used++;pin(held,-1);if(worn)worn.used--;held=L;worn=S;trim();};
const K=n=>IM+(n.startsWith('front_')?'ritt/'+n:n.replace('_','/'))+'.webp';
// ---- a figure: its numbers (kleid/<name>.json)
const FIG={};let RIDES=null, FRONT=null;
const figure=w=>FIG[w]||(FIG[w]=(async()=>{const D=await (await fetch(IM+w+'.json'+V)).json();return {w,D,ears:[]};})().catch(e=>{delete FIG[w];throw e;}));
const rides=()=>RIDES?Promise.resolve(RIDES):fetch(IM+'ritte.json'+V).then(r=>r.json()).then(a=>{FRONT=a.front;return RIDES=a.ritte;});
// ---- soft shadow and white edge of a picture
const shade=c=>{const s=sheet(c.width,c.height),g=s.getContext('2d');g.shadowColor='rgba(50,15,0,.55)';g.shadowBlur=9*Z;g.shadowOffsetY=5*Z;g.drawImage(c,0,0);return s;};
const white=c=>{const s=sheet(c.width,c.height),h=s.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-in';h.fillStyle='#fff';h.fillRect(0,0,s.width,s.height);const o=sheet(c.width,c.height),e=o.getContext('2d');for(let i=0;i<40;i++)e.drawImage(s,Math.cos(i*Math.PI/20)*7*Z,Math.sin(i*Math.PI/20)*7*Z);return o;};
const piece=(b,draw,edge=true)=>{const c=sheet(b[2]*Z,b[3]*Z),g=c.getContext('2d');g.imageSmoothingQuality='high';g.setTransform(Z,0,0,Z,-b[0]*Z,-b[1]*Z);draw(g);return {edge:edge?white(c):null,shade:shade(c),pic:c,b:[b[0],b[1],c.width/Z,c.height/Z]};};
// ---- an outfit on one figure. Heads are put together for one face after the other, as they are needed. The white edge is made for every face (ears and mouth change the outline), only closed eyes share it
const slot=(w,k)=>w&&w[k]||'', keyOf=w=>['hat','face','neck','gold'].map(k=>slot(w,k)).join('|'), SUITS=new Map();
const layers=(S,f)=>(S.alt&&S.alt[f])||S.rec, named=(n,f)=>n.endsWith('@')?n.slice(0,-1)+f:n;
const suit=(F,wear={})=>{const k=F.w+'|'+keyOf(wear);let S=SUITS.get(k);if(S){S.t=performance.now();SUITS.delete(k);SUITS.set(k,S);return S;}const r=slot(wear,'hat')+'|'+slot(wear,'face');
 S={F,wear:{hat:slot(wear,'hat'),face:slot(wear,'face'),neck:slot(wear,'neck')},g:!!slot(wear,'gold'),rec:F.D.rec[r],alt:F.D.alt[r],heads:{},edges:{},neck:null,used:0,key:k,bare:F.D.hides.includes(slot(wear,'hat'))||!F.D.ohr};SUITS.set(k,S);return S;};
// a finished head takes about 3.5 MB. The outfits not used for longest go when there are too many; their canvases are emptied at once, Safari would keep them for a while
const trim=()=>{let n=0;const now=performance.now();for(const S of SUITS.values())n+=Object.keys(S.heads).length;for(const [k,S] of SUITS){if(n<=HEADS&&SUITS.size<=30)break;if(S.used||now-S.t<2000)continue;SUITS.delete(k);n-=Object.keys(S.heads).length;for(const c of [...Object.values(S.heads).map(h=>h.shade),...Object.values(S.edges).map(e=>e[0]),...Object.values(S.neck||{}).flatMap(q=>[q.edge,q.shade,q.pic])])if(c)c.width=c.height=0;S.heads={};S.edges={};S.neck=null;}};
// the picture of the neck wear ; under = the near arm lies over it (of the scarf only over its loose end)
const neckPic=S=>IM+'ritt/'+(S.F.D[S.wear.neck][4]||S.wear.neck)+'.webp', under=S=>!!S.wear.neck, isScarf=S=>S.wear.neck==='scarf';
const files=(S,faces)=>{const P=S.F.D.pics,L=[];for(const f of faces)for(const [n] of layers(S,f)){const u=K(S.F.w+'_'+P[named(n,f)][0]);L.push(bodily(n)?G(S,u):u);}if(!S.bare)L.push(G(S,K(S.F.w+'_'+P['ohr:near'][0])));if(S.wear.neck)L.push(neckPic(S));if(isScarf(S))L.push(ENDPIC);return L;};
const part=(S,g,n)=>{const p=S.F.D.pics[n];const u=K(S.F.w+'_'+p[0]);g.drawImage(got(bodily(n)?G(S,u):u),p[1],p[2],p[3],p[4],p[5],p[6],p[7],p[8]);};
const head=(S,f)=>{if(S.heads[f])return S.heads[f];const L=layers(S,f),P=S.F.D.pics;let a=[1e9,1e9,-1e9,-1e9];for(const [n] of L){const p=P[named(n,f)];a=[Math.min(a[0],p[5]),Math.min(a[1],p[6]),Math.max(a[2],p[5]+p[7]),Math.max(a[3],p[6]+p[8])];}
 const x=Math.max(HB[0],a[0]-18),y=Math.max(HB[1],a[1]-10),b=[x,y,Math.min(HB[0]+HB[2],a[2]+18)-x,Math.min(HB[1]+HB[3],a[3]+22)-y],same=f.replace('*',''),h=piece(b,g=>{for(const [n,blur,down] of L){const m=named(n,f);if(blur!=null){g.save();g.globalCompositeOperation='source-atop';g.shadowColor='rgba(50,15,0,.6)';g.shadowBlur=blur*Z;g.shadowOffsetY=down*Z;part(S,g,m);g.restore();}part(S,g,m);}},!S.edges[same]);
 h.pic=null;h.edge?S.edges[same]=[h.edge,h.b]:0;h.edgeAt=S.edges[same];return S.heads[f]=h;};
const ears=S=>S.F.ears[+S.g]||(S.F.ears[+S.g]=Object.fromEntries(['near','far','farup'].map(e=>{const F=S.F,p=F.D.pics['ohr:'+e],o=piece([p[5]-PAD,p[6]-PAD,p[7]+2*PAD,p[8]+2*PAD],g=>g.drawImage(got(G(S,K(F.w+'_'+p[0]))),p[1],p[2],p[3],p[4],p[5],p[6],p[7],p[8]));o.pic=null;return [e,o];})));
// neck wear: loose = the bow without its band, for sitting (it then lies in front of the arm); for the scarf its loose end, a picture of its own that hangs at the knot and always falls to the back and down (as in kleid_figur.js)
const LOOSE=new Path2D('M124 0L122 16L98 100L98 142L128 216L441 216L441 0Z');
const KNOT=[102/290,48/150], END=.2, falls=a=>a>END?END+(a-END)*.12:a, ENDPIC=IM+'ritt/scarfe.webp';
const neck=(S,loose)=>{const n=S.wear.neck;if(!n)return null;S.neck=S.neck||{};const k=loose?'l':'n';return S.neck[k]||(S.neck[k]=(()=>{const i=got(loose&&isScarf(S)?ENDPIC:neckPic(S)),[w,h,px,py]=S.F.D[n],m=16,q=piece([-w*px-m,-h*py-m,w+2*m,h+2*m],g=>{g.translate(-w*px,-h*py);g.scale(w/i.width,h/i.height);if(loose&&!isScarf(S))g.clip(LOOSE);g.drawImage(i,0,0);});if(loose&&isScarf(S))q.knot=[w*(KNOT[0]-px),h*(KNOT[1]-py)];return q;})());};
// everything an outfit needs for these faces, ready to draw. A few milliseconds per face, with a pause in between, so what is running goes on
const ready=(S,faces,loose)=>{const miss=faces.filter(f=>!S.heads[f]),n=S.wear.neck,L=miss.length?files(S,miss):n&&!(S.neck&&S.neck[loose?'l':'n']&&(!isScarf(S)||S.neck.l))?[neckPic(S),...(isScarf(S)?[ENDPIC]:[])]:[];
 return during(S,L,async()=>{if(L.length)await all(L);if(!S.bare)ears(S);neck(S,loose);if(isScarf(S))neck(S,true);for(const f of miss){if(S.heads[f])continue;head(S,f);if(miss.length>2)await new Promise(r=>setTimeout(r));}return S;});};
// ears and head around the neck point; what = edge or shade
const onHead=(g,S,h,N,E,what)=>{g.save();g.translate(N[0],N[1]);g.rotate(N[2]*RAD);if(!S.bare)for(const [e,j] of [['far',1],['near',0]]){const p=ears(S)[j&&E[1]>14?'farup':e],[x,y]=S.F.D.ohr[e];g.save();g.translate(x,y);g.rotate(E[j]*RAD);g.translate(-x,-y);g.drawImage(p[what],...p.b);g.restore();}
 what==='edge'?g.drawImage(h.edgeAt[0],...h.edgeAt[1]):g.drawImage(h.shade,...h.b);g.restore();};
const hang=(g,s,x,y,a,what)=>{g.save();g.translate(x,y);g.rotate(a);if(s.knot){g.translate(s.knot[0],s.knot[1]);g.rotate(falls(a)-a);g.translate(-s.knot[0],-s.knot[1]);}g.drawImage(s[what],...s.b);g.restore();};
// ---- on foot: the recorded movements (clips). at(c, i, j) = value j of picture i, see kleid_aufnahme.js for the order
const at=(c,i,j)=>{const v=c.f[j];return typeof v==='number'?v:v[i];};
const clip=(F,n)=>F.D.clips[n], facesOf=(F,n)=>{const v=clip(F,n).f[7];return [...new Set(typeof v==='number'?[v]:v)].map(i=>F.D.faceNames[i]);}, partsOf=(F,n)=>{const v=clip(F,n).f[0];return [...new Set(typeof v==='number'?[v]:v)].map(i=>F.D.names[i]);};
const bodyFile=(S,p)=>G(S,DIR[S.F.w]+p+'.webp'), armFile=(S,p)=>G(S,K(S.F.w+'_arm_'+p)), walkFiles=(S,n)=>partsOf(S.F,n).flatMap(p=>[bodyFile(S,p),...(under(S)?[armFile(S,p)]:[])]);
const walkReady=(S,n)=>{const L=walkFiles(S,n);return during(S,L,async()=>{await Promise.all([all(L),ready(S,facesOf(S.F,n))]);return S;});}, walkThere=(S,n)=>walkFiles(S,n).every(got)&&facesOf(S.F,n).every(f=>S.heads[f]);
// how much room a movement needs around the ground point, so that nothing is cut off
const space=(F,n)=>{const c=clip(F,n);if(c.room)return c.room;let a=[0,0,0,0];for(let i=0;i<c.n;i++){const B=F.D.sheets[F.D.names[at(c,i,0)]].box,k=at(c,i,2),q=at(c,i,3),x=at(c,i,4),y=at(c,i,5);a=[Math.min(a[0],x-300,B[0]+Math.min(k*B[1]*q,k*(B[1]+B[3])*q)),Math.min(a[1],y-374,B[1]*q),Math.max(a[2],x+300,B[0]+B[2]+Math.max(k*B[1]*q,k*(B[1]+B[3])*q)),Math.max(a[3],y+150,(B[1]+B[3])*q)];}
 return c.room=[Math.floor(a[0])-4,Math.floor(a[1])-4,Math.ceil(a[2]-a[0])+8,Math.ceil(a[3]-a[1])+8];};
const pool=[], canvas=(i,w,h)=>{const c=pool[i]||(pool[i]=sheet(1,1)),g=c.getContext('2d');w=Math.ceil(w);h=Math.ceil(h);if(c.width!==w||c.height!==h){c.width=w;c.height=h;}else{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);}g.imageSmoothingQuality='high';return g;};
// the dressed figure around the ground point of g. body(t) and arm(t) draw the two pictures, k and q = slant and stretch of the body, N = neck [x, y, degrees], E = ears in degrees, P = place of the neck wear [x, y, angle]
const compose=(g,S,room,z,{body,arm,k,q,N,E,face,P})=>{const [X,Y,W,H]=room,t=canvas(0,W*z,H*z),h=S.heads[face],s=neck(S),end=isScarf(S)?neck(S,true):null,base=()=>t.setTransform(z,0,0,z,-X*z,-Y*z),lean=f=>{base();t.transform(1,0,k,q,0,0);f(t);};
 base();onHead(t,S,h,N,E,'edge');const p=s&&[P[0]+k*P[1],q*P[1],P[2]];if(end)hang(t,end,...p,'edge');if(s)hang(t,s,...p,'edge');lean(body);t.globalCompositeOperation='source-atop';if(s){const a=end||s;base();hang(t,a,...p,'shade');t.globalCompositeOperation='source-over';hang(t,a,...p,'pic');t.globalCompositeOperation='source-atop';if(under(S))lean(arm);if(end){base();hang(t,s,...p,'shade');t.globalCompositeOperation='source-over';hang(t,s,...p,'pic');t.globalCompositeOperation='source-atop';}}base();onHead(t,S,h,N,E,'shade');g.drawImage(t.canvas,X,Y,t.canvas.width/z,t.canvas.height/z);};
const place=(F,n,j,w)=>{const L=F.D.hals[n][j],o=w==='scarf'?3:0;return L.slice(o,o+3);};
// one picture as a set of numbers: p, cell = sheet and picture on it, k, q = slant and stretch of the body, N = neck, E = ears, face, up = height, roll = turn of the whole figure [degrees, x, y], sy = breathing, room, x0, w = middle and half width of the shadow
const spec=(F,n,i)=>{const D=F.D,c=clip(F,n),v=j=>at(c,i,j);return {p:D.names[v(0)],cell:v(1),k:v(2),q:v(3),N:[v(4),v(5),v(6)],E:[v(8),v(9)],face:D.faceNames[v(7)],up:v(10),roll:v(16)?[v(16),v(17),v(18)]:null,sy:c.f[19]!=null?v(19):1,room:space(F,n),x0:v(12),w:v(13)};};
const show=(g,S,o)=>{const F=S.F,D=F.D,B=D.sheets[o.p],A=D.arm[o.p],im=got(bodyFile(S,o.p)),m=under(S)&&got(armFile(S,o.p)),a=A.at[o.cell],z=Math.min(2,Math.max(.3,Math.hypot(g.getTransform().a,g.getTransform().b)));g.save();g.translate(0,-o.up);if(o.sy!==1)g.scale(1,o.sy);
 if(o.roll){g.translate(o.roll[1],o.roll[2]);g.rotate(o.roll[0]*RAD);g.translate(-o.roll[1],-o.roll[2]);}
 compose(g,S,o.room,z,{body:t=>t.drawImage(im,o.cell%B.cols*(B.w+2)+1,Math.floor(o.cell/B.cols)*(B.h+2)+1,B.w,B.h,...B.box),arm:t=>m&&t.drawImage(m,a%A.cols*(A.w+2)+1,Math.floor(a/A.cols)*(A.h+2)+1,A.w,A.h,...A.box),k:o.k,q:o.q,N:o.N,E:o.E,face:o.face,P:S.wear.neck&&place(F,o.p,o.cell,S.wear.neck)});g.restore();};
// picture i of the movement n. The shadow and the hurdle are drawn by whoever calls (see shadow, hurdle)
const walk=(g,S,n,i)=>show(g,S,spec(S.F,n,i));
const SOFT=(()=>{const c=sheet(128,128),g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);for(const [p,a] of [[0,.4],[.45,.34],[.75,.16],[1,0]])q.addColorStop(p,`rgba(30,45,20,${a})`);g.fillStyle=q;g.fillRect(0,0,128,128);return c;})();
const ground=(g,x,w)=>g.drawImage(SOFT,x-w*1.15,3-w*.13-5,w*2.3,w*.26+10), shadow=(g,S,n,i)=>{const c=clip(S.F,n);ground(g,at(c,i,12),at(c,i,13));};
const hurdle=(g,S,n,i,im,spot)=>{const c=clip(S.F,n),[x,a]=spot||[at(c,i,14),at(c,i,15)],h=92,w=h*im.width/im.height;if(x>5e3)return;g.save();g.translate(x,0);ground(g,a/86*40,46);g.translate(w/2-4,0);g.rotate(a*RAD);g.drawImage(im,-w+4,-h+3,w,h);g.restore();};
// ---- on a ride. The rider is put together once in the size it is shown in: white (its white edge, behind everything), rear (arm and leg behind the ride), over (figure, clothes, front of the vehicle, head), shut (the same with closed eyes)
const O=[-480,-800,960,870], ROUND={horse:.62,unicorn:.62,elephant:.8,turtle:.5,snail:1.5,carpet:1.5}, ROLL={skates:1.2,kart:.9,skate:.6}, HIGH=22, rp=n=>IM+'ritt/'+n+'.webp';
const rideFiles=(S,r)=>{const R=RIDES[r];return [...[K(S.F.w+'_ritt_'+r),rp('r_'+r),...(R.rad?[rp('rad_'+r)]:[]),...Object.keys(R.extra||{}).filter(x=>x!=='flame').map(x=>rp('r_'+r+'_'+x)),...(FRONT[r]?[K('front_'+r)]:[])].map(u=>G(S,u)),...(R.extra&&R.extra.flame?[rp('r_'+r+'_flame')]:[]),...(R.slime?[rp('schleim')]:[])];};
const riderFaces=(F,r)=>{const L=F.D.ritt[r];return L.blink?[L.face,L.face+'*']:[L.face];};
const rideReady=async(S,r)=>{await rides();const L=rideFiles(S,r);return during(S,L,async()=>{await Promise.all([all(L),ready(S,riderFaces(S.F,r),S.wear.neck==='bowtie'&&S.F.D.ritt[r].free)]);return S;});};
const step=(g,im,R,i)=>g.drawImage(im,i%R.cols*(R.w+2*R.m)+R.m,Math.floor(i/R.cols)*(R.h+2*R.m)+R.m,R.w,R.h,...R.box);
function rider(S,r,z,o={}){const F=S.F,D=F.D,L=D.ritt[r],R=RIDES[r],im=got(G(S,K(F.w+'_ritt_'+r))),front=L.front&&got(G(S,K('front_'+r))),N=L.neck,E=L.ears,W=O[2]*z,H=O[3]*z,free=S.wear.neck==='bowtie'&&L.free,s=neck(S,free),end=isScarf(S)?neck(S,true):null,h0=S.heads[L.face],P=L.hals.slice(S.wear.neck==='scarf'?0:3).slice(0,3);
 const mk=(i,f)=>{const g=i<0?sheet(W,H).getContext('2d'):canvas(i,W,H);g.imageSmoothingQuality='high';g.setTransform(z,0,0,z,-O[0]*z,-O[1]*z);f&&f(g);return g.canvas;},own=o.keep===false?i=>i:()=>-1,lay=(g,n)=>{const p=L.p[n];p&&g.drawImage(im,p[1],p[2],p[3],p[4],p[5],p[6],p[7],p[8]);},on=(g,c)=>g.drawImage(c,O[0],O[1],c.width/z,c.height/z),fr=g=>front&&g.drawImage(front,...FRONT[r]);
 const pic=mk(own(1),g=>{onHead(g,S,h0,N,E,'edge');if(end)hang(g,end,...P,'edge');if(s)hang(g,s,...P,'edge');lay(g,'paper');}),in1=mk(2,g=>{on(g,pic);lay(g,'rear');step(g,got(G(S,rp('r_'+r))),R,0);lay(g,'man');fr(g);}),only=f=>mk(3,g=>{f(g);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(in1,0,0);});
 const make=(i,f)=>mk(own(i),g=>{lay(g,'man');if(s){on(g,only(q=>hang(q,end||s,...P,'shade')));if(!free&&under(S)){g.globalCompositeOperation='source-atop';lay(g,'arm');g.globalCompositeOperation='source-over';}if(end)on(g,only(q=>hang(q,s,...P,'shade')));}fr(g);on(g,only(q=>onHead(q,S,S.heads[f],N,E,'shade')));});
 return {S,r,z,white:pic,over:make(4,L.face),shut:L.blink&&!o.still?make(5,L.face+'*'):null,rear:L.p.rear?{im,p:L.p.rear}:null};}
// where everything is at the moment t: step of the ride, place (to the right, down), tilt; lean = how far a figure that stands on a board leans to keep its balance
// who stands on the skateboard has a movement of his own (c = the figure): Felix bounces in his knees, Harry stays low and still and pushes forward, Penny rocks gently, Coco leans into long calm curves, Finn wobbles, Pip balances carefully. sq = how tall the figure is at the moment (it gives in the knees, the feet stay)
const SKATE={fox:s=>({lean:1.6*s(1.24),sq:1+.026*s(.62)}),hare:s=>({lean:1.4+.9*s(1.5),sq:1-.008+.008*s(.5)}),panda:s=>({lean:1.7*s(2.6),sq:1+.008*s(1.3)}),cat:s=>({lean:2.8*s(3.2),sq:1+.008*s(1.6,1)}),frog:s=>({lean:2.6*s(1.6)+1.2*s(.9,.8),sq:1+.012*s(.8)}),penguin:s=>({lean:1.1*s(1.9)+.7*s(.8),sq:1+.012*s(1.9,.5)})};
const moment=(r,t,c)=>{const R=RIDES[r],T=ROUND[r],i=T?Math.floor(t/T*R.n+1e-6)%R.n:0,[x,y,a]=R.move[i],s=(p,q=0)=>Math.sin(t*TAU/p+q);return {i,x,y:y+(R.fly?-HIGH-5*s(2.8):0)+(ROLL[r]||0)*s(.31),deg:a+(R.fly?1.5*s(3.7,.6):0),lean:R.feet?1.2*s(1.9)+.6*s(1.15,.8):0,...(r==='skate'&&SKATE[c]?SKATE[c](s):null)};};
// the slime trail lies on the ground (gone = how far the ground has moved) and fades out behind the snail
const slime=(g,S,im,gone)=>{const q=g.getTransform().a,len=760,x0=-110-len,t=canvas(6,len*q,S.h*q),w=t.canvas.width,h=t.canvas.height;for(let x=-(((gone+x0)%S.w+S.w)%S.w);x<len;x+=S.w){const a=Math.round(x*q);t.drawImage(im,a,0,Math.round((x+S.w)*q)-a,h);}
 const l=t.createLinearGradient(0,0,w,0);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(.25,'rgba(0,0,0,.5)');l.addColorStop(.5,'#000');t.globalCompositeOperation='destination-in';t.fillStyle=l;t.fillRect(0,0,w,h);g.drawImage(t.canvas,x0,S.y,w/q,h/q);};
function mount(g,p,t,gone=0,m=moment(p.r,t,p.S.F.w),skip=''){const {r,z}=p,R=RIDES[r],on=c=>g.drawImage(c,O[0],O[1],c.width/z,c.height/z),him=f=>{g.save();if(R.feet){const k=Math.tan(m.lean*RAD),q=m.sq||1;g.transform(1,0,-k,q,R.feet[1]*k,R.feet[1]*(1-q));}f();g.restore();};
 if(gone!==null){const x=R.box[0]+R.box[2]/2,b=R.box[2]*(R.fly?.4:.46)*(1+m.y/400);g.drawImage(SOFT,x-b*1.12,-26,b*2.24,52);if(R.slime)slime(g,R.slime,got(rp('schleim')),gone);}
 g.save();g.translate(m.x,m.y);g.rotate(m.deg*RAD);him(()=>on(p.white));if(p.rear){const q=p.rear.p;g.drawImage(p.rear.im,q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8]);}step(g,got(G(p.S,rp('r_'+r))),R,m.i);
 for(const n in R.extra||{}){if(n===skip)continue;const S=R.extra[n],u=rp('r_'+r+'_'+n);step(g,got(n==='flame'?u:G(p.S,u)),S,Math.floor(t/S.sec*S.n+1e-6)%S.n);}him(()=>on(p.shut&&t%3.4>3.27?p.shut:p.over));
 if(R.rad){const im=got(G(p.S,rp('rad_'+r))),h=R.rad.r;for(const [x,y,s] of R.rad.at){g.save();g.translate(x,y);g.scale(s,s);g.rotate(t*TAU/R.rad.sec/s);g.drawImage(im,-h,-h,2*h,2*h);g.restore();}}g.restore();}
const FIRST={"fox":["lauf1"],"hare":["lauf1"],"panda":["lauf2"],"cat":["lauf2"],"frog":["lauf0"],"penguin":["lauf0"]}, NEEDS={"fox":[{"":"k0","cap":"k1 sachen","band":"k2","bow":"k0 sachen","party":"k1 sachen","flowers":"k3 sachen","pirate":"k1 sachen","wizard":"k1 sachen","crown":"k3 sachen","jester":"k1 sachen","bunny":"k0 sachen","witch":"k1 sachen","santa":"k1 sachen"},{"stache":"sachen","shades":"augen sachen","nerd":"augen sachen","heartg":"augen sachen","starg":"augen sachen","mask":"sachen"}],"hare":[{"":"k0 ohren","cap":"k1 sachen","band":"k2 ohren","bow":"k0 sachen ohren","party":"k1 sachen","flowers":"k3 sachen ohren","pirate":"k1 sachen","wizard":"k1 sachen","crown":"k3 sachen ohren","jester":"k1 sachen","bunny":"k0 sachen ohren","witch":"k1 sachen","santa":"k1 sachen"},{"stache":"sachen","shades":"augen sachen","nerd":"augen sachen","heartg":"augen sachen","starg":"augen sachen","mask":"sachen"}],"panda":[{"":"k0 ohren","cap":"k1 sachen","band":"k2 ohren","bow":"k0 sachen ohren","party":"k1 sachen","flowers":"k3 sachen ohren","pirate":"k1 sachen","wizard":"k1 sachen","crown":"k3 sachen ohren","jester":"k1 sachen","bunny":"k0 sachen ohren","witch":"k1 sachen","santa":"k1 sachen"},{"stache":"sachen","shades":"augen sachen","nerd":"augen sachen","heartg":"augen sachen","starg":"augen sachen","mask":"sachen"}],"cat":[{"":"k0 ohren","cap":"k1 sachen","band":"k2 ohren","bow":"k0 sachen ohren","party":"k1 sachen","flowers":"k3 sachen ohren","pirate":"k1 sachen","wizard":"k1 sachen","crown":"k3 sachen ohren","jester":"k1 sachen","bunny":"k0 sachen ohren","witch":"k1 sachen","santa":"k1 sachen"},{"stache":"sachen","shades":"augen sachen","nerd":"augen sachen","heartg":"augen sachen","starg":"augen sachen","mask":"sachen"}],"frog":[{"":"k0","cap":"k1 sachen","band":"k2","bow":"k0 sachen","party":"k1 sachen","flowers":"k3 sachen","pirate":"k1 sachen","wizard":"k1 sachen","crown":"k1 sachen","jester":"k1 sachen","bunny":"k0 sachen","witch":"k1 sachen","santa":"k1 sachen"},{"stache":"sachen","shades":"augen sachen","nerd":"augen sachen","heartg":"augen sachen","starg":"augen sachen","mask":"augen sachen"}],"penguin":[{"":"k0","cap":"k1 sachen","band":"k2","bow":"k0 sachen","party":"k1 sachen","flowers":"k3 sachen","pirate":"k1 sachen","wizard":"k1 sachen","crown":"k3 sachen","jester":"k1 sachen","bunny":"k0 sachen","witch":"k1 sachen","santa":"k1 sachen"},{"stache":"sachen","shades":"augen sachen","nerd":"augen sachen","heartg":"augen sachen","starg":"augen sachen","mask":"augen sachen"}]};
// fetches them at once, side by side with the numbers of the figure
const early=(c,w,r)=>{if(r){packOf('ritt_klein').catch(()=>{});all(['r_'+r,'front_'+r,'rad_'+r,'r_'+r+'_trunk','r_'+r+'_flame'].filter(x=>ONE[x]).map(x=>IM+'ritt/'+x+'.webp')).catch(()=>{});}new Set([...(r?[AT[IM+c+'/ritt_'+r+'.webp'][0].slice(c.length+1)]:FIRST[c]),...(NEEDS[c][0][w.hat||'']+' '+(NEEDS[c][1][w.face||'']||'')+(w.neck&&!r?' arm_lauf':'')).trim().split(/ +/)]).forEach(p=>packOf(c+'_'+p).catch(()=>{}));};
return {mark:V,early,rank,line:LINE,fetch:L=>Promise.all(L.map(u=>AT[u]?packOf(AT[u][0]):0)),spec,show,moment,ready1:ready,pin,partsOf,tidy,cool:L=>{for(const u of L){const e=MEM.get(u);if(e)e.t=-1e9;}},used:()=>[full/1e6,room/1e6,MEM.size,PIN.size],bodyFile,armFile,riderFaces,RIDES:()=>RIDES,ground,figure,rides,suit,ready,clip,at,walkReady,walkThere,walk,shadow,hurdle,rideReady,rider,mount,probe:(g,p,[x,y,deg])=>mount(g,p,0,null,{i:0,x,y,deg,lean:0}),load,got,all,facesOf,walkFiles,rideFiles,hold,set room(v){room=v;tidy();},get memory(){let n=0,q=0;for(const S of SUITS.values()){n+=Object.keys(S.heads).length;for(const c of [...Object.values(S.heads).map(h=>h.shade),...Object.values(S.edges).map(e=>e[0])])q+=c.width*c.height;}return [MEM.size,full,SUITS.size,n,q,PIN.size];}};
})();
// ---- part 2: the six figures in the game
// v1.0.39: all six runners drawn anew (js/30b, part 1 dresses them). On foot the race painter (js/36) asks draw(); cars, horses and the other rides are small
// canvases in the slots of the track (canvas), so the effects of the page stay behind and in front of them. Still pictures with an outfit are put together once (make).
// The golden look is worked out here too (part 1, gild).
(function(){
  const A=window.ANZUG, WHO=["fox","hare","panda","cat","frog","penguin"], RAD=Math.PI/180, U=.2, FLOOR=112.5, SLOT=535;   // U: units of the picture (118 high) per unit of the figure; SLOT: a slot of the track is so many units high
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), bump=(u,a,b)=>u<=a||u>=b?0:Math.sin((u-a)/(b-a)*Math.PI), soft=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); }, sheet=(w,h)=>{ const c=document.createElement("canvas"); c.width=Math.max(1,Math.ceil(w)); c.height=Math.max(1,Math.ceil(h)); return c; };
  const calm=()=>document.body.classList.contains("focus")||matchMedia("(prefers-reduced-motion: reduce)").matches;
  const plus=(w,gold)=>gold?[...(w||[]),"gold"]:w||[], key=w=>(w||[]).slice().sort().join("+");   // the golden look travels with the outfit
  const HAT=/^(cap|band|bow|party|flowers|pirate|wizard|crown|jester|bunny|witch|santa)$/, NECK=/^(bowtie|scarf)$/, FACES=/^(heartg|mask|nerd|shades|stache|starg)$/;
  const wearOf=w=>{ const o={hat:"",face:"",neck:"",gold:""}; (w||[]).forEach(k=>{ if(k&&(k==="gold"||HAT.test(k)||NECK.test(k)||FACES.test(k))) o[k==="gold"?"gold":HAT.test(k)?"hat":NECK.test(k)?"neck":"face"]=k; }); return o; };
  const FIG={}, get=c=>A.figure(c).then(F=>FIG[c]=F), suitOf=(c,wear)=>FIG[c]?A.suit(FIG[c],wearOf(wear)):null;
  // ---- what belongs to the movement n: sheets of the body, near arms (only under neck wear), heads
  const parts=(S,L)=>L.flatMap(p=>[A.bodyFile(S,p),...(S.wear.neck?[A.armFile(S,p)]:[])]);
  const there=(S,L,f)=>L.every(p=>A.got(A.bodyFile(S,p))&&(!S.wear.neck||A.got(A.armFile(S,p))))&&f.every(x=>S.heads[x]);
  const INFO=new WeakMap(), info=(F,n)=>{ let m=INFO.get(F); if(!m) INFO.set(F,m={}); return m[n]||(m[n]={p:A.partsOf(F,n),f:A.facesOf(F,n)}); };
  const BUSY=new Map();   // what is being fetched: never the same thing twice, a failed one again after 3 s
  function fetchAll(S,k,L,f){ const id=S.key+"|"+k, b=BUSY.get(id); if(b&&(b===1||performance.now()-b<3000)) return; BUSY.set(id,1); Promise.all([A.all(parts(S,L)),A.ready(S,f)]).then(()=>BUSY.delete(id),()=>BUSY.set(id,performance.now())); }
  const clipThere=(S,n)=>{ const q=info(S.F,n); if(there(S,q.p,q.f)) return true; fetchAll(S,n,q.p,q.f); return false; };
  // v1.0.44: the same for one stretch of a film [movement, from, to]: it needs only the sheets and faces it shows
  const cutOf=(F,n,a,b)=>{ const k=n+a+"-"+b, m=INFO.get(F)||(info(F,n),INFO.get(F)); if(m[k]) return m[k]; const c=A.clip(F,n), p=new Set(), f=new Set(), B=Math.min(b,c.n-1); for(let i=Math.min(a,B);i<=B;i++){ p.add(F.D.names[A.at(c,i,0)]); f.add(F.D.faceNames[A.at(c,i,7)]); } return m[k]={p:[...p],f:[...f]}; };
  const cutThere=(S,n,a,b)=>{ const q=cutOf(S.F,n,a,b); if(there(S,q.p,q.f)) return true; fetchAll(S,n+a,q.p,q.f); return false; };
  const faceOf=(S,f)=>{ if(S.heads[f]) return f; fetchAll(S,"f"+f,[],[f]); const g=f.replace("*",""); return S.heads[g]?g:Object.keys(S.heads)[0]; };

  // ---- the movements of the five animals, cut out of their films: [film, from, to, speed]; the films of a race end in the run again.
  // ready, set: held at the end. fast: runs in a circle. moves: after right answers in a streak, one after the other. jump: over the hurdle. trip, cheer, tired: at the hurdle, at the finish
  const ACT={
    hare:{rest:75,ready:["start",0,56],set:["start",64,108],go:["start",111,243],fast:["schnell",32,145],glad:[["richtig",1,118]],moves:[[["schnell",3,283]],[["sprung",92,226]],[["richtig",1,215]]],jump:["sprung",95,138],trip:[["stolper",94,152,1.1],["schnell",6,60]],cheer:[["jubel",25,232]],tired:[["muede",25,264]]},
    panda:{rest:93,ready:["start",0,104,1.3],set:["start",106,155],go:["start",157,300],fast:["schnell",61,173],glad:[["richtig",10,120]],moves:[[["richtig",10,130]],[["sprung",100,225]],[["schnell",3,190]]],jump:["sprung",103,147],trip:[["stolper",118,152,1.15],["stolper",196,386,1.2]],cheer:[["jubel",25,299]],tired:[["muede",25,288,1.5]]},
    cat:{rest:95,ready:["start",1,104,1.5],set:["start",107,162],go:["start",164,301],fast:["schnell",70,190],glad:[["richtig",20,145]],moves:[[["schnell",3,283]],[["sprung",86,232]],[["richtig",20,145]]],jump:["sprung",90,146],trip:[["stolper",110,155,1.25],["stolper",217,354,1.1]],cheer:[["jubel",25,279,1.15]],tired:[["muede",25,286,1.5]]},
    frog:{rest:124,ready:["start",0,12,.7],set:["start",12,24],go:["start",25,166],fast:["schnell",81,146],glad:[["richtig",8,79]],moves:[[["schnell",1,74],["lauf",0,120]],[["sprung",80,201]],[["richtig",8,79]]],jump:["sprung",84,129],trip:[["stolper",104,288,1.45]],cheer:[["jubel",25,268,1.3]],tired:[["muede",25,304,1.35]]},
    penguin:{rest:121,ready:["start",0,3],set:["start",6,36,1.2],go:["start",38,183],fast:["schnell",116,193],glad:[["richtig",20,114]],moves:[[["schnell",20,240]],[["sprung",106,252]],[["richtig",20,114]]],jump:["sprung",110,155],trip:[["stolper",102,242,1.2]],cheer:[["jubel",25,295,1.35]],tired:[["muede",25,286,1.4]]} };
  // ---- the comic signs: where each belongs beside the head (from the neck), and at which picture of a film it comes: one at a time, once, for about a second
  const SPOT={fox:{staunt:[154,-192],denkt:[158,-190],jubelt:[82,-120],pustet:[-124,-80]},hare:{staunt:[158,-205],denkt:[160,-206],jubelt:[65,-131],pustet:[-124,-80]},panda:{staunt:[152,-196],denkt:[154,-198],jubelt:[71,-122],pustet:[-126,-80]},
    cat:{staunt:[152,-202],denkt:[154,-203],jubelt:[70,-131],pustet:[-138,-128]},frog:{staunt:[152,-202],denkt:[154,-203],jubelt:[70,-131],pustet:[-130,-90]},penguin:{staunt:[126,-180],denkt:[128,-182],jubelt:[50,-122],pustet:[-136,-88]}};
  const CUE={hare:[["stolper",96,"staunt"],["jubel",28,"jubelt"],["muede",46,"pustet"]],panda:[["stolper",119,"staunt"],["jubel",48,"jubelt"],["muede",80,"pustet"]],cat:[["stolper",112,"staunt"],["jubel",98,"jubelt",34,112,16],["muede",80,"pustet"]],
    frog:[["stolper",150,"denkt"],["jubel",132,"jubelt"],["muede",100,"pustet",-14,-46]],penguin:[["stolper",138,"staunt"],["jubel",152,"jubelt"],["muede",100,"pustet"]]};
  const FACE={staunt:"staunt",denkt:"denkt",pustet:"pustet",panda:{staunt:"huch"}}, EARS={hare:{staunt:[37,34],denkt:[31,8],pustet:[-7,-6],lacht:[16,18]},panda:{huch:[5,5],denkt:[3,-3],pustet:[-2,-1],lacht:[2,2]},cat:{staunt:[7,8],denkt:[5,-12],pustet:[-9,-8],lacht:[3,-2]}};
  const SIGNS={strahl1:[47.62,71.34],strahl2:[47.62,79.24],strahl3:[47.62,68.7],tropfen:[55.53,71.34],ruf:[73.97,142.48],frage:[113.78,166.48]}, signPic=n=>"img/fig/ritt/s_"+n+".webp";
  const LONG={staunt:1460,denkt:1770,jubelt:1330,pustet:1590}, say=(r,m,now,o)=>{ if(r.say&&now-r.sayAt<LONG[r.say]&&r.say!=="denkt") return; r.say=m; r.sayAt=now; r.sayO=o||[0,0,0]; };
  // v1.0.41: they pop up like on a spring: far too big, a little too small, right (about half a second), tall while they grow and wide while they come back, and they rock a little.
  // At the end they swell once more and are gone. pop: [width, height, rocking] at the second t, a = when it begins. In quiet mode they simply grow and shrink
  const pop=(t,a,hold)=>{ const u=t-a; if(u<=0) return [0,0,0]; const o=clamp((u-.26-hold)/.18,0,1); if(calm()){ const s=soft(u/.2)*(1-o); return [s,s,0]; }
    const e=Math.exp(-6.6*u), q=e*Math.sin(20*u), s=(1-e*Math.cos(20*u))*(1+1.7*o*o-2.7*o*o*o); return [Math.max(0,s*(1-.24*q)),Math.max(0,s*(1+.32*q)),13*Math.exp(-5*u)*Math.sin(15*u)]; };
  // k = its size, from = what it grows out of: .5 its foot, -.5 its top (the drop hangs)
  const sign=(g,n,x,y,k,p,deg,from=.5)=>{ const im=p[1]<.02?null:A.got(signPic(n)); if(!im) return; const [w,h]=SIGNS[n]; g.save(); g.translate(x,y); g.rotate(deg*RAD); g.translate(0,h*from*k); g.rotate(p[2]*RAD); g.scale(k*p[0],k*p[1]); g.drawImage(im,-w/2,-h/2-h*from,w,h); g.restore(); };
  function speak(g,c,m,t,x,y,hat,O){ const T=(hat==="witch"||hat==="wizard"?38:hat==="cap"?31:c==="fox"?17:hat?20:0)+O[2], P=SPOT[c][m]; x+=P[0]+O[0]; y+=P[1]+O[1];
    if(m==="staunt") sign(g,"ruf",x,y,1.25,pop(t,.04,.95),9); else if(m==="denkt") sign(g,"frage",x,y,1.18,pop(t,.1,1.2),6);
    else if(m==="jubelt") [9,34,59].forEach((a,i)=>{ const v=(a+T)*RAD, e=112+10*clamp(t/.4,0,1); sign(g,"strahl"+(i+1),x+Math.sin(v)*e,y-Math.cos(v)*e,1.25,pop(t,.08*i,.7),a+T); });
    else sign(g,"tropfen",x,y+34*clamp((t-.25)/1.1,0,1)+(hat==="santa"?24:0),1.5,pop(t,.12,1),14,-.5); }
  // when the player gets one while running or riding: "!" overtaken, "?" thinking for long, rays when passing somebody, a drop when the time runs out
  function watch(r,o,now){ const w=o.think; if(o.wow&&!r.wow) say(r,"staunt",now); if(o.pass&&!r.pass) say(r,"jubelt",now);
    if(r.say==="denkt"&&r.q!==o.q) r.say=""; if(w&&r.q!==o.q&&w[0]>Math.max(3.2,Math.min(6,w[1]*.36))){ r.q=o.q; if(now-(r.qAt||-1e9)>11000){ r.qAt=now; say(r,"denkt",now); } } if(w&&r.late!==o.q&&w[0]>w[1]*.8){ r.late=o.q; say(r,"pustet",now); }
    if(GLAD>r.sayAt&&(r.say==="denkt"||r.say==="pustet")) r.say=""; r.wow=o.wow; r.pass=o.pass; }

  // ---- extras of the player after right answers. Felix shows a short number in the air (the camera, js/113, lifts him: air); the others play the movements of their own character (moves)
  const NUM={hurra:{T:.72,h:92},salto:{T:.86,h:120},dreh:{T:.8,h:92},rad:{T:.92,h:110},doppel:{T:1.12,h:170}}, ROUND=["hurra","salto","dreh","doppel","rad"], OVER=["salto","weit","dreh"];
  let MV=null, GLAD=-1e9, JK="weit", jn=0, FELL=false, SKIP=0, WISH=null, SHOWY=false, LIVE="";
  function streak(n){ const now=performance.now(); GLAD=now; if(n<2) SKIP=n===1&&FELL?1:0; const fell=FELL; FELL=false; if(LIVE!=="fox"){ WISH=calm()?null:{n:n<2?-1:n-2,fell}; return; } MV=n-2+SKIP<0||calm()?null:{k:ROUND[(n-2+SKIP)%5],t0:now+90}; }   // 90 ms: first the short step back (js/113)
  function hurdle(){ JK=calm()?"weit":FELL?"hurra":OVER[jn++%3]; FELL=false; MV=null; WISH=null; }
  const moved=now=>MV?(now-MV.t0)/1000/NUM[MV.k].T:-1, busy=()=>!!MV||SHOWY;
  function air(now){ const u=moved(now); if(u>=1) MV=null; if(u<=0||u>=1) return 0; const a=clamp((u-.1)/.8,0,1); return NUM[MV.k].h*4*a*(1-a); }
  // Felix at the moment u (0..1) of a number: pose, face, turn of the whole cut-out (degrees), turn like a card (degrees). null = he runs (crouching before, landing after)
  function number(k,u){ const a=.12, z=.88; if(u<a||u>z) return null; const v=(u-a)/(z-a), e=.35*v+.65*soft(v);
    return k==="salto"?{b:"tuck",face:"jubelt",rot:360*e} : k==="doppel"?{b:"tuck",face:"jubelt",rot:720*e} : k==="rad"?{b:"cheer",face:"jubelt",rot:360*e} : k==="dreh"?{b:"fist",face:"lacht",card:360*e} : {b:"fist",face:"lacht",rot:-9*Math.sin(v*Math.PI*2)}; }

  // ---- who can be painted
  // v1.0.44: in this order: what he runs with (then he can be painted: need = true), how he crouches at the start (READY.set, the player before his rivals), how he pushes off (READY.all), and for the player everything else, while nothing more urgent is going on
  const FOXFACES=["froh","froh*","ehrgeizig","ehrgeizig*","lacht","autsch","jubelt","muede","staunt","denkt","pustet"];
  const READY={}, readyKey=(c,wear,gold,me)=>c+"|"+key(plus(wear,gold))+(me?"|me":""), started=(c,wear,gold,me,what)=>!!(READY[readyKey(c,wear,gold,me)]||{})[what];
  function need(c,wear,gold,me){ wear=plus(wear,gold); const k=c+"|"+key(wear)+(me?"|me":""), r=READY[k]; if(r){ if(r.ok) return true; if(!r.bad||performance.now()-r.bad<3000) return false; }
    const n=READY[k]={ok:false,set:false,all:false,bad:0}; if(WHO.includes(c)) plainPic("stand_"+c); if(A.early&&WHO.includes(c)) A.rank(1,()=>A.early(c,wearOf(wear))); get(c).then(F=>{ const S=A.suit(F,wearOf(wear)), fox=c==="fox", M=ACT[c], run=fox?{p:["lauf1"],f:["froh"]}:info(F,"lauf");
      const cut=s=>cutOf(F,s[0],s[1],s[2]), set=fox?[{p:["ready","set","stand"],f:["ehrgeizig"]}]:[cut(M.ready),cut(M.set)], off=fox?[{p:["lauf2"],f:[]}]:[cut(M.go),info(F,"stand")];
      const first=A.rank(1,()=>Promise.all([A.all(parts(S,run.p)),A.ready(S,run.f)])), down=A.rank(me?1.5:2,()=>A.all(parts(S,set.flatMap(q=>q.p)))), away=A.rank(2,()=>Promise.all([A.all(parts(S,off.flatMap(q=>q.p))),A.all(Object.keys(SIGNS).map(signPic))])), faces=L=>A.ready(S,[...new Set(L.flatMap(q=>q.f))]);
      [down,away].forEach(p=>p.catch(()=>{}));
      return first.then(()=>{ n.ok=true; return down; }).then(()=>faces(set)).then(()=>{ n.set=true; return away; }).then(()=>faces(off)).then(()=>{ n.all=true;
        // the rest while nothing else is going on, so the first jump does not have to wait
        if(me){ const T=fox?[()=>A.all(parts(S,["trip","tired","cheer","fist","tuck","sprung"]))].concat(FOXFACES.map(x=>()=>A.ready(S,[x]))):["sprung","stolper","richtig","schnell"].map(m=>()=>A.walkReady(S,m)).concat(["staunt","denkt","pustet","lacht"].map(x=>()=>A.ready(S,[(FACE[c]||{})[x]||x]))).concat(["jubel","muede"].map(m=>()=>A.fetch(parts(S,info(F,m).p))));
          (function next(){ const t=T.shift(); if(t) A.rank(3,t).catch(()=>{}).then(()=>setTimeout(next,60)); })(); } }); }).catch(()=>{ n.bad=performance.now(); }); return false; }

  // ---- Felix, put together picture by picture (as since v1.0.34)
  const ROOM=[-330,-640,720,800], own=(F,p,j)=>F.D.own[p][j], pose=(F,p,cell=0)=>({p,cell,k:0,q:1,N:own(F,p,cell).slice(),E:[0,0],face:"froh",up:0,roll:null,sy:1,room:ROOM,x0:p==="ready"||p==="set"?20:4,w:p==="stand"?78:92});
  function leap(F,s){ const n=Object.keys(F.D.own.sprung).length, x=clamp(s,0,1)*(n-1), a=Math.min(n-2,Math.floor(x)), b=pose(F,"sprung",Math.round(x)), P=own(F,"sprung",a), Q=own(F,"sprung",a+1); b.N=P.map((v,i)=>v+(Q[i]-v)*(x-a)); return b; }
  function fox(F,r,mode,t,o,now,dt){ let b, face="froh", up=0, sq=1, lean=0, nod=0, N=null; const was=r.k, quiver=(u,s,d)=>Math.sin(u*s)*Math.exp(-u*d);
    if(mode===2||mode===3){ r.ph=(r.ph+dt/(.47*(1-.2*r.gas)))%1; b=pose(F,r.gas>.62?"lauf2":"lauf1",Math.floor(r.ph*16)%16); lean=4*r.gas-1; if(r.gas>.75) face="ehrgeizig";
      if(was===1&&!calm()){ r.go=now; r.lean=15; } if(now-r.go<300) sq=1+.08*bump((now-r.go)/1000,0,.3);   // pushes off at the start
      if(o.me){ const u=moved(now); if(u>=0&&u<1){ N=number(MV.k,u); r.mv=MV.k; if(N){ b=pose(F,N.b); face=N.face; lean=0; } else sq=u<.5?1-.16*bump(u,0,.12):1; }
        else if(r.mv){ if(r.mv==="doppel"||r.mv==="hurra") say(r,"jubelt",now); r.mv=""; r.land=now; }
        if(was===4) r.land=now; if(!N&&now-GLAD<950) face="lacht"; } }
    else if(mode===4){ const s=clamp(t/.85,0,1); if(o.me) N=number(JK,JK==="weit"?-1:s); b=N?pose(F,N.b):leap(F,s); face=N?N.face:"lacht"; up=36*4*s*(1-s); r.ph=.5; if(!N){ sq=1+.06*Math.sin(s*Math.PI)-.12*bump(s,0,.12); lean=7*(s-.35); } }
    else if(mode===5){ b=pose(F,"trip"); lean=8*quiver(t,13,2.4); up=26*bump(t,0,.3); face="autsch"; if(o.me){ FELL=true; if(was!==5) r.say=""; } }
    else if(mode===6){ b=pose(F,"cheer"); face="jubelt"; const u=t%1.6; up=46*bump(u,.12,.52)+30*bump(u,.64,.96); sq=1-.08*bump(u,0,.14)-.07*bump(u,.52,.64)-.05*bump(u,.96,1.1); if(was!==6){ r.say=""; say(r,"jubelt",now+120,[32,116,0]); } }
    else if(mode===7){ b=pose(F,"tired"); const q=(1-Math.cos(Math.PI*t*(o.me?2.8:1)))/2; sq=1-.035*q; nod=3*q; face="muede"; if(was!==7){ r.say=""; say(r,"pustet",now); } }
    else if(mode===1){ if(o.me) FELL=false; if(!o.set) r.set=now; b=pose(F,o.set?"set":"ready"); const e=(now-r.set)/1000, q=(1-Math.cos(2*Math.PI*t))/2; sq=o.set?1-.07*(1-soft(e/.16)):1-.03*q; lean=o.set?-2.5*soft((e-.16)/.3):-1.5*q; face="ehrgeizig"; }
    else { b=pose(F,"stand"); const q=(1-Math.cos(Math.PI*t))/2; sq=1+.014*q; if(o.end) face="lacht"; }
    if((face==="froh"||face==="ehrgeizig")&&now>r.blink){ if(now>r.blink+120) r.blink=now+2200+Math.random()*2600; else face+="*"; }
    if(mode===2&&was===5&&o.me) say(r,"pustet",now);
    if(r.land&&now-r.land<230&&!N) sq*=1-.15*Math.sin((now-r.land)/230*Math.PI);   // the landing gives a little
    r.lean+=(lean-r.lean)*(mode===5?1:1-Math.exp(-dt*9)); if(N) r.lean=0;
    b.k=-Math.tan(r.lean*RAD); b.q=sq; b.nod=nod; b.lean=r.lean; b.face=face; b.up=up; b.trick=N; b.pk=mode+(N?N.b:o.set&&mode===1?"set":""); return b; }

  // ---- the other five: a list of cuts of their films is played one after the other
  const LEN={};
  function film(S,r,c,mode,t,o,now,dt){ const M=ACT[c], F=S.F, was=r.k, first=mode!==was, seg=(a,x)=>({c:a[0],a:a[1],b:a[2],v:a[3]||1,...x}), go=(L,x={})=>{ r.L=L.map((a,i)=>seg(a,i===L.length-1?x:{})); r.i=0; r.pos=r.L[0].a; r.last=r.pos-1; };
    const base=()=>{ const f=!o.slow&&r.gas>(r.fast?.55:.66)&&clipThere(S,"schnell"); r.fast=f; return f?seg(M.fast,{loop:1}):{c:"lauf",a:0,b:LEN[c]||(LEN[c]=A.clip(F,"lauf").n-1),v:1+.12*(r.gas-.5),loop:1}; };
    if(mode===1){ if(first||r.setNow!==!!o.set){ r.setNow=!!o.set; go([o.set?M.set:M.ready],{hold:1}); r.say=""; } if(o.me) FELL=false; }
    else if(mode===5){ if(first){ if(o.me) FELL=true; r.say=""; go(M.trip); } }
    else if(mode===6){ if(first){ r.say=""; go(M.cheer,{back:25}); } }
    else if(mode===7){ if(first){ r.say=""; go(M.tired,{back:M.rest}); } }
    else if(mode===0){ if(first&&was!==7){ r.say=""; r.L=null; } }
    else if(mode===4){ r.L=null; }
    else { if(was===1&&!calm()) go([M.go]); else if(was===4&&clipThere(S,M.jump[0])) go([[M.jump[0],M.jump[2],Math.min(M.jump[2]+34,A.clip(F,M.jump[0]).n-1)]]); else if(first&&was!==5) r.L=null;
      if(o.me&&WISH&&was!==4){ const W=WISH; WISH=null; const L=W.n<0?M.glad:M.moves[W.n%M.moves.length]; if(L.every(a=>clipThere(S,a[0]))){ go(L); r.show=now; } } }
    let q; if(mode===4){ const s=clamp(t/.85,0,1); if(clipThere(S,M.jump[0])) q={c:M.jump[0],p:M.jump[1]+s*(M.jump[2]-M.jump[1]),air:.12}; else q={c:"lauf",p:0}; }
    else { let e=r.L&&r.L[r.i]; if(e&&!cutThere(S,e.c,e.a,e.b)){ e=null; if(mode===2) r.L=null; }
      if(!e){ const b=mode!==2?clipThere(S,"stand")?{c:"stand",a:0,b:A.clip(F,"stand").n-1,v:1,loop:1}:{c:"lauf",a:0,b:1,v:0,wait:1}:base(); if(r.loop!==b.c){ r.loop=b.c; r.lp=b.a; } r.lp+=dt*60*b.v; if(r.lp>b.b) r.lp=b.a+(r.lp-b.a)%(b.b-b.a); q={c:b.c,p:r.lp,wait:b.wait}; }
      else { r.loop=""; r.pos+=dt*60*e.v; if(r.pos>e.b){ if(e.back!=null){ r.pos=e.back+(r.pos-e.b)%(e.b-e.back); r.last=e.b; } else if(e.hold) r.pos=e.b; else if(r.i<r.L.length-1){ r.i++; r.pos=r.L[r.i].a; } else { r.L=null; r.pos=e.b; } } q={c:e.c,p:r.pos,cut:r.i};
        for(const u of CUE[c]) if(u[0]===e.c&&r.last<u[1]&&r.pos>=u[1]&&(o.me||mode===6)) say(r,u[2],now,[u[3]||0,u[4]||0,u[5]||0]); r.last=r.pos; } }
    const b=A.spec(F,q.c,Math.round(q.p)); if(q.air!=null) b.up*=q.air; b.pk=q.c+(q.cut||0); r.on=q.c; b.wait=q.wait;
    if(o.me&&mode===2&&r.on!=="stolper"&&now-GLAD<950&&/^(froh|ehrgeizig|flott)\*?$/.test(b.face)) b.want="lacht";
    return b; }

  // ---- the race
  const ST=new WeakMap();
  // v1.0.44: the plain picture of the figure (img/stand_, img/run_), for the moment until his pictures are there
  const PLAIN={}; function plainPic(n){ return PLAIN[n]||(PLAIN[n]=Object.assign(new Image(),{fetchPriority:"high",src:"img/"+n+".webp"})); }
  function still(g,A0,ox,oy,c,mode){ const k=mode===2||mode===4?"run":"stand", im=plainPic(k+"_"+c), z=A0*U, F=FRAME[k]; if(!im.complete||!im.naturalWidth) return; g.setTransform(z,0,0,z,ox+A0*46.5,oy+A0*FLOOR); shadow(g,4,80); g.imageSmoothingQuality="high"; g.drawImage(im,...F); }
  function draw(g,A0,ox,oy,c,mode,t,o){ const S=suitOf(c,plus(o.wear,o.gold)); if(!S) return still(g,A0,ox,oy,c,mode); const now=performance.now(), id=o.key||o; let r=ST.get(id);
    if(!r||r.c!==c) ST.set(id,r={c,ph:Math.random(),gas:.5,lean:0,at:now,k:-1,ox:0,oy:0,oa:0,px:0,py:0,pa:0,blink:now+1500,lp:0,pos:0,last:0});
    const dt=clamp((now-r.at)/1000,0,.05); r.at=now; r.gas+=(clamp(o.fast==null?.5:o.fast,0,1)-r.gas)*(1-Math.exp(-dt*4)); const z=A0*U;
    g.setTransform(z,0,0,z,ox+A0*46.5,oy+A0*FLOOR);
    if(mode===2&&!o.me){ burn(g,r,o.fire,now,FIRE[c]?c:"run",0); if(strip(g,c,S,z,now,r,o)){ r.k=mode; return; } }
    if(!there(S,c==="fox"?["lauf1"]:info(S.F,"lauf").p,[])||!Object.keys(S.heads).length) return still(g,A0,ox,oy,c,mode);
    let b=c==="fox"?fox(S.F,r,mode,t/1000,o,now,dt):film(S,r,c,mode,t/1000,o,now,dt); if(c==="fox"&&!there(S,[b.p],[])){ fetchAll(S,"b"+b.p,[b.p],[]); b=Object.assign(pose(S.F,"lauf1",Math.floor(r.ph*16)%16),{k:b.k,q:b.q,nod:b.nod,lean:b.lean,face:b.face,up:b.up,trick:null,pk:"warten",wait:mode<2}); } if(b.wait&&!o.gold&&!(o.wear&&o.wear.length)) return still(g,A0,ox,oy,c,mode); const N=b.trick;
    // faces and signs of the player; while a film with a face of its own is on, only the sign shows
    if(o.me&&mode===2&&!N) watch(r,o,now); const m=r.say&&now-r.sayAt<LONG[r.say]?r.say:""; if(!m) r.say="";
    if(o.me) SHOWY=mode===2&&(b.up>25||!!b.roll||(c==="penguin"&&b.p==="f_rutsch"));
    if(o.me&&mode===2&&!N&&m&&m!=="jubelt"&&(c==="fox"||!r.L)) b.want=(FACE[c]||{})[m]||FACE[m];
    if(b.want){ b.face=b.want; const e=(EARS[c]||{})[b.want]; if(e) b.E=e; } b.face=faceOf(S,b.face); if(!there(S,[b.p],[])) fetchAll(S,'b'+b.p,[b.p],[]); if(!b.face||!A.got(A.bodyFile(S,b.p))) return;
    // the head glides from one pose to the next, so a change of pose does not jerk
    const n=b.N; r.k=mode; if(N||b.roll){ r.ox=r.oy=r.oa=0; } if(r.pk!==b.pk){ if(r.pk&&!N&&!b.roll){ r.ox=r.px-n[0]; r.oy=r.py-n[1]; r.oa=r.pa-n[2]; if(Math.hypot(r.ox,r.oy)>90||Math.abs(r.oa)>50) r.ox=r.oy=r.oa=0; } r.pk=b.pk; } const f=Math.exp(-dt*17); r.ox*=f; r.oy*=f; r.oa*=f; r.px=n[0]+r.ox; r.py=n[1]+r.oy; r.pa=n[2]+r.oa;
    const lift=(o.lift||0)/U+b.up, sh=1-Math.min(.45,lift/360);
    if(mode!==2||o.me) burn(g,r,o.fire&&(mode===2||mode===4)&&!N&&!SHOWY,now,FIRE[c]?c:"run",b.up);   // while he plays a number in the air the flame lets go of him
    g.save(); g.translate(0,(o.lift||0)/U); shadow(g,b.x0,b.w*sh); g.restore();
    let hx=r.px, hy=r.py, ha=r.pa; if(c==="fox"){ hx=r.px+r.py*b.k; hy=r.py*b.q; ha=r.pa+b.lean*.55+b.nod; } b.N=[hx,hy,ha];
    g.save(); if(N&&(N.rot||N.card)){ const cy=N.b==="cheer"?-190:N.b==="tuck"?-165:-180, k=N.card?Math.cos(N.card*RAD):1; g.translate(16,cy); g.rotate((N.rot||0)*RAD); g.scale(Math.abs(k)<.07?(k<0?-.07:.07):k,1); g.translate(-16,-cy); }
    A.show(g,S,b); g.restore();
    if(m&&!N){ if(b.roll){ const a=b.roll[0]*RAD, X=hx-b.roll[1], Y=hy-b.roll[2]; hx=b.roll[1]+X*Math.cos(a)-Y*Math.sin(a); hy=b.roll[2]+X*Math.sin(a)+Y*Math.cos(a); } speak(g,c,m,(now-r.sayAt)/1000,hx,hy*b.sy-b.up,S.wear.hat,r.sayO); } }
  // v1.0.43: the streak flame burns on the ground: at the feet, the tyres or the hooves (js/30a). It springs out, and shrinks away again. FIRE = where its front edge is, one line for each pair of feet or wheels: [x, y, size].
  // In the air it goes along with the feet, a little smaller and pointing down. The rocket keeps its blue flame at the nozzle, other rides with an effect of their own have none
  const FIRE={run:[[34,4,1]],fox:[[34,4,1]],kart:[[-236,8,1.08],[290,8,.8]],horse:[[-120,6,1.05],[196,6,.72]],skate:[[-88,4,.92],[182,4,.66]],skates:[[-164,4,.92],[234,4,.7]],hover:[[-138,16,.95]],turtle:[[-128,6,1],[236,6,.7]],snail:[[-176,4,1]],elephant:[[-96,6,1.05],[214,6,.75]],rocket:[]};
  const quiet=()=>document.body.classList.contains("focus");
  function burn(g,r,on,now,ride,up,tone){ const F=FIRE[ride]; if(!F) return; const dt=clamp((now-(r.fa||now))/1000,0,.05); r.fa=now; let v=r.fg||0; if(quiet()) on=false; if(calm()) v=on?1:0; else { r.fv=(r.fv||0)+((on?1:0)-v)*(on?260:700)*dt; r.fv*=Math.exp(-(on?17:40)*dt); v=clamp(v+r.fv*dt,0,1.25); if(!on&&v<.4) v=r.fv=0; } r.fg=v;
    if(!v) return; const t=calm()?0:now/1000; if(ride==="rocket") return PFX.flame(g,-262,-228-up,.62,0,t,v,tone); const e=FLY[ride]?0:clamp(up/70,0,1); F.forEach(([x,y,s],k)=>PFX.ground(g,x,y-up,s*(1-.22*e),-.3*e,t,v,k*3)); }
  let SH=null; function shadow(g,x,w){ if(!SH){ SH=sheet(128,16); const q=SH.getContext("2d"); q.fillStyle="rgba(0,0,0,.17)"; q.beginPath(); q.ellipse(64,8,63,7,0,0,Math.PI*2); q.fill(); } g.drawImage(SH,x-w*1.25,-9,w*2.5,24); }

  // ---- racers who only run (rivals, class race): one round of steps, put together once for this size, then only laid down
  const STRIP=new Map(), CROP=[-235,-640,480,664];
  function round(F){ if(F.round) return F.round; const c=A.clip(F,"lauf"), v=(i,j)=>A.at(c,i,j); let best=[1e9,0,28]; for(let a=0;a<40;a++) for(let b=a+14;b<Math.min(c.n,a+64);b++){ if(v(a,0)!==v(b,0)||v(a,1)!==v(b,1)) continue; let shut=0; for(let i=a;i<b;i++) if(F.D.faceNames[v(i,7)]!==F.D.faceNames[v(a,7)]) shut=1; const d=Math.abs(v(a,4)-v(b,4))+Math.abs(v(a,5)-v(b,5))+Math.abs(v(a,2)-v(b,2))*200+Math.abs(v(a,3)-v(b,3))*200+shut*40+(b-a)*.02; if(d<best[0]) best=[d,a,b]; } return F.round=[best[1],best[2]]; }
  // The pictures for a round are large. When a whole class wants them at once they would push each other out of the memory for ever, so three figures at a time get theirs and keep them until their round is finished
  const BUILD=new Map(), free=k=>{ const b=BUILD.get(k); if(b){ BUILD.delete(k); b.S.used--; A.cool(b.L); A.pin(b.L,-1); } };
  function myTurn(k,S,now){ const b=BUILD.get(k); if(b){ b.at=now; return true; } for(const [q,x] of BUILD) if(now-x.at>1500) free(q); if(BUILD.size>2) return false; const L=[...new Set(parts(S,info(S.F,"lauf").p))]; A.pin(L,1); S.used++; BUILD.set(k,{S,L,at:now}); return true; }
  function strip(g,c,S,z,now,r,o){ if(!o.bare&&!A.got(A.bodyFile(S,info(S.F,"lauf").p[0]))&&![...STRIP.keys()].some(k=>k.startsWith(S.key+"#"))) return false;
    let k=null, s=null; for(const [q,x] of STRIP) if(x.S===S.key&&x.z/z>.8&&x.z/z<1.25){ k=q; s=x; break; }
    if(!s){ k=S.key+"#"+z.toFixed(3); const [a,b]=round(S.F), n=STRIP.size>7?8:Math.min(16,Math.round((b-a)/2)); s={S:S.key,z,a,b,n,L:[]}; STRIP.set(k,s); if(STRIP.size>24){ const [q,x]=STRIP.entries().next().value; if(now-x.at>3000){ STRIP.delete(q); free(q); x.L.forEach(c=>{ c.width=c.height=0; }); } } }
    else { STRIP.delete(k); STRIP.set(k,s); } s.at=now;
    if(s.L.length<s.n){ if(!myTurn(k,S,now)||!clipThere(S,"lauf")) return false; for(let two=0;two<2&&s.L.length<s.n;two++){ const tall=/^(witch|wizard|party|jester|bunny)$/.test(S.wear.hat), y=tall?CROP[1]:-500, c=sheet(CROP[2]*z,(CROP[1]+CROP[3]-y)*z), q=c.getContext("2d"); q.setTransform(z,0,0,z,-CROP[0]*z,-y*z); q.imageSmoothingQuality="high"; s.y=y; A.show(q,S,A.spec(S.F,"lauf",Math.floor(s.a+(s.b-s.a)*s.L.length/s.n))); s.L.push(c); } if(s.L.length>=s.n) free(k); }
    if(s.L.length<s.n) return false;
    r.ph=(r.ph+clamp((now-(r.sa||now))/1000,0,.05)*60/(s.b-s.a)*(1+.12*(r.gas-.5)))%1; r.sa=now; const up=(o.lift||0)/U; if(up>4){ if(s.fly==null){ const q=A.clip(S.F,"lauf"); let best=-1; for(let i=0;i<s.n;i++){ const y=A.at(q,Math.floor(s.a+(s.b-s.a)*i/s.n),10); if(y>best){ best=y; s.fly=i; } } } r.ph=s.fly/s.n; }
    const m=s.L[o.halt?0:Math.floor(r.ph*s.n)%s.n]; if(!o.bare){ g.save(); g.translate(0,up); shadow(g,6,80*(1-Math.min(.45,up/360))); g.restore(); } g.drawImage(m,CROP[0],s.y,m.width/s.z,m.height/s.z); return true; }

  // ---- rides, karts, horses (and runners of the class race): a canvas for each. It has the place and size of the figure in units: height in % of the slot, so the scenery of the page (css) can move it.
  // BOX: what the picture shows [left, top, width, height]; SC: its size against a runner
  const BOX={kart:[-470,-710,960,760],horse:[-410,-800,860,850],unicorn:[-410,-800,860,850],elephant:[-410,-860,860,900],turtle:[-370,-850,780,900],snail:[-900,-800,1330,840],skate:[-330,-760,740,800],skates:[-330,-690,700,730],hover:[-330,-800,720,840],carpet:[-330,-820,700,860],broom:[-380,-720,760,760],rocket:[-420,-700,860,740],ufo:[-330,-720,680,760],run:[-235,-640,480,664]};
  // in a race there is room behind it for the flame and the dust [how far to the left]
  const BACK={run:600,kart:860,horse:760,unicorn:620,skate:490,skates:710,hover:500,turtle:720,elephant:780,rocket:600}, room=(r,race)=>{ const B=BOX[r], x=race&&BACK[r]; return x?[-x,B[1],B[2]+x+B[0],B[3]]:B; };
  // dust: behind the rear wheel all the time, behind a hoof when it pushes off [picture of the gallop, x, size, how many]
  const HOOF={horse:[[6,80,25,1],[10,-70,23,1],[14,-175,36,3]]}; HOOF.unicorn=HOOF.horse;
  const SC={kart:.82,horse:.95,unicorn:.95,elephant:.92,turtle:.92,snail:.92,skate:.96,skates:.92,hover:.96,carpet:.96,broom:.96,rocket:.96,ufo:.96,run:1}, FEET=2.8, FLY={hover:1,broom:1,carpet:1,rocket:1,ufo:1}, ALL=new Set(), PINS=new Map();
  function canvas(r,c,wear,pace,ground){ const e=document.createElement("canvas"), B=room(r,!!ground), s=SC[r]/SLOT*100; e.className="nfc"; e.setAttribute("aria-hidden","true"); e.dataset.r=r; e.style.height=(B[3]*s).toFixed(2)+"%"; e.style.aspectRatio=B[2]+"/"+B[3]; e.style.bottom=(FEET-(B[1]+B[3])*s).toFixed(2)+"%"; e.style.translate=(B[0]/B[2]*100+50).toFixed(2)+"%"; e.style.transformOrigin=(-B[0]/B[2]*100).toFixed(1)+"% "+(-B[1]/B[3]*100).toFixed(1)+"%";
    e.nf={r,c,box:B,dust:PFX.trail(),wear:(wear||[]).slice(),pace,ground,t:Math.random()*3,gone:0,at:0,S:null,p:null,ok:false,st:{k:-1,say:"",sayAt:-1e9,ph:Math.random(),gas:.5}}; ALL.add(e); if(!looping){ looping=true; requestAnimationFrame(loop); } return e; }
  const drop=e=>{ const n=e.nf; ALL.delete(e); if(n&&n.pins){ A.pin(n.pins,-1); n.pins=null; } if(n&&n.p){ [n.p.white,n.p.over,n.p.shut].forEach(c=>{ if(c) c.width=c.height=0; }); n.p=null; } e.width=e.height=0; };
  function load(e){ const n=e.nf; if(n.wait&&(n.wait===1||performance.now()-n.wait<3000)) return; n.wait=1; const run=n.r==="run"; if(!run&&!n.S&&A.early&&WHO.includes(n.c)) A.early(n.c,wearOf(n.wear),n.r); Promise.all([get(n.c),run?0:A.rides(),A.all(Object.keys(SIGNS).map(signPic))]).then(([F])=>{ const S=A.suit(F,wearOf(n.wear)); return (run?Promise.resolve():A.rideReady(S,n.r)).then(()=>{ n.S=S; if(!run&&!n.pins){ n.pins=A.rideFiles(S,n.r).filter(u=>!/schleim/.test(u)||n.r==="snail"); A.pin(n.pins,1); } n.wait=0; if(e.isConnected||n.need) paint(e,performance.now(),true); }); }).catch(()=>{ n.wait=performance.now(); }); }
  function paint(e,now,first){ const n=e.nf, B=n.box; if(!n.S){ load(e); return; } const h=e.offsetHeight; if(!h||e.parentNode.classList.contains("rv")) return;
    const d=window.GFX?GFX.dpr():Math.min(2,window.devicePixelRatio||1), H=Math.round(h*d), W=Math.round(H*B[2]/B[3]), z=H/B[3]; if(e.height!==H||e.width!==W){ e.width=W; e.height=H; n.sizeAt=now; }
    const g=e.getContext("2d"); if(!n.at) n.at=now; const dt=clamp((now-n.at)/1000,0,.12), v=n.pace?n.pace():1; n.at=now; n.t+=dt*(FLY[n.r]?1:Math.min(1.35,v)); n.gone+=n.ground?dt*n.ground()*d/z:dt*v*900;
    if(n.r==="run"){ g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,W,H); g.setTransform(z,0,0,z,-B[0]*z,-B[1]*z); g.imageSmoothingQuality="high"; if(n.fire) burn(g,n.st,n.fire(),now,FIRE[n.c]?n.c:"run",0); if(!strip(g,n.c,n.S,z,now,n.st,{bare:1,halt:v<.05})) return; n.ok=true; return done(e); }
    if(!n.p||(Math.abs(n.p.z/z-1)>.12&&now-(n.sizeAt||0)>220)){ const S=n.S; if(!A.riderFaces(S.F,n.r).every(f=>S.heads[f])||!A.rideFiles(S,n.r).every(A.got)){ load(e); if(!n.p) return; } else { const old=n.p; n.p=A.rider(S,n.r,z); if(old) [old.white,old.over,old.shut].forEach(c=>{ if(c) c.width=c.height=0; }); } }
    g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,W,H); g.setTransform(z,0,0,z,-B[0]*z,-B[1]*z); g.imageSmoothingQuality="high"; const still=calm(), t=still?0:n.t, q=A.moment(n.r,t,n.c), on=!!(n.fire&&n.fire()); try{ if(n.fire) burn(g,n.st,on,now,n.r,FLY[n.r]?-q.y:0,n.r==="rocket"?"blue":""); if(!still&&n.ground) dirt(g,n,dt,v,z/d,on); A.mount(g,n.p,t,n.gone,q,on?"flame":""); }catch(x){ load(e); return; }
    if(n.say&&!still){ n.say(n.st,now); const m=n.st.say; if(m&&now-n.st.sayAt<LONG[m]){ const L=n.S.F.D.ritt[n.r]; speak(g,n.c,m,(now-n.st.sayAt)/1000,L.neck[0]+q.x,L.neck[1]+q.y,n.S.wear.hat,[0,0,0]); } }
    n.ok=true; done(e); }
  // k = pixels of the page per unit. In a leap no new dust comes up and the old stays on the ground; in a streak the fire takes its place
  function dirt(g,n,dt,v,k,on){ const H=HOOF[n.r]; if(!H&&n.r!=="kart") return; const T=n.dust, gv=n.ground()/k, up=n.lift?n.lift()/k:0; PFX.drift(T,dt,gv);
    if(v>.05&&up<8&&!on){ if(!H){ T.a+=dt*(5+8*Math.min(1.35,v)); while(T.a>1){ T.a--; PFX.blow(T,-322,-12,37,1); } } else { const R=A.RIDES()[n.r], i=A.moment(n.r,n.t).i; if(T.f!=null&&T.f!==i) for(const [f,x,s,m] of H) if((i-T.f+R.n)%R.n>(i-f+R.n)%R.n) PFX.blow(T,x,-6,s,m); T.f=i; } }
    PFX.dust(g,T,PFX.tone(),up,n.box[0]); }
  const copy=e=>{ const c=e.cloneNode(false); try{ c.getContext("2d").drawImage(e,0,0); }catch(x){} return c; };
  const done=e=>{ if(e.nf.then){ const f=e.nf.then; e.nf.then=null; f(e); } };
  let looping=false, turn=0; function loop(now){ if(!ALL.size){ looping=false; return; } requestAnimationFrame(loop); turn++; let i=0; const many=ALL.size>8?3:ALL.size>4?2:1;
    for(const e of ALL){ if(!e.isConnected){ if(e.nf.seen||now-(e.nf.born||(e.nf.born=now))>4000) drop(e); continue; } e.nf.seen=true; if((turn+i++)%many) continue; try{ paint(e,now); }catch(x){ if(!e.nf.err){ e.nf.err=1; console.log("figure",x); } } } }
  // where the still picture of this ride (FRAME) would lie in a canvas, in pixels from the left lower corner of its slot: the effects of the page (trails, rainbow, twinkling horn) were made for that box
  function spot(e){ const n=e.nf, B=n.box, F=FXBOX[n.r], h=e.offsetHeight, k=h/B[3], P=e.parentNode; if(!h||!F||!P) return null; return {left:P.clientWidth/2+F[0]*k,width:F[2]*k,height:F[3]*k,top:P.clientHeight*(1-FEET/100)+F[1]*k}; }
  // ---- the three slots of the track: who rides there gets a canvas, the plain picture below is only seen until it is ready
  function slots(L){ L.forEach((w,k)=>{ const s=document.getElementById(k?"o"+k:"runner"); if(!s) return; let e=s.nfc; const id=w?w.r+"|"+w.c+"|"+key(w.wear):""; if((s.nfid||"")===id&&(!e||e.parentNode===s)) return; s.nfid=id; if(e){ e.remove(); drop(e); s.nfc=null; s.classList.remove("nfon"); } if(!w) return;
      e=s.nfc=canvas(w.r,w.c,w.wear,w.pace,w.ground); e.nf.say=w.say; e.nf.fire=w.fire; e.nf.lift=w.lift; e.nf.then=()=>{ if(s.nfc===e){ s.classList.add("nfon"); window.dispatchEvent(new Event("nfride")); } }; s.appendChild(e); }); }

  // ---- still pictures: an address for every picture and outfit, worked out once. Without an outfit they lie ready in img/ (made with the same lines, drafts/puppe/spiel_bilder.sh)
  const RUN=[-268, -442, 524, 472], FRAME={run:RUN,runk:RUN,stand:[-190,-470,380,486],kart:[-444, -532, 890, 558],horse:[-368, -612, 736, 632],skate:[-256, -542, 514, 568],skates:[-304, -476, 600, 504],hover:[-260, -520, 504, 532],carpet:[-270, -538, 494, 554],broom:[-298, -502, 572, 494],rocket:[-378, -544, 662, 544],ufo:[-302, -540, 608, 548],unicorn:[-368, -612, 736, 632],turtle:[-336, -632, 674, 660],snail:[-328, -480, 654, 512],elephant:[-370, -632, 730, 658]},
    FXBOX={kart:[-440,-516,884,544],horse:[-368,-630,736,650],skate:[-250,-560,520,590],skates:[-285,-500,540,525],hover:[-250,-600,500,630],carpet:[-250,-630,480,660],broom:[-300,-535,570,560],rocket:[-385,-520,560,545],ufo:[-205,-560,430,585],unicorn:[-368,-630,736,650],turtle:[-335,-660,670,680],snail:[-335,-610,680,630],elephant:[-375,-690,650,710]};   // the box for which the trails, the rainbow and the twinkling horn were made
  const STILL={fox:{run:["schnell",41],a:["lauf",0]},hare:{run:["schnell",43]},panda:{run:["schnell",42]},cat:{run:["lauf",25]},frog:{run:["lauf",22]},penguin:{run:["lauf",18]}};
  const what=name=>{ let m; if(m=/^(run|stand)_([a-z]+)$/.exec(name)) return {k:m[1],c:m[2]}; if(m=/^runk_([a-z]+)_([ab])$/.exec(name)) return {k:"runk",c:m[1],b:m[2]==="b"}; if(m=/^(kart|horse)_([a-z]+?)(_b)?$/.exec(name)) return {k:m[1],r:m[1],c:m[2],b:!!m[3]}; if(m=/^ride_([a-z]+)_([a-z]+?)(_b)?$/.exec(name)) return {k:m[1],r:m[1],c:m[2],b:!!m[3]}; return null; };
  const known=name=>{ const q=what(name); return q&&FRAME[q.k]&&WHO.includes(q.c)?q:null; };
  const URLS={}, WAIT={};
  function picture(name,wear,px){ const q=known(name), [x,y,w,h]=FRAME[q.k], W=wearOf(wear), tall=/^(witch|wizard|party|jester|bunny)$/.test(W.hat)?220:W.hat?130:0, top=tall, side=W.hat||W.face?130:0, z=px?px/w:Math.min(1.15,560/w), box=[x-side,y-top,w+2*side,h+top];
    return Promise.all([get(q.c),q.r?A.rides():0]).then(([F])=>{ const S=A.suit(F,W), c=sheet(box[2]*z,box[3]*z), a=sheet(c.width,c.height), g=a.getContext("2d"), o=c.getContext("2d"), at=v=>{ v.setTransform(z,0,0,z,-box[0]*z,-box[1]*z); v.imageSmoothingQuality="high"; }; at(g);
      const done=soft=>{ if(soft){ o.shadowColor="rgba(40,28,14,.34)"; o.shadowBlur=9*z; o.shadowOffsetY=6*z; } o.drawImage(a,0,0); return {c,box}; };
      if(q.r) return A.rideReady(S,q.r).then(()=>{ const R=A.RIDES()[q.r], T={horse:.62,unicorn:.62,elephant:.8,turtle:.5,snail:1.5,carpet:1.5}[q.r]||1, t=T*(q.b?.62:.12), p=A.rider(S,q.r,z,{still:true,keep:false}); at(g); A.mount(g,p,t,null,{...A.moment(q.r,t),lean:0,sq:1}); return done(true); });
      const s=STILL[q.c], n=q.k==="run"?s.run[0]:q.k==="runk"?"lauf":"stand", i=q.k==="run"?s.run[1]:q.k==="runk"?(q.b?Math.round((round(F)[0]*1+round(F)[1])/2):round(F)[0]):A.clip(F,"stand").still;
      const b=A.spec(F,n,i), L=parts(S,[b.p]); if(b.face.endsWith("*")) b.face=b.face.slice(0,-1); b.up=0; if(q.k==="run") b.face="lacht"; A.pin(L,1); return Promise.all([A.all(L),A.ready(S,[b.face])]).then(()=>{ A.show(g,S,b); return done(false); }).finally(()=>A.pin(L,-1)); }); }
  let line=Promise.resolve();   // one after the other: many cards at once must not stop the page
  function make(name,wear){ const k=name+"|"+key(wear); if(URLS[k]) return Promise.resolve(URLS[k]); if(WAIT[k]) return WAIT[k];
    const job=()=>picture(name,wear).then(({c,box})=>new Promise((ok,no)=>c.toBlob(v=>v?ok(v):no(0),"image/png")).then(v=>{ c.width=c.height=0; return URLS[k]={url:URL.createObjectURL(v),x:box[0],y:box[1],w:box[2],h:box[3]}; }));
    const p=line.then(job); line=p.catch(()=>{}).then(()=>new Promise(r=>setTimeout(r,8))); return WAIT[k]=p.finally(()=>{ delete WAIT[k]; }); }
  const fill=(im,u)=>{ im.setAttribute("href",u.url); ["x","y"].forEach(a=>im.setAttribute(a,u[a])); im.setAttribute("width",u.w); im.setAttribute("height",u.h); };
  const plain=name=>{ const [x,y,w,h]=FRAME[known(name).k]; return {url:"img/"+name+".webp",x,y,w,h}; };
  // <image> for a drawing made of text; it fills itself in as soon as the picture is there
  function tag(name,wear,gold){ wear=plus(wear,gold); const k=name+"|"+key(wear), u=wear&&wear.length?URLS[k]:plain(name); if(!u) make(name,wear).then(v=>document.querySelectorAll('image[data-nf="'+k+'"]').forEach(im=>fill(im,v))).catch(()=>{}); return `<image data-nf="${k}"`+(u?` href="${u.url}" x="${u.x}" y="${u.y}" width="${u.w}" height="${u.h}"`:"")+`/>`; }
  const box=name=>FRAME[what(name).k].join(" ");
  // the same as an element of its own, with the size of the plain picture; a tall hat sticks out above it. then() is called when it shows
  function svg(cls,name,wear,gold,then){ wear=plus(wear,gold); const s=document.createElementNS("http://www.w3.org/2000/svg","svg"), f=FRAME[known(name).k]; s.setAttribute("class",cls); s.setAttribute("viewBox",box(name)); s.setAttribute("aria-hidden","true"); s.style.overflow="visible"; s.style.aspectRatio=f[2]+"/"+f[3];
    const im=document.createElementNS("http://www.w3.org/2000/svg","image"); s.appendChild(im); if(!wear||!wear.length) fill(im,plain(name)); else make(name,wear).then(u=>{ fill(im,u); if(then) then(); }).catch(()=>{}); return s; }
  const src=(name,wear,gold)=>"img/"+name+".webp";
  const mine=name=>src(name);
  // room for pictures: less on a device that had to lower its graphics
  setInterval(()=>{ const v=window.GFX&&GFX.level>1?22e6:36e6; if(v!==rm){ rm=v; A.room=v; } A.tidy(); },4000); let rm=36e6; A.room=rm;
  window.NEWFOX={WHO,src,mine,need,started,seated:()=>["runner","o1","o2"].every(i=>{ const e=document.getElementById(i), c=e&&e.nfc; return !c||c.nf.ok||!c.isConnected; }),draw,svg,tag,box,make,picture,canvas,drop,copy,spot,tall:name=>{ const q=known(name); return q?FRAME[q.k][3]*(SC[q.k]||1)/SLOT:.9; },slots,watch,streak,hurdle,air,busy,FRAME,SC,BOX,get live(){ return !!LIVE; }, set live(c){ LIVE=c||""; },   // live: which figure the player is on foot (set by js/37)
    dressed:(name,wear,gold)=>!!known(name)&&!!(gold||wear&&wear.length) };   // dressed: this picture is put together here
})();

/* ==== js/31-paper-karts.js ==== */
// ===== round 13: kart race with paper karts (one standard kart, the driver sits inside) =====
(function(){ const ids=["runner","o1","o2"];
  function put(){ try{ const R=rivals(), who={runner:me,o1:R[0],o2:R[1]};
      ids.forEach(id=>{ const el=document.getElementById(id); if(!el) return; let im=el.querySelector("img.kartimg");
        if(!im){ im=document.createElement("img"); im.className="kartimg"; im.alt=""; im.decoding="async"; im.loading="lazy"; el.appendChild(im); }
        const src=id==="runner"?NEWFOX.mine("kart_"+me):"img/kart_"+who[id]+".webp"; if(im.getAttribute("src")!==src && im.getAttribute("data-osrc")!==src){ im.removeAttribute("data-osrc"); im.setAttribute("src",src); } });
      document.body.classList.toggle("kartride", !!(typeof rideOn==="function"&&rideOn())); }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); put(); return r; };
  put();
  // home screen: the Car race card shows your own kart on the chosen map
  function card(){ try{ const sv=document.getElementById("pk-car"); if(!sv) return; const m=(window.PAPERMAP&&PAPERMAP())||"meadow", bg=m==="meadow"?"pp_scene":m+"_scene";
      sv.innerHTML=`<defs><clipPath id="pkcc"><rect width="300" height="140" rx="20"/></clipPath></defs><g clip-path="url(#pkcc)"><image href="img/${bg}.webp" x="0" y="0" width="300" height="140" preserveAspectRatio="xMidYMid slice"/>`+
        `<g opacity=".95"><rect x="24" y="96" width="44" height="5" rx="2.5" fill="#fffdf6"/><rect x="12" y="110" width="58" height="5" rx="2.5" fill="#fffdf6"/></g>`+
        `<image href="img/kart_${me}.webp" x="70" y="22" width="190" height="122" preserveAspectRatio="xMidYMax meet" style="filter:drop-shadow(0 3px 3px rgba(60,40,15,.3))"/></g>`; }catch(e){} }
  const ac2=applyChar; applyChar=function(){ const r=ac2.apply(this,arguments); card(); return r; };
  new MutationObserver(card).observe(document.getElementById("pick"),{attributes:true,attributeFilter:["class"]}); setTimeout(card,350);
})();

/* ==== js/32-paper-rides.js ==== */
// ===== round 17: paper rides (8 vehicles; the figure sits in them). Bicycle and unicycle are gone (refund) =====
window.PRIDES=["skate","skates","hover","broom","carpet","rocket","ufo"];
window.PRIDEFLY={hover:1,broom:1,carpet:1,rocket:1,ufo:1};
window.prideOn=function(){ try{ return rideOn() && PRIDES.includes(EQ.ride) && !document.body.classList.contains("th-horse"); }catch(e){ return false; } };
(function(){ try{
  const REF={bike:2600,unicycle:3800,scooter:2000};   // v0.10.12: the scooter is gone too (refund)
  const RNAME={bike:"Bicycle",unicycle:"Unicycle",scooter:"Scooter"};
  SHOP.ride=SHOP.ride.filter(r=>!REF[r[0]]);
  function strip(){ let ch=false, got=0, gone=[];
    Object.keys(REF).forEach(k=>{ if(EQ.ride===k){ EQ.ride=""; ch=true; } if(OWN.has("ride:"+k)){ OWN.delete("ride:"+k); COINS+=REF[k]; got+=REF[k]; gone.push(RNAME[k]); ch=true; } });
    if(got) setTimeout(()=>{ try{ toast("🪙 "+(gone.length>1?gone.slice(0,-1).join(", ")+" and "+gone[gone.length-1]:gone[0])+(gone.length>1?" are":" is")+" gone from the shop – you got "+got.toLocaleString("en")+" coins back"); }catch(e){} },1400);
    if(ch){ saveShop(); updCoins(); applyChar(); } }
  const as=applySave; applySave=function(){ const r=as.apply(this,arguments); try{ strip(); }catch(e){} return r; };
  strip();
  // shop preview: your own figure on the paper ride
  const rs=rideSVG; rideSVG=function(id,who){ if(PRIDES.includes(id)) return `<svg x="-8" y="-26" width="136" height="128" viewBox="${NEWFOX.box("ride_"+id+"_x")}" preserveAspectRatio="xMidYMax meet">${NEWFOX.tag("ride_"+id+"_"+(who||me))}</svg>`; return rs.apply(this,arguments); };
  // race: the ride picture sits in the player's slot
  function put(){ try{ const el=document.getElementById("runner"); if(!el) return; let im=el.querySelector("img.prideimg");
      if(!im){ im=document.createElement("img"); im.className="prideimg"; im.alt=""; im.decoding="async"; el.appendChild(im); }
      const on=prideOn(); document.body.classList.toggle("pride",on); document.body.classList.toggle("pridefly",on&&!!PRIDEFLY[EQ.ride]);
      if(on){ const src=NEWFOX.mine("ride_"+EQ.ride+"_"+me); if(im.getAttribute("src")!==src && im.getAttribute("data-osrc")!==src){ im.removeAttribute("data-osrc"); im.setAttribute("src",src); } } }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); put(); return r; };
  new MutationObserver(put).observe(document.body,{attributes:true,attributeFilter:["class"]});
  put();
}catch(e){} })();

/* ==== js/33-continue-test-companion.js ==== */
// ===== round 18: input hints =====
(function(){ try{ const f=document.getElementById("tfrom"), t=document.getElementById("tto"); if(f) f.placeholder="e.g. 210"; if(t) t.placeholder="e.g. 212"; }catch(e){} })();
// ===== round 18: menu flow – "Continue" on the home screen, remembered level =====
(function(){ try{
  const TOP={vocab:"Vocabulary",verbs:"Irregular verbs",listen:"Listen & spell"}, TH={run:"Running",car:"Car race"};
  const lvKeys=Object.keys(LV);
  // remember the level
  const lb=()=>[...document.querySelectorAll("#levels button")];
  lb().forEach((b,i)=>b.addEventListener("click",()=>store("vs6_lvl",lvKeys[i])));
  const sl=store("vs6_lvl"); if(sl && LV[sl] && sl!==lvl){ const b=lb()[lvKeys.indexOf(sl)]; if(b) b.click(); }
  // remember the last race
  const st0=start; start=function(tr){ try{ if(!tr && TOP[topic]) store("vs6_last",JSON.stringify({p:topic,t:theme,l:lvl,pg:page,vf:vform})); }catch(e){} return st0.apply(this,arguments); };
  const last=()=>{ try{ const o=JSON.parse(store("vs6_last")||"null"); return o && TOP[o.p] && TH[o.t] && o.pg>=201 && o.pg<=231 ? o : null; }catch(e){ return null; } };
  // home: continue card, right under the title picture
  const pick=document.getElementById("pick"), anchor=document.querySelector("#pick .ttlpic")||document.querySelector("#pick .vs");
  const box=document.createElement("div"); box.className="homequick"; anchor.parentNode.insertBefore(box,anchor.nextSibling);
  box.innerHTML=`<button type="button" class="contbtn" id="contbtn"><span class="cplay" aria-hidden="true">▶</span><span class="ctx"><b>Continue</b><small id="contsub"></small></span></button>`;
  function go(){ const o=last(); if(!o) return;
    const tb=document.querySelector(`#topics [data-p="${o.p}"]`); if(tb) tb.click();
    if(o.p==="verbs" && VFORMS[o.vf]){ const vb=[...document.querySelectorAll("#vforms button")][Object.keys(VFORMS).indexOf(o.vf)]; if(vb) vb.click(); }
    const pc=document.querySelector(`.pickc[data-t="${o.t}"]`); if(pc) pc.click();
    const b=lb()[lvKeys.indexOf(o.l)]; if(b) b.click();
    const pi=document.getElementById("page"); pi.value=o.pg; pi.oninput && pi.oninput();
    setTimeout(()=>{ const g=document.getElementById("go"); if(g && !g.disabled) g.click(); },60); }
  document.getElementById("contbtn").onclick=go;
  window.renderHomeQuick=function(){ try{
    const o=last(), cb=document.getElementById("contbtn");
    cb.hidden=!o; if(o){ const L2=LV[o.l]||LV.easy; document.getElementById("contsub").textContent=`${TOP[o.p]} · p. ${o.pg} · ${TH[o.t]} · ${L2.ico} ${L2.name}`; }
  }catch(e){} };
  const sh0=show; show=function(id){ const r=sh0.apply(this,arguments); if(id==="pick") renderHomeQuick(); return r; };
  const uc0=updCoins; updCoins=function(){ const r=uc0.apply(this,arguments); try{ if(!document.getElementById("pick").classList.contains("hidden")) renderHomeQuick(); }catch(e){} return r; };
  renderHomeQuick();
}catch(e){ console.log("r18 menu",e); } })();
// ===== round 18: vocab test leaves out German prompts that have no clear single English answer =====
(function(){ try{
  const AMB=new Set(["like this","time","only","when","over","across","until","up to","well","good","land"]);
  const amb=w=>AMB.has(w.en) && ["so","Mal","erst","als","über","(quer) über","bis","bis (zu)","gut","brav","Land"].includes(w.de);
  const tp0=testPool; testPool=function(){ const P=tp0.apply(this,arguments); return P ? P.filter(w=>!amb(w)) : P; };
}catch(e){} })();
// ===== round 18: your character sits with you during the vocab test =====
(function(){ try{
  const sh=document.getElementById("tsheet"), hint=sh&&sh.querySelector(".hint"); if(!hint) return;
  const box=document.createElement("div"); box.className="tproc"; box.innerHTML=`<svg class="tpb" aria-hidden="true"></svg><p></p>`; hint.parentNode.insertBefore(box,hint); hint.remove();
  const set=(b,pose,txt)=>{ const sv=b.querySelector("svg"); try{ sv.setAttribute("viewBox",CHARS[me].vb); sv.innerHTML=window.bustPose(me,pose); }catch(e){} b.querySelector("p").innerHTML=txt; };   // v0.9: the paper bust (with outfit), not the old drawing
  const st0=startTest; startTest=function(){ const r=st0.apply(this,arguments); try{ set(box,"think","Write the English word. You have <b>5 minutes</b>. You can change your answers until you hand in. Good luck!"); }catch(e){} return r; };
}catch(e){ console.log("r18 test",e); } })();

/* ==== js/34-maintenance-shelf-focus-noemoji.js ==== */
// ===== round 20: trophy shelf shows your best medal per level across ALL practice types (was per type -> "medals disappeared") =====
(function(){ try{
  const KEYS=()=>[["vs6_bests","Vocabulary"],["vs6_lbests","Listen & spell"]].concat(Object.keys(VFORMS).map(f=>["vs6_vbests_"+f,"Verbs"]));
  const allBest=()=>{ const out={}; KEYS().forEach(([k,name])=>{ let b={}; try{ b=JSON.parse(store(k)||"{}")||{}; }catch(e){}
      Object.keys(LV).forEach(l=>{ const r=b[l]; if(!r) return; const o=out[l]; if(!o || r.t>o.t || (r.t===o.t && r.s>o.s)) out[l]={s:r.s,t:r.t,where:name}; }); }); return out; };
  renderShelf=function(){ try{ const b=allBest(), here=bests();
    $("shelf").innerHTML=Object.keys(LV).map(k=>{ const r=b[k], h=here[k]; return `<div>${medalHTML(r?r.t:-1,"sm")}${LV[k].ico} ${LV[k].name}<br>${r?`<small class="shw">${r.where}</small>`:"–"}${h?`<small class="shh">here: ${h.s} pts</small>`:""}</div>`; }).join("");
  }catch(e){} };
  renderShelf();
}catch(e){ console.log("r20 shelf",e); } })();
// ===== round 20: Focus mode – fewer animations (no streak fire, confetti, wobbling) =====
(function(){ try{
  const mm=window.matchMedia.bind(window);
  window.matchMedia=function(q){ const r=mm(q); if(/prefers-reduced-motion:\s*reduce/.test(q) && document.body.classList.contains("focus")) return {matches:true,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}; return r; };
  const set=on=>{ document.body.classList.toggle("focus",on); store("vs6_focus",on?"1":"0");
    document.querySelectorAll(".focusbtn").forEach(b=>{ b.classList.toggle("on",on); b.setAttribute("aria-pressed",on?"true":"false"); b.title=on?"Focus mode on – tap to turn off":"Focus mode – fewer animations"; }); };
  ["snd0","snd2"].forEach(id=>{ const s=document.getElementById(id); if(!s) return; const b=document.createElement("button"); b.type="button"; b.className="iconbtn focusbtn"; b.setAttribute("aria-label","Focus mode – fewer animations"); b.innerHTML='<span aria-hidden="true">🎯</span>';
    b.onclick=()=>{ const on=!document.body.classList.contains("focus"); set(on); try{ toast(on?"🎯 Focus mode on – fewer animations":"Focus mode off"); }catch(e){} };
    s.parentNode.insertBefore(b,s); });
  set(store("vs6_focus")==="1");
}catch(e){ console.log("r20 focus",e); } })();
// ===== round 21: fixed action pictures on the "Running" and "Car race" cards =====
(function(){ try{
  // z = zoom, (cx,cy) = the point of the picture (0..1) that sits in the middle of the card
  const put=(id,img,z,cx,cy)=>{ const sv=document.getElementById(id); if(!sv) return;
    const w=300*z, h=140*z, x=Math.min(0,Math.max(300-w,150-cx*w)), y=Math.min(0,Math.max(140-h,70-cy*h));
    const f=()=>{ if(sv.querySelector("image.cardimg")) return; const c=id+"-cc";
      sv.innerHTML=`<defs><clipPath id="${c}"><rect width="300" height="140" rx="20"/></clipPath></defs><g clip-path="url(#${c})"><image class="cardimg" href="img/${img}.webp" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="xMidYMid slice"/></g>`; };
    f(); new MutationObserver(f).observe(sv,{childList:true}); };
  put("pk-run","card_run",1.3,.56,.4); put("pk-car","card_car",1.2,.5,.45); put("pk-horse","card_horse",1.2,.5,.45);
}catch(e){ console.log("r21",e); } })();
// ===== round 22: no emojis in menus (the race keeps its own), plain focus icon =====
(function(){ try{
  // focus button: a plain target icon instead of the emoji
  document.querySelectorAll(".focusbtn").forEach(b=>b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>');
  // celebrations
  // emojis out of all menu texts (race questions keep theirs); the coin emoji becomes the paper coin
  const RX=/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|⃣|‍\p{Extended_Pictographic})*️?/gu, COIN="\u{1FA99}";
  const SKIP="#play,.sheet,#card,#ans,#lsword,.cplay,script,style,textarea,svg,.word,.bubble";
  function fix(t){ const d=t.data; RX.lastIndex=0; if(!RX.test(d)) return; const p=t.parentNode; if(!p||p.nodeType!==1||p.closest(SKIP)) return;
    if(d.includes(COIN)){ const parts=d.split(COIN), fr=document.createDocumentFragment();
      parts.forEach((s,i)=>{ if(i){ const im=document.createElement("img"); im.className="eci"; im.src="img/ic_coin.webp"; im.alt="coins"; fr.appendChild(im); } s=s.replace(RX,""); if(s) fr.appendChild(document.createTextNode(s)); });
      p.replaceChild(fr,t); return; }
    let n=d.replace(RX,"").replace(/[  ]{2,}/g," "); if(!t.previousSibling) n=n.replace(/^\s+/,""); t.data=n; }
  function scan(root){ if(root.nodeType===3){ fix(root); return; } if(root.nodeType!==1 || root.closest&&root.closest(SKIP)) return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), L=[]; let n; while(n=w.nextNode()) L.push(n); L.forEach(fix); }
  scan(document.body);
  new MutationObserver(ms=>{ for(const m of ms){ if(m.type==="characterData") fix(m.target); else m.addedNodes.forEach(scan); } }).observe(document.body,{childList:true,subtree:true,characterData:true});
}catch(e){ console.log("r22",e); } })();

/* ==== js/35-rivals-running.js ==== */
// ===== round 26: rivals keep running while a question is open (instead of jumping after each answer) =====
// Speed per level = the old jump per question spread over a typical answer time; typing and listening questions get more time.
(function(){ try{
  window.CONTRIVALS=true;
  const TREF={easy:7,normal:4.5,hard:3};
  let last=0, mul=[1,1], qid=-1, lastPaint=0;
  const t0f=tick;
  tick=function(){ try{
      const now=performance.now();
      const live=!paused && !locked && !document.hidden && cur && qs && qs[i] && !$("play").classList.contains("hidden"), slow=qs&&qs[i]&&qs[i].retry ? .4 : 1;
      if(qid!==i){ qid=i; last=now; const r=Math.max(.3, L.hare+(Math.random()-.6)*.4)/L.hare; mul=[0.9+Math.random()*.2, r*.85]; }  // the second rival is the slower one
      if(live && !(window.MPR&&MPR.on)){
        const dt=Math.min(.25,Math.max(0,(now-last)/1000));
        let T=TREF[lvl]||7; if(cur.kind!=="mc") T*=1.6; if(cur.say) T*=1.25;
        const v=L.hare/T*slow;
        oppD[0]=Math.min(goalN, oppD[0]+v*mul[0]*dt); oppD[1]=Math.min(goalN, oppD[1]+v*mul[1]*dt);
        if(now-lastPaint>90){ lastPaint=now; moveHare(); }
      }
      last=now;
    }catch(e){}
    return t0f.apply(this,arguments); };
  // second chance: rivals keep running (slower) instead of napping on the spot
  const il0=interlude; interlude=function(kind){ const r=il0.apply(this,arguments); try{ $("trk").classList.remove("nap"); }catch(e){} return r; };
}catch(e){ console.log("r26",e); } })();

/* ==== js/36-refund-rive-data.js ==== */
// ===== round 28 + iteration 24: things that left the game are refunded at their full price =====
// trails (round 28) and Ostrich, Giraffe, Dragon, Dinosaur (iteration 24). The save-code tables (js/08) keep their slots,
// so old codes still read; whatever they bring back is taken off and refunded here.
(function(){ try{
  const GONE={"trail:sparkle":900,"trail:stars":1100,"trail:hearts":1300,"trail:notes":1500,"trail:leaves":1800,"trail:snow":2200,
    "trail:bubbles":2500,"trail:confetti":3000,"trail:fire":4000,"trail:rainbow":6000,"ride:ostrich":4500,"ride:giraffe":6000,"ride:dragon":8000,"ride:dino":8500};
  function strip(){ let ch=false, got=0;
    if(EQ.trail){ EQ.trail=""; ch=true; }
    if(GONE["ride:"+EQ.ride]){ EQ.ride=""; ch=true; }
    Object.keys(GONE).forEach(k=>{ if(OWN.has(k)){ OWN.delete(k); COINS+=GONE[k]; got+=GONE[k]; ch=true; } });
    if(got) setTimeout(()=>{ try{ toast("Some old items are gone – you got "+got.toLocaleString("en")+" coins back"); }catch(e){} },1800);
    if(ch){ saveShop(); updCoins(); applyChar(); } }
  const as=applySave; applySave=function(){ const r=as.apply(this,arguments); try{ strip(); }catch(e){} return r; };
  strip();
}catch(e){ console.log("gone items",e); } })();
// The Rive file (built with the Rive CLI from the RML project), inlined because .riv is not a served type here.


/* ==== js/36-race-painter.js ==== */
// v1.0.33: the race figures are painted directly on a canvas, without an animation engine. v1.0.39: they come from js/30b. v1.0.42: the flame is drawn by js/30a.
(function(){
  function dec(ab){ const b=new Blob([ab],{type:"image/webp"}), pic=()=>new Promise((ok,no)=>{ const im=new Image(); im.onload=()=>ok(im); im.onerror=no; im.src=URL.createObjectURL(b); });
    return typeof createImageBitmap==="function" ? createImageBitmap(b).catch(pic) : pic(); }
  const get=u=>fetch(u).then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); });
  // everything a figure needs; true as soon as it can be painted
  const need=(c,wear,gold,mine)=>NEWFOX.need(c,wear,gold,mine);
  // q = canvas pixels per unit; the figure's 96 x 118 box starts at X/Y and is S times as large; t = ms since the movement began
  const draw=(g,q,c,mode,t,X,Y,S,o)=>NEWFOX.draw(g,q*S,q*X,q*Y,c,mode,t,o);
  // the paper scenery: tiles side by side on whole pixels, so there is never a gap between two of them
  const LAY={back:[951.11,0,64.44],track:[426.713,60.84,57.22],fore:[1365.556,46.12,77.78]};
  function layer(g,q,cw,im,l,x){ const L=LAY[l], y=Math.round(L[1]*q), h=Math.round((L[1]+L[2])*q)-y; g.setTransform(1,0,0,1,0,0);
    for(;x*q<cw;x+=L[0]){ const a=Math.round(x*q), b=Math.round((x+L[0])*q); if(b>0) g.drawImage(im,a,y,b-a,h); } }
  // a figure's 80 x 92 box on the screen (left, top, width, height) in units of the picture
  function box(b,s){ const u=Math.min(b.width/80,b.height/92), k=u*.86/s; return [(b.left+b.width/2)/s-48*k,(b.top+(b.height+92*u)/2-3*u)/s-112*k,k]; }
  window.RPAINT={need,draw,layer,box,file:u=>get(u).then(dec),drop:im=>{ try{ if(im&&im.close) im.close(); }catch(e){} }};
})();

/* ==== js/37-rive-track.js ==== */
// ===== Paper track. Reads the same classes and positions the CSS track uses and paints scenery and runners (js/36). =====
// v1.0.33: painted directly; the animation engine (5 MB, 4 of 5 parts of all the work in a race) is gone.
(function(){
  const RV={ok:false,s:1,f:0,h:0,W:0,sx:0,v:0,A:[{m:-1,t:0},{m:-1,t:0},{m:-1,t:0}]}, P=window.RPAINT;
  const FOREV=2.1;   // v1.0.30: the row in front runs 2.1 times as fast as the track; the background 1/8
  const isRun=()=>!document.body.classList.contains("th-horse");   // running, kart and horse race use the paper diorama
  const HATS=()=>{ try{ return ["neck","hat","face"].map(sl=>EQ[sl]).filter(k=>k&&OWN.has("hat:"+k)); }catch(e){ return []; } };
  function modeMe(c,cam){ return c.contains("trip")?5 : (cam?c.contains("hjump"):c.contains("jump"))?4 : c.contains("cheer")?6 : c.contains("ready")?1 : c.contains("rest")?(c.contains("spent")?7:0) : 2; }
  function modeRival(c){ return c.contains("nap")?7 : c.contains("ready")?1 : (c.contains("rest")||c.contains("cheer"))?0 : 2; }
  function pace(c){ return (c.contains("ready")||c.contains("rest")||c.contains("cheer")||c.contains("trip"))?0 : c.contains("sprint")?2 : 1; }
  // the three layer pictures of the chosen map; the old ones stay until the new ones are there
  function swapMap(m,car){ const key=m+(car?"|car":""); if(RV.map===key) return; RV.map=key;
    Promise.all(["back",car?"road":"track","fore"].map(l=>P.file("img/"+m+"_"+l+".webp?v=6"))).then(L=>{ if(RV.map!==key){ L.forEach(P.drop); return; } const old=RV.L; RV.L=L; if(old) old.forEach(P.drop); }).catch(()=>{ setTimeout(()=>{ if(RV.map===key) RV.map=null; },3000); }); }
  // who is on the track and in what outfit: looked up six times a second, not for every picture
  function cast(cam){ const B=document.body.classList, mp=!!(window.MPR&&MPR.on), pic=B.contains("th-car")||B.contains("th-phorse"), R=(typeof rivals==="function")?rivals():["hare","panda"], off=window.RVOFF?RVOFF():[], W=mp?MPR.wear():[[],[]];
    const m=(window.PAPERMAP&&PAPERMAP())||"meadow"; swapMap(m,mp?MPR.road():B.contains("th-car"));
    const no=B.contains("norivals"), ride=!!(window.prideOn&&prideOn());
    RV.C=[pic||ride||off.me?null:{c:me,wear:HATS(),gold:!!(window.GOLDON&&GOLDON())}].concat([0,1].map(k=>pic||no||off.includes(k+1)||!R[k]?null:{c:R[k],wear:W[k]||[]}));
    RV.mp=mp; RV.strip=pic||ride||(mp&&MPR.anyPic())?m:"";   // karts, horses and rides are pictures above the canvas: then the row in front is a strip above them
    NEWFOX.live=RV.C[0]?RV.C[0].c:"";
    { const T=B.contains("th-car")?"kart":"horse", on=(r,c,w,k)=>({r,c,wear:w,pace:()=>Math.max(0,Math.min(1.35,RV.v/300)),ground:()=>window.GROUNDV||0,fire:k?null:()=>$("trk").classList.contains("fire"),lift:()=>{ const b=window.CAMBOX&&CAMBOX(); return b&&b.b[k]?b.b[k].lift:0; },say:k?null:tell}), mine=HATS().concat(window.GOLDON&&GOLDON()?["gold"]:[]);
      NEWFOX.slots([off.me?null:ride?on(EQ.ride,me,mine,0):pic?on(T,me,mine,0):null].concat([0,1].map(k=>pic&&!no&&!off.includes(k+1)&&R[k]?on(T,R[k],W[k]||[],k+1):null))); }
    RV.C.forEach((o,k)=>{ if(o) o.ok=P.need(o.c,o.wear,o.gold,!k); }); return RV.C.every(o=>!o||o.ok)&&!!RV.L; }
  // the comic signs beside the rider: overtaken "!", thinking "?", passing somebody or winning rays, late or out of breath a drop, stumbling "!"
  function tell(st,now){ const c=$("trk").classList; NEWFOX.watch(st,{wow:c.contains("ovb")||c.contains("trip"),pass:c.contains("ovt")||c.contains("cheer"),q:i,think:!paused&&!locked&&cur&&!finishing?[(now-t0)/1000,secs]:null},now); if(c.contains("spent")&&!st.spent) st.late=null; st.spent=c.contains("spent"); }
  // the canvas only ever grows: when the track gets lower for the keyboard, the picture is simply painted smaller on it
  function fit(cv,h,W,Z){ RV.h=h; RV.s=h*Z/118; RV.off=(Z-1)*h; const d=window.GFX?GFX.dpr():Math.min(2,window.devicePixelRatio||1), H=Math.ceil(h*Z);
    if(RV.W!==W || RV.d!==d || !(RV.H>=H)){ RV.W=W; RV.d=d; RV.H=H; cv.width=Math.round(W*d); cv.height=Math.round(H*d); cv.style.height=H+"px"; }
    const top=-RV.off+"px"; if(RV.top!==top){ RV.top=top; cv.style.top=top; } }
  function strip(trk){ let fd=RV.fd; if(!RV.strip){ if(fd){ fd.remove(); RV.fd=null; } return; }
    if(!fd){ fd=RV.fd=document.createElement("div"); fd.className="kfore"; trk.appendChild(fd); RV.fk=""; }
    const S=RV.s, k=RV.strip+S.toFixed(3); if(RV.fk!==k){ RV.fk=k; fd.style.backgroundImage="url(img/"+RV.strip+"_fore.webp)"; fd.style.top=(46.12*S-RV.off)+"px"; fd.style.height=(77.78*S)+"px"; fd.style.backgroundSize=(1365.556*S)+"px 100%"; fd.style.width="calc(100% + "+(1365.556*S+4)+"px)"; }
    fd.style.transform="translate3d("+(-((RV.sx*FOREV+(RV.fo||0))%1365.556)*S).toFixed(1)+"px,0,0)"; }
  // v1.0.37: a race starts where nothing stands in front of the player, so one sees him crouch and push off: the middle of the widest gap in the front row (units)
  function row(im){ const n=273, c=document.createElement("canvas"); c.width=n; c.height=16; const x=c.getContext("2d"); x.drawImage(im,0,0,n,16); const d=x.getImageData(0,0,n,14).data, on=[]; for(let i=0;i<n;i++) for(let y=0;y<14;y++) if(d[(y*n+i)*4+3]>40) on[i]=1; return on; }
  function gap(im){ const n=273, on=row(im); let best=0, mid=0, len=0; for(let i=0;i<2*n;i++){ len=on[i%n]?0:len+1; if(len>best&&len<=n){ best=len; mid=i-len/2+.5; } } return (mid%n)*1365.556/n; }
  // the same when he stops: how much further (or less far) the front row has to roll so that nothing stands in front of him; at = the picture column that would come to rest at his middle, half = half his width, left = the way the row still rolls anyway
  function calm(im,at,half,left){ const n=273, u=1365.556/n, on=row(im); let best=1e9, off=0; for(let d=-left;d<=350;d+=u){ let hit=0; for(let x=-half;x<=half;x+=u) if(on[((Math.floor((at+d+x)/u)%n)+n)%n]) hit++; const s=hit*60+Math.abs(d); if(s<best){ best=s; off=d; } } return off; }
  // v1.0.44: until the pictures of the map are there, their colours: sky, hills, track, road, meadow in front
  const TONE={meadow:["#a7c5c7","#7a9a62","#ce826b","#5d6068","#aba770"],autumn:["#dfbb84","#745d2c","#bf6e40","#5d6068","#c4904b"],winter:["#abc8ce","#aab0a9","#c2dceb","#5d6068","#e2ebef"],night:["#3f6686","#22424b","#3a497c","#5d6068","#284e52"],candy:["#d6b6c6","#c79e8f","#f1a9c9","#5d6068","#bdd2c9"],space:["#43415f","#615f68","#818d99","#5d6068","#5a5e69"],museum:["#d2c0a4","#cfb897","#a63035","#5d6068","#c07b5e"],london:["#a4babb","#908673","#616368","#5d6068","#a2a094"]};
  function tones(g,q,cw){ const m=(RV.map||"meadow").split("|"), T=TONE[m[0]]||TONE.meadow; g.setTransform(1,0,0,1,0,0); [[0,48,0],[48,61,1],[61,112,m[1]?3:2],[112,119,4]].forEach(([a,b,c])=>{ g.fillStyle=T[c]; g.fillRect(0,Math.round(a*q),cw,Math.ceil((b-a)*q)+1); }); }
  function paint(now){
    const trk=$("trk"), cam=window.CAMBOX&&CAMBOX(), B=document.body.classList; if(!trk) return;
    if(!cam && (!isRun() || trk.classList.contains("hidden") || trk.offsetParent===null)){ RV.f=0; return; }
    let cv=RV.cv; if(!cv){ cv=RV.cv=document.createElement("canvas"); cv.className="rvc"; cv.setAttribute("aria-hidden","true"); trk.prepend(cv); RV.g=cv.getContext("2d",{alpha:false}); }
    if(RV.f++%10===0){ const all=cast(cam); ["rvme","pp","kitme"].forEach(k=>{ if(!B.contains(k)) B.add(k); }); if(!RV.ok){ RV.ok=true; B.add("rv"); } RV.all=all; }   // v1.0.44: the painted track at once; a figure is a still picture until his own are there
    const h=cam?cam.H:trk.clientHeight, W=cam?cam.W:trk.clientWidth; if(!h||!W) return; fit(cv,h,W,window.TKZ||1);
    const c=trk.classList, S=RV.s, q=S*RV.d, g=RV.g;
    if(cam&&cam.b[0]&&c.contains("ready")&&(RV.run!==runId||RV.runL!==RV.L)){ RV.run=runId; RV.runL=RV.L; RV.fo=0; try{ const p=1365.556, b=cam.b[0]; RV.sx=((gap(RV.L[2])-(b.left+b.width/2)/S)%p+p)%p/FOREV; }catch(e){} }
    // the diorama scrolls continuously: the speed eases between rest and run and grows during the race (55 % to 145 %)
    { const dt=RV.dt=Math.min(.1,(now-(RV.tl||now))/1000); RV.tl=now; let pr=0; try{ pr=Math.min(1,Math.max(0,i/(qs.length||1))); }catch(e){} const cs=window.CAMSPD?CAMSPD():null, tv=cs!=null?320*cs:([0,320,768][pace(c)]||0)*(.55+.9*pr);
      RV.v+=(tv-RV.v)*Math.min(1,dt*5); RV.sx=(RV.sx+RV.v*dt*(window.CAMHOLD&&CAMHOLD()?0:1))%1e6; { const halt=!!(cam&&cam.b[0])&&(c.contains("cheer")||c.contains("rest")); if(halt&&!RV.halt){ const b=cam.b[0], left=RV.v/5*FOREV; try{ RV.fo=RV.fo||0; RV.ft=RV.fo+calm(RV.L[2],RV.sx*FOREV+RV.fo+left+(b.left+b.width/2)/S,b.width/S*.45,left); }catch(e){ RV.ft=RV.fo; } } RV.halt=halt; if(halt) RV.fo+=(RV.ft-RV.fo)*Math.min(1,dt*5); }
      window.GROUNDV=RV.v*S; if(window.WBSCROLL) WBSCROLL(RV.sx*.1*S); }
    const cw=cv.width; if(!RV.L) tones(g,q,cw); else { P.layer(g,q,cw,RV.L[0],"back",-((RV.sx*.125)%951.11)); P.layer(g,q,cw,RV.L[1],"track",-(RV.sx%426.713)); }
    // v1.0.42: paper strips flit past behind everybody (CAMFX, js/113: k = how fast it is, dash = who darts forward, puffs = clouds of dust)
    const X=cam&&window.CAMFX, dt=RV.dt*(window.CAMHOLD&&CAMHOLD()?0:1); if(X){ const Q=RV.Q||(RV.Q=PFX.lines()); X.dash.splice(0).forEach(k=>{ const b=cam.b[k]; if(b) PFX.dash(Q,(b.left+b.width*.3)/S,(b.top+RV.off+b.height*.56)/S,b.height/S); });
      PFX.rush(Q,dt,window.GFX&&GFX.level>1?0:X.k,W/S,118); g.setTransform(q,0,0,q,0,0); PFX.strips(g,Q,dt); }
    let tr=null, z=1; if(!cam){ tr=trk.getBoundingClientRect(); z=(tr.width/(trk.offsetWidth||1))||1; }
    for(let k=2;k>=0;k--){ const o=RV.C[k]; if(!o) continue; let b; if(cam){ b=cam.b[k]; if(!b) continue; } else { const e=$(k?"o"+k:"runner"); if(!e) continue; const r=e.getBoundingClientRect(); if(!r.width) continue; b={left:(r.left-tr.left)/z,top:(r.top-tr.top)/z,width:r.width/z,height:r.height/z}; }
      if(b.left>W*1.2||b.left+b.width<-W*.2) continue;
      const m=k?modeRival(c):modeMe(c,!!cam), a=RV.A[k]; if(a.m!==m){ a.m=m; a.t=now; }
      o.fire=k?RV.mp&&MPR.fire(k-1):c.contains("fire"); o.key=a; o.fast=k?.5:cam&&window.CAMSPD&&CAMSPD()!=null?CAMSPD()-.75:c.contains("sprint")?1:.5; o.wow=!k&&c.contains("ovb"); const p=P.box({left:b.left,top:b.top+RV.off,width:b.width,height:b.height},S);
      if(!k){ o.me=true; o.set=c.contains("getset"); o.end=c.contains("rest"); o.pass=c.contains("ovt"); o.q=i; o.think=cam&&!paused&&!locked&&cur&&!finishing?[(now-t0)/1000,secs]:null; } o.lift=cam?(b.lift||0)/(S*p[2]):0; P.draw(g,q,o.c,m,now-a.t,p[0],p[1],p[2],o); }
    if(X&&X.puffs.P.length){ PFX.drift(X.puffs,dt,(window.GROUNDV||0)*.55); g.setTransform(RV.d,0,0,RV.d,0,RV.off*RV.d); PFX.dust(g,X.puffs,PFX.tone()); }
    if(!RV.strip&&RV.L) P.layer(g,q,cw,RV.L[2],"fore",-((RV.sx*FOREV+(RV.fo||0))%1365.556)); strip(trk); }
  // during the race the camera (js/113) paints at the end of its own work, so pictures and canvas always fit together
  window.RVDRAW=now=>{ try{ paint(now); }catch(e){ if(!RV.err){ RV.err=1; console.log("race track",e); } } };
  (function tick(now){ requestAnimationFrame(tick); if(now && !(window.CAMBOX&&CAMBOX())) RVDRAW(now); })();
  // figures, outfits and map are fetched when a race comes near (menu, Play), or after 3 s of quiet
  window.RVLOAD=()=>Promise.resolve().then(()=>{ try{ cast(); return true; }catch(e){ return false; } });
  // who sits on something sits there in his clothes; full: also the pictures of the start, 1 = how the player crouches there, 2 = everybody and how they push off
  window.RVREADY=full=>{ try{ return cast()&&NEWFOX.seated()&&(!full||RV.C.every((o,k)=>!o||(k>0&&full<2)||NEWFOX.started(o.c,o.wear,o.gold,!k,full<2?"set":"all"))); }catch(e){ return false; } };
  // v1.0.44: as soon as the page itself is there (before: after 3 seconds)
  { const go=()=>setTimeout(()=>{ try{ RVLOAD(); }catch(e){} },400); if(document.readyState==="complete") go(); else addEventListener("load",go); }
})();

/* ==== js/41-v03-home-quests-pages.js ==== */
(function(){ try{
  // ----- Continue follows the chosen practice type -----
  const TOPN={vocab:"Vocabulary",verbs:"Irregular verbs",listen:"Listen & spell"}, THN={run:"Running",car:"Car race"};
  const lastRace=()=>{ try{ const o=JSON.parse(store("vs6_last")||"null"); return o && TOPN[o.p] && THN[o.t] && o.pg>=201 && o.pg<=231 ? o : null; }catch(e){ return null; } };
  const rq0=window.renderHomeQuick;
  window.renderHomeQuick=function(){ try{ if(rq0) rq0.apply(this,arguments); }catch(e){}
    try{ const o=lastRace(), cb=document.getElementById("contbtn"), sub=document.getElementById("contsub"); if(!cb) return;
      if(!o || topic==="test"){ cb.hidden=true; return; }
      cb.hidden=false; const same=(o.p===topic); cb.classList.toggle("slim",!same);
      const L2=LV[o.l]||LV.easy;
      sub.textContent = same ? `p. ${o.pg} · ${THN[o.t]} · ${L2.name}` : `${TOPN[o.p]} · p. ${o.pg} · ${THN[o.t]}`;
      cb.querySelector("b").textContent = same ? "Continue" : "Continue last race";
    }catch(e){} };
  const at0=applyTopic; applyTopic=function(){ const r=at0.apply(this,arguments); try{ renderHomeQuick(); }catch(e){} return r; };
  renderHomeQuick();

  // ----- horse tag without emoji -----

  // ----- weekly quests fold into one line -----
  const qb=document.getElementById("questbox");
  if(qb && !qb.querySelector(".qdet")){
    const h=qb.querySelector("h2"), d=document.createElement("details"), s=document.createElement("summary");
    d.className="qdet"; s.appendChild(h); s.insertAdjacentHTML("beforeend",'<span class="qsum" id="qsum"></span>'); d.appendChild(s);
    [...qb.children].forEach(c=>{ if(c!==d) d.appendChild(c); }); qb.appendChild(d);
    const upd=()=>{ try{ const rows=[...document.querySelectorAll("#qlist .qrow")]; const done=rows.filter(r=>r.classList.contains("done")).length;
      document.getElementById("qsum").textContent=`${done}/${rows.length} done`; }catch(e){} };
    const rq=renderQuests; renderQuests=function(){ const r=rq.apply(this,arguments); upd(); return r; }; upd();
  }

  // ----- vocab test: "Pages [ ] – [ ]" on one line -----
  const pr=document.querySelector("#testpick .prange");
  if(pr){ const L=pr.querySelectorAll("label"), sp=pr.querySelector("span");
    if(L[0] && L[0].firstChild && L[0].firstChild.nodeType===3) L[0].firstChild.textContent="Pages ";
    if(L[1] && L[1].firstChild && L[1].firstChild.nodeType===3) L[1].firstChild.textContent="";
    if(sp) sp.textContent="–"; }
}catch(e){ console.log("v03 step1",e); } })();

/* ==== js/42-v03-calendar-shop-settings.js ==== */
(function(){ try{
  // ----- daily calendar: gifts always visible, "Today" without the extra tick -----
  const rd0=renderDays; renderDays=function(){ const r=rd0.apply(this,arguments); try{
    document.querySelectorAll("#days .dtile").forEach(t=>{ const g=t.querySelector(".gift"); if(g && !t.classList.contains("done")) g.innerHTML='<img class="ei" src="img/ic_gift.webp" alt="">';
      const s=t.querySelector("small"); if(s) s.textContent=s.textContent.replace(/\s*✓\s*$/,""); }); }catch(e){} return r; };
  renderDays();

  // ----- shop: locked items last, "not enough coins" visible on the price -----
  const rs0=renderShop; renderShop=function(){ const r=rs0.apply(this,arguments); try{
    const g=document.getElementById("shopgrid"); if(!g) return r;
    [...g.querySelectorAll(".sitem.maint")].forEach(c=>g.appendChild(c));
    g.querySelectorAll(".sitem").forEach(c=>{ const b=c.querySelector("button.buy"); const old=c.querySelector(".need"); if(old) old.remove();
      if(!b || c.classList.contains("maint") || b.classList.contains("sure")) return;
      const price=parseInt((b.textContent||"").replace(/[^0-9]/g,""),10); if(!price) return;
      const poor=price>COINS; b.classList.toggle("poor",poor);
      if(poor){ const n=document.createElement("small"); n.className="need"; n.textContent=(price-COINS).toLocaleString("en")+" more needed"; b.after(n); } });
  }catch(e){} return r; };

  // ----- settings sheet behind one gear -----
  const hr=document.querySelector("#pick .headrow");
  if(hr && !document.getElementById("gearbtn")){
    const gb=document.createElement("button"); gb.type="button"; gb.id="gearbtn"; gb.className="iconbtn gearbtn"; gb.setAttribute("aria-label","Settings");
    gb.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.5 7.5 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 1.7-1l2.4 1 2-3.4zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>';
    hr.appendChild(gb);
    const m=document.createElement("div"); m.className="v3set"; m.hidden=true; m.setAttribute("role","dialog"); m.setAttribute("aria-modal","true"); m.setAttribute("aria-label","Settings");
    m.innerHTML=`<div class="card"><h3>Settings</h3>
      <button type="button" class="v3row" id="setcalm" role="switch"><span><b>Focus mode</b></span><i class="v3sw" aria-hidden="true"></i></button>
      <button type="button" class="primary" id="setdone">Done</button></div>`;
    document.body.appendChild(m);
    const sync=()=>{ try{ document.getElementById("setcalm").setAttribute("aria-checked",String(document.body.classList.contains("focus"))); }catch(e){} };
    gb.onclick=()=>{ sync(); m.hidden=false; };
    document.getElementById("setdone").onclick=()=>{ m.hidden=true; };
    m.onclick=e=>{ if(e.target===m) m.hidden=true; };
    document.getElementById("setcalm").onclick=()=>{ const f=document.querySelector(".focusbtn"); if(f) f.click(); sync(); };
  }
}catch(e){ console.log("v03 step2",e); } })();

/* ==== js/43-v03-dialogs-feedback.js ==== */
(function(){ try{
  // ----- one reusable paper dialog -----
  const dlg=document.createElement("div"); dlg.className="v3dlg"; dlg.hidden=true; dlg.setAttribute("role","dialog"); dlg.setAttribute("aria-modal","true");
  dlg.innerHTML='<div class="card"><h3></h3><p></p><button type="button" class="primary"></button><button type="button" class="sec"></button></div>';
  document.body.appendChild(dlg);
  window.v3ask=function(title,text,keepLabel,goLabel,onGo){
    dlg.querySelector("h3").textContent=title; dlg.querySelector("p").textContent=text;
    const k=dlg.querySelector(".primary"), g=dlg.querySelector(".sec"); k.textContent=keepLabel; g.textContent=goLabel;
    k.onclick=()=>{ dlg.hidden=true; }; g.onclick=()=>{ dlg.hidden=true; onGo(); };
    dlg.onclick=e=>{ if(e.target===dlg) dlg.hidden=true; }; dlg.hidden=false; k.focus(); };

  // ----- vocab test: ask before handing in early / stopping -----
  const left=()=>T? Math.max(0,T.end-Date.now()):0;
  const mmss=ms=>{ const s=Math.ceil(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };
  $("thand").onclick=()=>{ if(!T||T.done) return;
    const empty=[...$("tlist").querySelectorAll("input")].filter(i=>!i.value.trim()).length;
    if(empty && left()>0){ v3ask("Hand in now?", `${empty} ${empty===1?"answer is":"answers are"} empty and you still have ${mmss(left())}.`, "Keep writing", "Hand in", ()=>handIn(false)); return; }
    handIn(false); };
  const q0=$("tquit").onclick;
  $("tquit").onclick=()=>{ const b=$("tquit");
    if(T && !T.done){ v3ask("Stop the test?","Your answers will not be marked.","Keep writing","Stop test",()=>{ b.dataset.sure="1"; q0(); }); return; }
    q0(); };
  const hi0=handIn; handIn=function(){ const r=hi0.apply(this,arguments); try{ $("test").classList.add("handed"); $("tquit").textContent="←"; $("tquit").setAttribute("aria-label","Back"); }catch(e){} return r; };
  const st0=startTest; startTest=function(){ const r=st0.apply(this,arguments); try{ $("test").classList.remove("handed"); $("tquit").textContent="✕"; $("tquit").setAttribute("aria-label","Stop the test"); }catch(e){} return r; };

  // ----- race: feedback strip right under the answers; long answers in one column -----
  const sh=$("sheet"), ans=$("ans");
  // only touch the element when something really changes (a class write would wake the observer again)
  const unfloat=()=>{ if(sh.classList.contains("float")) sh.classList.remove("float"); if(sh.style.top) sh.style.top=""; if(sh.style.bottom) sh.style.bottom=""; };
  const place=()=>{ try{ if(!document.body.classList.contains("racing") || !sh.classList.contains("on")){ unfloat(); return; }
      const o=ans.querySelector(".opts,.type"); if(!o){ unfloat(); return; }
      const r=o.getBoundingClientRect(), h=sh.offsetHeight, top=Math.round(r.bottom+12);
      if(top+h <= window.innerHeight-8){ if(!sh.classList.contains("float")) sh.classList.add("float"); if(sh.style.top!==top+"px") sh.style.top=top+"px"; if(sh.style.bottom!=="auto") sh.style.bottom="auto"; }
      else unfloat(); }catch(e){} };
  // v0.3: floating the strip under the answers was tried and dropped – it stays at the bottom edge as in v0.2
  const one=()=>{ try{ const o=ans.querySelector(".opts"); if(!o) return;
      const long=[...o.querySelectorAll("button")].some(b=>(b.textContent||"").trim().length>22);
      const want=long && window.innerWidth<520; if(o.classList.contains("one")!==want) o.classList.toggle("one",want); }catch(e){} };
  new MutationObserver(one).observe(ans,{childList:true});

  // ----- interludes: paper icons, one label -----
  const il0=interlude; interlude=function(kind){ const r=il0.apply(this,arguments); try{
      const em=ans.querySelector(".brk .em"); if(em) em.innerHTML=`<img src="img/ic_${kind==="retry"?"verbs":"star"}.webp" alt="">`;
      const b=ans.querySelector(".brk button"); if(b) b.textContent="Continue"; }catch(e){} return r; };
}catch(e){ console.log("v03 step3",e); } })();

/* ==== js/50-v04-home-menu-race.js ==== */
// ===== v0.4: design A, test fairness (synonyms, sth/sb), race fixes, rewards one after another =====
(function(){ try{
  // ---------- 1) synonyms and words that mean the same in German ----------
  const SYN=[["beautiful","lovely"],["lovely","pretty"],["awful","terrible"],["delicious","tasty"],["chips","fries"],["country","land"],["large","tall"],["high","tall"],["neck","throat"],["theme","topic"],["(to) hug sb.","(to) give sb. a hug"],["(to) make notes (on sth.)","(to) take notes"],["(to) hurt","(to) be sore"]];
  const synOf=en=>{ const out=new Set(); SYN.forEach(g=>{ if(g.includes(en)) g.forEach(x=>{ if(x!==en) out.add(x); }); }); return [...out]; };
  const deParts=de=>new Set(String(de||"").toLowerCase().replace(/\([^)]*\)/g,"").split(/[,;\/]/).map(s=>s.trim()).filter(s=>s && s!=="..." && s.length>1));
  window.SIM=function(x,w){ try{ if(!x||!w) return false; if(synOf(w.en).includes(x.en)) return true;
      const a=deParts(x.de), b=deParts(w.de); for(const p of a) if(b.has(p)) return true;
      return disp(x.en).toLowerCase()===disp(w.en).toLowerCase(); }catch(e){ return false; } };
  // filler words for "sth." / "sb." – students may write them out
  const FILL=/\b(sth|smth|something|sb|smb|somebody|someone)\b\.?/gi;
  window.STRIPFILL=s=>String(s||"").replace(FILL," ").replace(/\s+/g," ").trim();
  const hasFill=en=>/\b(sth|sb)\b/.test(String(en||""));

  // ---------- 2) vocab test: synonyms, fillers, punctuation ----------
  const letters=s=>tclean(String(s||"")).replace(/[^A-Za-zÄÖÜäöüß' -]/g,"").replace(/\s+/g," ").trim();
  tcheck=function(w,ans){
    const raw=tclean(ans); if(!tlow(raw)) return {pts:0, mark:"no", note:""};
    const group=WORDS.filter(x=>x.de===w.de || synOf(w.en).includes(x.en));
    const fill=group.some(x=>hasFill(x.en));
    const typed=fill ? STRIPFILL(raw) : raw, low=tlow(typed);
    const forms=[...new Set(group.flatMap(x=>tforms(x.en)))];
    const exact=forms.find(f=>tlow(f)===low);
    if(exact){ const a=letters(typed).replace(/^to /i,""), b=letters(exact).replace(/^to /i,"");
      const caseOff = a!==b && a.toLowerCase()===b.toLowerCase();
      return {pts:1, mark:"ok", note: caseOff ? "Watch the capital letters: "+exact.replace(/^to /,"") : ""}; }
    const dist=Math.min(...forms.map(f=>osa(low,tlow(f))));
    if(dist===1 && !ALLEN.has(low)) return {pts:.5, mark:"half", note:"Small spelling mistake"};
    return {pts:0, mark:"no", note: ALLEN.has(low) ? "That’s a different word" : ""};
  };

  // ---------- 3) race: alternative answers (synonyms, -s/-d endings), fillers, empty input ----------
  const b0=build; build=function(q){ const c=b0.apply(this,arguments); try{
      if(c && c.kind==="type" && q && q.w && !q.w.verb){ const alt=[...(c.alt||[])];
        if(q.t==="type") synOf(q.w.en).forEach(s=>alt.push(s));
        const ex=q.w.ex||"", a=disp(q.w.en).replace(/\s+(sth|sb)\.?$/,"");
        if(/___s\b/.test(ex)) alt.push(a+"s"); if(/___d\b/.test(ex)) alt.push(a+"d"); if(/___ed\b/.test(ex)) alt.push(a+"ed");
        if(alt.length) c.alt=alt; }
    }catch(e){} return c; };

  // ---------- 4) emoji only where it helps ----------
  const NOEM=new Set(["mine","ours","yours","hers","if","to","when","as","only","already","another","against","sure","about","a bit","a few","even","even if","except","just","just then","just after ...","instead","until","so far","so that ...","that's why","at first","at least","probably","each","both","over to ...","thanks to ...","up to","further","across","past","after","ever","etc.","e.g.","whose?","..., right?","..., you see.","Anyway, ...","by ...","around ...","not ... either","not even","not ... any more","not ... anything","not ... at all","not ... anybody/anyone","anything?","anybody? / anyone?","(to) queue","one by one","around the library / the beach","out and about","helper","Excuse me, ...","Have you got ...?","(to) take part in sth.","at Dad's","(to) be busy","(to) stay","body","back","on my/your/their/... own","head","told","throat","(to) mean","context","present","colon","side","opposite","time","one more time","again and again","routine","(to) get on","(to) be missing","(to) take"]);
  WORDS.forEach(w=>{ if(NOEM.has(w.en)) w.em=""; });

  // ---------- 5) Easy: 2 typing tasks, only 2 true/false ----------
  LV.easy.types=["mcEnDe","tf","scramble","mcDeEn","cloze","mcEnDe","type","mcDeEn","cloze","tf"];

  // ---------- 6) pause when the iPad switches apps ----------
  document.addEventListener("visibilitychange",()=>{ try{
    if(document.hidden){ if(!$("play").classList.contains("hidden") && !paused && !locked){ paused=true; pauseT=performance.now(); window.V4PAUSE=true; } }
    else if(window.V4PAUSE){ window.V4PAUSE=false; t0+=performance.now()-pauseT; paused=false; } }catch(e){} });

  // ---------- 7) feedback strip without "(to)" ----------
  const so0=sheetOpen; sheetOpen=function(ok,title,text){ const a=[...arguments]; try{ if(typeof a[2]==="string") a[2]=a[2].replace(/\(to\)\s*/g,""); }catch(e){} return so0.apply(this,a); };

  // ---------- 8) interlude texts ----------
  const il0=interlude; interlude=function(kind){ const r=il0.apply(this,arguments); try{ const b=document.querySelector("#ans .brk b"), p=document.querySelector("#ans .brk p");
      if(kind==="retry"){ if(b) b.textContent="Second chance!"; if(p) p.textContent="Try the words you missed again. No minus points."; }
      else { const n=qs.length-revAt; if(b) b.textContent=TH().obst+" ahead!"; if(p) p.textContent=n+" words from earlier units. Jump with the right answer!"; } }catch(e){} return r; };

  // ---------- 9) rewards one after another; notes at the bottom on the result screen ----------
  const t00=toast, TQ=[]; let tBusy=false;
  const runQ=()=>{ if(tBusy||!TQ.length) return; const gp=document.getElementById("giftpop"); if(gp && gp.classList.contains("on")){ setTimeout(runQ,400); return; }
    tBusy=true; t00(TQ.shift()); setTimeout(()=>{ tBusy=false; runQ(); },2500); };
  toast=function(t){ TQ.push(t); runQ(); };
  const sh0=show; show=function(id){ const r=sh0.apply(this,arguments); try{ if((id==="start"||id==="play") && window.RVLOAD) RVLOAD(); document.body.classList.toggle("onend",id==="end"); if(id!=="test" && (!T||T.done) && window.V4CLR) V4CLR(); }catch(e){} return r; };

  // ---------- 10) encouragement when a race went badly ----------
  const se0=showEnd; showEnd=function(){ const r=se0.apply(this,arguments); try{
      const done=retried?retryAt:Math.min(i,qs.length), right=done-wrong.length;
      if(done && right/done<.5){ const s=$("sum"); s.textContent+= lvl==="easy" ? " Every race makes you better – try again!" : " Every race makes you better. Try Easy again?"; } }catch(e){} return r; };
  const st0=start; start=function(){ window.MISS_REST=[]; try{ window.RVLOAD&&RVLOAD(); }catch(e){} return st0.apply(this,arguments); };

  // ---------- 11) vocab test: answers are kept if the page reloads ----------
  const TK="vs6_testrun";
  const saveT=()=>{ try{ if(!T||T.done) return; store(TK,JSON.stringify({k:T.ws.map(tkey), end:T.end, t0:T.t0, v:[...$("tlist").querySelectorAll("input")].map(x=>x.value), sub:$("tsub").textContent})); }catch(e){} };
  const clrT=()=>{ try{ localStorage.removeItem(TK); }catch(e){} }; window.V4CLR=clrT;
  $("tlist").addEventListener("input",saveT);
  const stt0=startTest; startTest=function(){ const r=stt0.apply(this,arguments); saveT(); return r; };
  const hi0=handIn; handIn=function(){ clrT(); return hi0.apply(this,arguments); };
  const tq0=$("tquit").onclick; $("tquit").onclick=function(){ const r=tq0.apply(this,arguments); try{ if(!T||T.done) clrT(); }catch(e){} return r; };
  function resumeTest(S){ try{ const ws=S.k.map(k=>WORDS.find(w=>tkey(w)===k)).filter(Boolean); if(ws.length!==S.k.length) return clrT();
      startTest(); if(!T) return; T.ws=ws; T.end=S.end; T.t0=S.t0; $("tsub").textContent=S.sub||$("tsub").textContent;
      const lis=[...$("tlist").querySelectorAll("li")]; lis.forEach((li,k)=>{ const d=li.querySelector(".de"), inp=li.querySelector("input"); if(d) d.textContent=ws[k].de; if(inp){ inp.setAttribute("aria-label","English for "+ws[k].de); inp.value=S.v[k]||""; } }); saveT(); }catch(e){ clrT(); } }
  setTimeout(()=>{ try{ const S=JSON.parse(store(TK)||"null"); if(!S) return; const left=S.end-Date.now(); if(left<5000){ clrT(); return; }
      const mm=Math.floor(left/60000)+":"+String(Math.floor(left/1000)%60).padStart(2,"0");
      v3ask("Continue your test?","Your answers are saved. You have "+mm+" left.","Continue the test","Start again",()=>clrT());
      const k=document.querySelector(".v3dlg .primary"); if(k) k.onclick=()=>{ document.querySelector(".v3dlg").hidden=true; resumeTest(S); }; }catch(e){} },700);

  // ---------- 12) texts ----------
  try{ const sv=document.querySelector(".savebox .hint"); if(sv) sv.textContent="Your coins live on this iPad. Keep your save code, and you can never lose them."; }catch(e){}
  try{ const h=[...document.querySelectorAll("#start .hint")].find(p=>/page number of your vocabulary list/.test(p.textContent)); if(h) h.hidden=true; }catch(e){}
  const SUB={run:()=>"Sprint against "+rivals().map(k=>CHARS[k].name).join(" and "), car:()=>"Drive your kart to the finish", horse:()=>"Gallop against "+rivals().map(k=>CHARS[k].name).join(" and ")};
  const raceSub=()=>{ try{ document.querySelectorAll(".pickc").forEach(b=>{ const s=b.querySelector(".pt>span"); if(s && SUB[b.dataset.t]) s.textContent=SUB[b.dataset.t](); }); }catch(e){} };
  const rd0=renderDays; renderDays=function(){ const r=rd0.apply(this,arguments); try{ const S=dailyState(), c=DAYC[Math.min(S.day,7)-1], nx=DAYC[Math.min(S.day+1,7)-1];
      $("dayinfo").textContent = S.got ? "Collected today! Come back tomorrow for 🪙 "+nx+"." : "Play once today: 🪙 +"+c+(S.day>1?" (day "+S.day+" in a row)":""); updStrip(); }catch(e){} return r; };
  const rs0=renderShop; renderShop=function(){ const r=rs0.apply(this,arguments); try{ if(shopTab==="ride") $("shopnote").textContent="You ride it in every race. Tap again to take it off.";
      document.querySelectorAll("#shopgrid .need").forEach(n=>{ n.textContent=n.textContent.replace(/more needed$/,"more coins needed"); }); }catch(e){} return r; };
  const rv0=renderVoice; renderVoice=function(){ const r=rv0.apply(this,arguments); try{ const info=$("voiceinfo"); if(/No English voice/.test(info.textContent)) info.textContent="No English voice on this iPad. Ask your teacher. (iPad: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Englisch)"; }catch(e){} return r; };
  const sm0=saveModal; saveModal=function(mode){ const r=sm0.apply(this,arguments); try{ const p=document.querySelector("#savebody .hint");
      if(p && mode==="show") p.textContent="Write this code in your exercise book. After you buy something, get a new code.";
      else if(p) p.textContent="Your coins and items on this iPad will be replaced."; }catch(e){} return r; };

  // ---------- 13) home screen, design A ----------
  const pick=$("pick"), TOPN={vocab:"Vocabulary",verbs:"Irregular verbs",listen:"Listen & spell",test:"Vocab test"}, THN={run:"Running",car:"Car race",horse:"Horse race"};
  if(!THN[theme]){ theme="run"; store("vs6_theme","run"); try{ applyTheme(); }catch(e){} }
  const sub0=$("sub0"); sub0.classList.add("yearchip");
  const ur0=updRules; updRules=function(){ const r=ur0.apply(this,arguments); try{ sub0.textContent="Year 6"; $("sub").textContent="Year 6"; renderProg(); setTitle(); }catch(e){} return r; };
  // progress line under the big button
  const prog=document.createElement("div"); prog.className="uprog"; prog.innerHTML="<span></span><i><b></b></i><strong></strong>";
  const hq=document.querySelector("#pick .homequick"); if(hq) hq.after(prog);
  function renderProg(){ try{ const pg=+store("vs6_page")||page; if(topic==="test"||topic==="verbs"||!(pg>=201&&pg<=231)){ prog.hidden=true; return; }
      const av=WORDS.filter(w=>w.vp<=pg); const u=Math.max(...av.map(w=>w.b)); const cur=av.filter(w=>w.b===u), n=learnt(cur);
      prog.hidden=false; prog.children[0].textContent="Unit "+u+": "+UNITS[u]; prog.querySelector("i b").style.width=Math.round(n/(cur.length||1)*100)+"%"; prog.children[2].textContent=n+" / "+cur.length+" learnt"; }catch(e){ prog.hidden=true; } }
  // the big button: CONTINUE (same practice) or PLAY (go to the menu)
  const last=()=>{ try{ const o=JSON.parse(store("vs6_last")||"null"); return o && TOPN[o.p] && THN[o.t] && o.pg>=201 && o.pg<=231 ? o : null; }catch(e){ return null; } };
  const cb=$("contbtn"), contGo=cb.onclick;
  window.renderHomeQuick=function(){ try{ const o=last(), sub=$("contsub"), b=cb.querySelector("b"); cb.classList.remove("slim");
      if(topic==="test"){ cb.hidden=true; ml.hidden=true; return; } cb.hidden=false;
      if(o && o.p===topic){ const L2=LV[o.l]||LV.easy; b.textContent="Continue"; sub.textContent=TOPN[o.p]+" · up to p. "+o.pg+" · "+THN[o.t]+" · "+L2.name; cb.dataset.mode="cont"; ml.hidden=false; }
      else { b.textContent="Play"; sub.textContent=TOPN[topic]+" · "+THN[theme]+(page?" · up to p. "+page:" · choose your page"); cb.dataset.mode="play"; ml.hidden=true; } renderProg(); }catch(e){} };
  const ml=document.createElement("button"); ml.type="button"; ml.className="menulink"; ml.textContent="Change character or page"; ml.hidden=true; ml.onclick=()=>show("start"); cb.after(ml);
  cb.onclick=function(){ if(cb.dataset.mode==="cont" && contGo) return contGo.apply(this,arguments); show("start"); };
  // race cards only choose
  document.querySelectorAll(".pickc").forEach(b=>{ b.setAttribute("aria-pressed", String(b.dataset.t===theme)); b.onclick=()=>{ theme=b.dataset.t; store("vs6_theme",theme); applyTheme(); document.querySelectorAll(".pickc").forEach(x=>x.setAttribute("aria-pressed",String(x===b))); renderHomeQuick(); }; });
  const at0=applyTheme; applyTheme=function(){ const r=at0.apply(this,arguments); try{ raceSub(); setTitle(); }catch(e){} return r; };
  const ap0=applyTopic; applyTopic=function(){ const r=ap0.apply(this,arguments); try{ renderHomeQuick(); setTitle(); }catch(e){} return r; };
  // strip: daily bonus · quests · save code
  const strip=document.createElement("div"); strip.className="hstrip"; const panels=document.createElement("div"); panels.className="hpanels";
  const day=$("daybox"), qb=$("questbox"), sb=document.querySelector("#pick .savebox");
  strip.innerHTML=`<button type="button" data-p="day" aria-expanded="false"><img src="img/ic_gift.webp" alt=""><span><span class="l1"></span><small class="l2"></small></span></button><button type="button" data-p="quest" aria-expanded="false"><img src="img/ic_map.webp" alt=""><span><span class="l1"></span></span></button>`;   // the save code is in the settings (js/97-settings-v092.js)
  [day,qb,sb].forEach(x=>{ if(x) panels.appendChild(x); });
  const map={day,quest:qb,save:sb};
  strip.querySelectorAll("button").forEach(b=>b.onclick=()=>{ const open=b.getAttribute("aria-expanded")!=="true";
    strip.querySelectorAll("button").forEach(x=>x.setAttribute("aria-expanded","false")); Object.values(map).forEach(p=>p&&p.classList.remove("open"));
    if(open){ b.setAttribute("aria-expanded","true"); const p=map[b.dataset.p]; if(p){ p.classList.add("open"); const d=p.querySelector("details"); if(d) d.open=true; setTimeout(()=>p.scrollIntoView({behavior:"smooth",block:"nearest"}),40); } } });
  function updStrip(){ try{ const S=dailyState(), c=DAYC[Math.min(S.day,7)-1];
      const l1=strip.querySelector('[data-p="day"] .l1');   // "Day 3" and a coin chip "+80 (coin)", or a tick when collected
      l1.innerHTML='<span class="dl"></span><span class="dcoin"></span>'; l1.firstChild.textContent="Day "+S.day;
      l1.lastChild.innerHTML = S.got ? "&#10003; done" : '<b></b><img src="img/ic_coin.webp" alt="coins">'; if(!S.got) l1.querySelector("b").textContent="+"+c;
      l1.lastChild.classList.toggle("got",!!S.got);
      strip.querySelector('[data-p="day"] .l2').textContent = S.got ? "Come back tomorrow" : "Play once today";
      const Q=quests(); strip.querySelector('[data-p="quest"] .l1').textContent="Quests "+(Q.done||[]).length+"\u00a0/\u00a0"+(Q.ids||[]).length; }catch(e){} }
  const rq0=renderQuests; renderQuests=function(){ const r=rq0.apply(this,arguments); updStrip(); return r; };
  // two columns on wide screens
  const cols=document.createElement("div"); cols.className="hcols"; const L=document.createElement("div"), R=document.createElement("div"); cols.append(L,R);
  const ttl=document.querySelector("#pick .ttlpic"), vs=document.querySelector("#pick .vs");
  const first=ttl||hq; first.before(cols);
  [vs,ttl,hq,prog].forEach(x=>{ if(x) L.appendChild(x); });
  [...pick.children].filter(x=>x!==cols && !x.classList.contains("headrow") && x!==sub0).forEach(x=>R.appendChild(x));
  R.appendChild(strip); R.appendChild(panels);

  // ---------- 14) setup screen, design A ----------
  const stEl=$("start");
  function setTitle(){ try{ $("thname").textContent=(TOPN[topic]||"Vocabulary")+" · "+(THN[theme]||"Running"); }catch(e){} }
  // unit chips above the page stepper
  const pbox=document.querySelector("#start .pagebox"), pin=$("page");
  const urow=document.createElement("div"); urow.className="unitrow"; urow.setAttribute("role","group"); urow.setAttribute("aria-label","Unit");
  const UR={}; Object.keys(UNITS).forEach(u=>{ const ws=WORDS.filter(w=>w.b===+u); UR[u]={min:Math.min(...ws.map(w=>w.vp)), max:Math.max(...ws.map(w=>w.vp)), ws}; });
  Object.keys(UNITS).forEach(u=>{ const b=document.createElement("button"); b.type="button"; b.dataset.u=u; b.innerHTML=`Unit ${u}<i><b></b></i>`; b.setAttribute("aria-label","Unit "+u+": "+UNITS[u]);
    b.onclick=()=>{ const nx=UR[+u+1]; pin.value=nx && nx.min-1>=UR[u].min ? nx.min-1 : UR[u].max; pin.oninput&&pin.oninput(); renderUnits(); }; urow.appendChild(b); });
  if(pbox){ pbox.before(urow); const lab=document.querySelector('#start label[for="page"]'); if(lab) lab.textContent="Which unit and page?"; }
  function renderUnits(){ try{ const pg=page; let cu=0; if(pg>=201&&pg<=231){ const av=WORDS.filter(w=>w.vp<=pg); cu=Math.max(...av.map(w=>w.b)); }
      urow.querySelectorAll("button[data-u]").forEach(b=>{ const u=b.dataset.u, n=learnt(UR[u].ws), all=UR[u].ws.length||1;   // bar of learnt words, gold when complete
        b.setAttribute("aria-pressed",String(+u===cu)); b.querySelector("i b").style.width=Math.round(n/all*100)+"%";
        b.classList.toggle("full",n>=all); b.setAttribute("aria-label",`Unit ${u}: ${UNITS[u]} · ${n} of ${all} words learnt`); }); }catch(e){} }
  // − page +
  if(pbox && pin){ const st=document.createElement("div"); st.className="pstep";
    const stepBy=d=>{ let v=Math.floor(+pin.value)||(d>0?200:232); const w=Math.max(201,Math.min(231,v+d)); if(w===v) return false; pin.value=w; pin.oninput&&pin.oninput(); renderUnits(); return true; };
    // holding − or + runs through the pages (after 0.4 s, then about 11 pages a second) (v0.10.23)
    const mk=(t,l,d)=>{ const b=document.createElement("button"); b.type="button"; b.textContent=t; b.setAttribute("aria-label",l);
      let hold=0, rep=0, ran=false; const stop=()=>{ clearTimeout(hold); clearInterval(rep); hold=rep=0; };
      b.addEventListener("pointerdown",e=>{ if(e.button>0) return; stop(); ran=false;
        hold=setTimeout(()=>{ rep=setInterval(()=>{ ran=true; if(!stepBy(d)) stop(); else try{ sfx.tap(); }catch(x){} },90); },400); });
      ["pointerup","pointercancel","pointerleave"].forEach(t=>b.addEventListener(t,stop));
      b.onclick=()=>{ if(ran){ ran=false; return; } stepBy(d); }; return b; };
    pin.before(st); st.append(mk("−","Page down",-1),pin,mk("+","Page up",1)); }
  const pi0=pin.oninput; pin.oninput=function(){ const r=pi0&&pi0.apply(this,arguments); renderUnits(); renderHomeQuick(); return r; };
  // level buttons with one line each
  const LD={easy:"Tap the answer · more time",normal:"Tap and type",hard:"Type every word · more points"};
  document.querySelectorAll("#levels button").forEach((b,k)=>{ const key=Object.keys(LV)[k]; if(!b.querySelector("small")){ const s=document.createElement("small"); s.textContent=LD[key]||""; b.appendChild(s); } const em=b.querySelector("span"); if(em && !em.textContent.trim()) em.remove(); b.addEventListener("click",()=>setTimeout(renderBest,0)); });
  // best medal as one line instead of the shelf
  const shelf=$("shelf"); const shH=shelf && shelf.previousElementSibling; if(shH && shH.tagName==="H2") shH.classList.add("shelfh");
  const best=document.createElement("div"); best.className="bestline"; if(shelf) shelf.after(best);
  function renderBest(){ try{ const b=bests()[lvl], name=LV[lvl].name;
      best.innerHTML=`<img alt="" src="img/ic_${b&&b.t>=0?"m"+Math.min(5,b.t):"mlock"}.webp"><span></span>`;
      best.querySelector("span").textContent = b && b.t>=0 ? "Best on "+name+": "+TIER_N[b.t]+" medal · "+b.s.toLocaleString("en")+" points" : b ? "Best on "+name+": "+b.s.toLocaleString("en")+" points – go for Bronze!" : "No medal on "+name+" yet – go for Bronze!"; }catch(e){} }
  const rsh0=renderShelf; renderShelf=function(){ const r=rsh0.apply(this,arguments); renderBest(); return r; };
  // two columns on wide screens: scene + character left, choices right
  const scene=stEl.querySelector(".scene"); if(scene){ const sc=document.createElement("div"); sc.className="scols"; const a=document.createElement("div"), z=document.createElement("div"); sc.append(a,z); scene.before(sc);
    a.appendChild(scene); [...stEl.children].filter(x=>x!==sc && !x.classList.contains("setbar") && !x.classList.contains("foot")).forEach(x=>z.appendChild(x)); }
  // wide screens: the character picture keeps its wide shape across the page, unit and level sit side by side below it
  { const z=stEl.querySelector(".scols>div:last-child"), lev=$("levels"); if(z && lev && lev.parentNode===z){ z.previousElementSibling.className="sc-pic"; z.className="sc-opt";
      const l=document.createElement("div"), r=document.createElement("div"), kids=[...z.children], from=kids.indexOf(lev.previousElementSibling); kids.forEach((x,k)=>(k<from?l:r).appendChild(x)); z.append(l,r); const how=stEl.querySelector(".howto"); if(how) r.appendChild(how); } }
  // the start button says what is still missing
  const goB=$("go"), GOTXT=goB.textContent;
  const goLabel=()=>{ goB.textContent = !goB.disabled ? GOTXT : !page ? "Choose a unit first" : topic==="listen" && page>=201 && page<=231 && !canSpeak() ? "No English voice found" : "Choose another page"; };
  const urGo=updRules; updRules=function(){ const r=urGo.apply(this,arguments); try{ goLabel(); }catch(e){} return r; };
  // the test supervisor speaks for your own character, no name
  // first draw
  goLabel();
  raceSub(); setTitle(); renderUnits(); renderBest(); renderHomeQuick(); updStrip(); sub0.textContent="Year 6"; renderProg();
}catch(e){ console.log("v04",e); } })();

/* ==== js/60-resume-mywords-tasks.js ==== */
// ===== v0.4 part 2: race resume, My words, new task types (word order, pairs), small animations =====
(function(){ try{
  const RK="vs6_racerun";
  // ---------- A) new task types: put the words in order, find the pairs ----------
  Object.assign(SECS,{order:26,pairs:32}); Object.assign(BASE,{order:170,pairs:150}); Object.assign(FAM,{order:"ord",pairs:"pairs"});
  LV.easy.types=["mcEnDe","tf","scramble","mcDeEn","cloze","pairs","type","mcDeEn","cloze","tf"];
  LV.normal.types=["mcEnDe","pairs","cloze","mcDeEn","tf","mcEnDe","order","type","mcDeEn","scramble"];
  LV.hard.types=["clozeType","type","order","scramble","clozeType","cloze","type","scramble","clozeType","mcDeEn"];
  const fillWord=w=>disp(w.en).replace(/^\(to\)\s+/,"").replace(/\s+(sth|sb)\.?$/,"");
  const orderOk=w=>{ if(!w||w.verb||!w.ex||w.x) return null; const f=fillWord(w); if(/[()\/…]|\.\.\./.test(f) || /\b(sth|sb|smth|smb)\b/.test(f)) return null;
    // v0.8: only ONE sentence – the one with the gap (example lines can hold two sentences or a dialogue)
    const m1=w.ex.match(/[^.!?]*___[^.!?]*[.!?]*["”’)]?/), one=(m1?m1[0]:w.ex).replace(/^[\s–—\-”’"]+/,""); if(/^[a-z]/.test(one)) return null;
    let s=one.replace("___",f).replace(/\s+/g," ").trim(); s=s.charAt(0).toUpperCase()+s.slice(1); if(/[–—]/.test(s)) return null; const t=s.split(" "); return t.length>=4 && t.length<=9 ? chunk6(t) : null; };
  // v1.0.16: at most 6 pieces for Year 6: small words (the, a, to, my ...) stick to the word after them, then the shortest neighbours join
  const DET=/^(a|an|the|my|your|his|her|its|our|their|this|that|these|those|some|every|no)$/i, PREP=/^(to|of|in|on|at|for|with|from|very|not)$/i;
  function chunk6(t){ t=t.slice(); const bare=x=>x.replace(/[.,!?;:"“”]/g,"");
    while(t.length>6){ let i=-1;
      // 1) a determiner joins the word after it (the bus, my mum), 2) a short preposition joins it (at the, to school),
      // 3) otherwise the two shortest neighbours join
      for(const re of [DET,PREP]){ for(let k=t.length-2;k>=0;k--) if(re.test(bare(t[k])) && !t[k].includes(" ") && !DET.test(bare(t[k+1]))){ i=k; break; } if(i>=0) break; }
      if(i<0){ let best=1e9; for(let k=0;k<t.length-1;k++){ const L=t[k].length+t[k+1].length; if(L<best){ best=L; i=k; } } }
      t.splice(i,2,t[i]+" "+t[i+1]); } return t; }
  const pairsFor=w=>{ if(!w||w.verb||w.x) return null; const pool=shuffle(WORDS.filter(x=>x!==w && x.b===w.b && !x.x && x.de!==w.de && x.en!==w.en && !(window.SIM&&SIM(x,w)) && x.de.length<34 && disp(x.en).length<26));
    const pick=[w]; for(const x of pool){ if(pick.length>=4) break; if(pick.every(p=>p.de!==x.de && disp(p.en)!==disp(x.en) && !(window.SIM&&SIM(p,x)))) pick.push(x); } return pick.length===4 ? pick : null; };
  const b1=build; build=function(q){ try{
      if(q && q.t==="order"){ const t=orderOk(q.w); if(t) return {kind:"order", dir:"Put the words in the right order.", q:disp(q.w.en)+" = "+q.w.de, long:true, tokens:t, answer:t.join(" "), em:q.w.em};
        q.t = q.w.ex ? "cloze" : "mcEnDe"; }
      if(q && q.t==="pairs"){ const p=pairsFor(q.w); if(p) return {kind:"pairs", dir:"Find the pairs.", q:"Tap an English word, then its German partner.", long:true, words:p, answer:disp(q.w.en)+" = "+q.w.de, em:""};
        q.t = "mcEnDe"; } }catch(e){}
    return b1.apply(this,arguments); };
  // v1.0.30: the word tiles can also be dragged (tapping still works). The tile under the finger never moves in the DOM while
  // it is dragged (iPads drop the touch otherwise): it floats, and a gap of the same size shows where it will land.
  function dragTiles(box,line,bank,changed){ let D=null; const still=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tiles=c=>[...c.children].filter(x=>!D||(x!==D.b&&x!==D.gap));
    const slide=move=>{ const T=[...tiles(line),...tiles(bank)], a=T.map(t=>[t.offsetLeft,t.offsetTop]); move(); if(still()) return;
      T.forEach((t,k)=>{ const x=a[k][0]-t.offsetLeft, y=a[k][1]-t.offsetTop; if((x||y)&&t.animate) t.animate([{transform:`translate(${x}px,${y}px)`},{transform:"none"}],{duration:150,easing:"ease-out"}); }); };
    const place=()=>{ const cx=D.b.offsetLeft+D.w/2, cy=D.b.offsetTop+D.h/2, to=cy<(line.offsetTop+line.offsetHeight+bank.offsetTop)/2?line:bank;
      const before=tiles(to).find(t=>cy<t.offsetTop-4 || (cy<t.offsetTop+t.offsetHeight+4 && cx<t.offsetLeft+t.offsetWidth/2))||null;
      let n=D.gap.nextSibling; while(n===D.b) n=n.nextSibling;
      if(D.gap.parentNode!==to || n!==before) slide(()=>to.insertBefore(D.gap,before)); };
    const lift=()=>{ const b=D.b; D.w=b.offsetWidth; D.h=b.offsetHeight; D.l=b.offsetLeft; D.t=b.offsetTop; D.k=(b.getBoundingClientRect().width/D.w)||1;
      const g=D.gap=document.createElement("span"); g.className="v4gap"; g.style.width=D.w+"px"; g.style.height=D.h+"px"; b.before(g);
      b.style.width=D.w+"px"; b.style.left=D.l+"px"; b.style.top=D.t+"px"; b.classList.add("v4drag"); box.classList.add("v4on"); D.on=true; };
    const move=e=>{ if(!D||e.pointerId!==D.id) return; if(locked||!box.isConnected) return end(e); const dx=e.clientX-D.x, dy=e.clientY-D.y;
      if(!D.on){ if(Math.hypot(dx,dy)<7) return; lift(); }
      e.preventDefault(); D.b.style.left=D.l+dx/D.k+"px"; D.b.style.top=D.t+dy/D.k+"px"; place(); };
    const end=e=>{ if(!D||e.pointerId!==D.id) return; ["pointermove","pointerup","pointercancel"].forEach((n,k)=>window.removeEventListener(n,k?end:move));
      const d=D; D=null; if(!d.on) return; const b=d.b, x=b.offsetLeft, y=b.offsetTop;
      b.classList.remove("v4drag"); b.style.cssText=""; d.gap.replaceWith(b); box.classList.remove("v4on"); b.dragged=true; setTimeout(()=>{ b.dragged=false; },60);
      if(!still()&&b.animate) b.animate([{transform:`translate(${x-b.offsetLeft}px,${y-b.offsetTop}px) scale(1.06)`},{transform:"none"}],{duration:150,easing:"ease-out"});
      changed(); };
    box.addEventListener("pointerdown",e=>{ const b=e.target.closest&&e.target.closest(".v4line button,.v4bank button"); if(!b||D||locked||e.button>0) return;
      D={b,id:e.pointerId,x:e.clientX,y:e.clientY}; window.addEventListener("pointermove",move,{passive:false}); window.addEventListener("pointerup",end); window.addEventListener("pointercancel",end); }); }
  function renderOrder(){ const box=document.createElement("div"); box.className="v4ord";
    box.innerHTML='<div class="v4line" aria-label="Your sentence"></div><div class="v4bank"></div><button class="primary" disabled>Check</button>';
    const line=box.querySelector(".v4line"), bank=box.querySelector(".v4bank"), chk=box.querySelector("button");
    let order=shuffle(cur.tokens.map((t,k)=>({t,k}))); if(order.map(o=>o.t).join(" ")===cur.answer) order=order.reverse();
    order.forEach(o=>{ const b=document.createElement("button"); b.type="button"; b.textContent=o.t;
      b.onclick=()=>{ if(locked || b.dragged) return; (b.parentNode===bank?line:bank).appendChild(b); chk.disabled=bank.children.length>0; }; bank.appendChild(b); });
    dragTiles(box,line,bank,()=>{ chk.disabled=bank.children.length>0; });
    chk.onclick=()=>{ const got=[...line.children].map(b=>b.textContent).join(" "); answer(line, got===cur.answer, cur.answer); };
    $("ans").innerHTML=""; $("ans").appendChild(box); }
  function renderPairs(){ const box=document.createElement("div"); box.className="v4pairs"; const L1=document.createElement("div"), R1=document.createElement("div"); box.append(L1,R1);
    let sel=null, miss=0, done=0;
    const mk=(w,side,txt)=>{ const b=document.createElement("button"); b.type="button"; b.textContent=txt; b.dataset.k=WORDS.indexOf(w); b.dataset.s=side;
      b.onclick=()=>{ if(locked||b.disabled) return;
        if(!sel || sel.dataset.s===side){ if(sel) sel.classList.remove("on"); sel=b; b.classList.add("on"); return; }
        if(sel.dataset.k===b.dataset.k){ [sel,b].forEach(x=>{ x.classList.remove("on"); x.classList.add("ok"); x.disabled=true; }); sel=null; done++;
          if(done===4) setTimeout(()=>answer(box, miss<=1, cur.answer),350); }
        else { miss++; const a=sel; [a,b].forEach(x=>{ x.classList.remove("on"); x.classList.add("no"); }); setTimeout(()=>[a,b].forEach(x=>x.classList.remove("no")),450); sel=null; } };
      return b; };
    shuffle(cur.words.slice()).forEach(w=>L1.appendChild(mk(w,"en",disp(w.en))));
    shuffle(cur.words.slice()).forEach(w=>R1.appendChild(mk(w,"de",w.de)));
    $("ans").innerHTML=""; $("ans").appendChild(box); }

  // ---------- B) race resume after a reload ----------
  const wref=w=>{ if(w&&w.verb){ const v=VERBS.indexOf(w.verb); return v<0?null:{v,f:w.f}; } const k=WORDS.indexOf(w); return k<0?null:{w:k}; };
  const wget=r=>{ if(!r) return null; if(r.v!==undefined){ const v=VERBS[r.v]; if(!v) return null; return {verb:v, f:r.f, en:v.inf+" – "+v.past+(v.pp?" – "+v.pp:""), de:v.de, em:r.f==="past"?"⏮️":"✅", b:0, ex:"", x:""}; } return WORDS[r.w]||null; };
  const raceClr=()=>{ try{ localStorage.removeItem(RK); }catch(e){} };
  function raceSave(){ try{ if((window.MPR&&MPR.on)) return; if($("play").classList.contains("hidden") || i>=qs.length) return;
      const Q=qs.map(q=>{ const r=wref(q.w); return r?{r,t:q.t,retry:!!q.retry}:null; }); if(Q.some(x=>!x)) return;
      const ms=missed.map(wref); if(ms.some(x=>!x)) return;
      store(RK,JSON.stringify({ts:Date.now(), topic, vform, theme, lvl, page, tricky, Q, i, score, streak, maxSt, wrong, still, ms, retried, retryAt, retryShown, revAt, broke, dist, oppD, goalN})); }catch(e){} }
  const nx0=next; next=function(){ const r=nx0.apply(this,arguments);
    try{ if(cur && !locked && cur.kind==="order") renderOrder(); else if(cur && !locked && cur.kind==="pairs") renderPairs(); }catch(e){}
    raceSave(); return r; };
  const fin0=finish; finish=function(){ raceClr(); return fin0.apply(this,arguments); };
  const dq=$("doquit"); if(dq){ const dq0=dq.onclick; dq.onclick=function(){ raceClr(); return dq0&&dq0.apply(this,arguments); }; dq.addEventListener("click",raceClr); }
  function raceResume(S){ try{
      topic=S.topic; vform=S.vform||vform; theme=S.theme; store("vs6_topic",topic); store("vs6_theme",theme);
      try{ applyTopic(); }catch(e){} try{ applyTheme(); }catch(e){}
      const li=Object.keys(LV).indexOf(S.lvl); const lb=document.querySelectorAll("#levels button")[li]; if(lb) lb.click();
      if(S.page){ $("page").value=S.page; $("page").oninput&&$("page").oninput(); }
      const Q=S.Q.map(x=>{ const w=wget(x.r); return w?{w,t:x.t,retry:x.retry||undefined}:null; }); if(Q.some(x=>!x)) return raceClr();
      start(S.tricky);
      qs=Q; i=S.i; score=S.score; streak=S.streak; maxSt=S.maxSt; wrong=S.wrong||[]; still=S.still||[]; missed=(S.ms||[]).map(wget).filter(Boolean);
      retried=S.retried; retryAt=S.retryAt; retryShown=S.retryShown; revAt=S.revAt; broke=S.broke; goalN=S.goalN; dist=S.dist; oppD=S.oppD;
      setTiers(Q.filter(q=>!q.retry).length); moveFox(); moveHare(); $("pts").dataset.v=score; $("pts").textContent=score; renderTop(); }catch(e){ raceClr(); } }
  setTimeout(()=>{ try{ const S=JSON.parse(store(RK)||"null"); if(!S) return; if(Date.now()-S.ts>3*3600e3){ raceClr(); return; }
      const d=document.querySelector(".v3dlg"); if(d && !d.hidden) return;
      v3ask("Continue your race?","You stopped at question "+(Math.min(S.i,(S.goalN||20)-1)+1)+" of "+(S.goalN||20)+".","Continue the race","Start again",()=>raceClr());
      const k=document.querySelector(".v3dlg .primary"); if(k) k.onclick=()=>{ document.querySelector(".v3dlg").hidden=true; raceResume(S); }; }catch(e){} },900);

  // ---------- C) My words: your tricky words, listen, flash cards ----------
  const mw=document.createElement("div"); mw.id="mywords"; mw.hidden=true; mw.setAttribute("role","dialog"); mw.setAttribute("aria-modal","true"); mw.setAttribute("aria-label","My words");
  mw.innerHTML='<div class="mwbox"><div class="mwhead"><b>My words</b><button class="mwx" type="button" aria-label="Close">✕</button></div><p class="mwsub"></p><div class="mwlist"></div><div class="mwcard" hidden></div><div class="mwfoot"><button class="primary mwgo" type="button">Practise with cards</button><button class="ghost mwrace" type="button">Race my words</button></div></div>';
  document.body.appendChild(mw);
  const mwList=mw.querySelector(".mwlist"), mwCard=mw.querySelector(".mwcard"), mwSub=mw.querySelector(".mwsub");
  function mwOpen(){ const T=trickyWords(); mw.hidden=false; mwCard.hidden=true; mwList.hidden=false; mw.querySelector(".mwfoot").hidden=!T.length;
    mwSub.textContent = T.length ? "" : "No tricky words yet. Words you get wrong in a race will show up here.";
    mwList.innerHTML=""; T.slice(0,40).forEach(w=>{ const r=document.createElement("div"); r.className="mwrow";
      r.innerHTML='<button type="button" class="mwsay" aria-label="Listen"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#2b2233"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="#2b2233" stroke-width="2" stroke-linecap="round"/></svg></button><span class="en"></span><span class="de"></span>';
      r.querySelector(".en").textContent=disp(w.en); r.querySelector(".de").textContent=w.de; r.querySelector(".mwsay").onclick=()=>say(sayText(w)); mwList.appendChild(r); });
    mw.querySelector(".mwrace").hidden=!T.length; }
  let deck=[], dk=0;
  function card(){ if(dk>=deck.length){ mwCard.innerHTML='<b class="mwdone">Done! Great work.</b><button type="button" class="primary mwback">Back to my list</button>'; mwCard.querySelector(".mwback").onclick=mwOpen; return; }
    const w=deck[dk]; mwCard.innerHTML='<div class="mwn">'+(dk+1)+' / '+deck.length+'</div><button type="button" class="mwflip" aria-label="Turn the card"><span class="f"></span><span class="b" hidden></span></button><div class="mwbtns" hidden><button type="button" class="ghost mwno">Not yet</button><button type="button" class="primary mwyes">I knew it</button></div>';
    const fl=mwCard.querySelector(".mwflip"), f=fl.querySelector(".f"), b=fl.querySelector(".b"), bt=mwCard.querySelector(".mwbtns");
    f.textContent=w.de; b.textContent=disp(w.en);
    fl.onclick=()=>{ if(!b.hidden) return; f.hidden=true; b.hidden=false; bt.hidden=false; fl.classList.add("turned"); say(sayText(w)); };
    mwCard.querySelector(".mwyes").onclick=()=>{ trickyMark(w,true); boxMark(w,true); dk++; card(); };
    mwCard.querySelector(".mwno").onclick=()=>{ deck.push(w); dk++; card(); }; }
  mw.querySelector(".mwgo").onclick=()=>{ deck=shuffle(trickyWords().slice(0,15)); dk=0; mwList.hidden=true; mw.querySelector(".mwfoot").hidden=true; mwCard.hidden=false; card(); };
  mw.querySelector(".mwrace").onclick=()=>{ mw.hidden=true; if(topic!=="vocab"){ topic="vocab"; store("vs6_topic","vocab"); try{ applyTopic(); }catch(e){} } start(true); };
  mw.querySelector(".mwx").onclick=()=>{ mw.hidden=true; try{ window.V4MWUPD&&V4MWUPD(); }catch(e){} };
  mw.addEventListener("click",e=>{ if(e.target===mw){ mw.hidden=true; try{ window.V4MWUPD&&V4MWUPD(); }catch(e){} } });
  const strip=document.querySelector(".hstrip");
  if(strip){ const b=document.createElement("button"); b.type="button"; b.className="mwtile"; b.innerHTML='<img src="img/ic_cards.svg" alt=""><span><span class="l1">My words</span><small class="l2"></small></span>';
    b.onclick=mwOpen; strip.prepend(b);
    const upd=()=>{ try{ const n=trickyWords().length; b.querySelector(".l2").textContent = n ? n+" to practise" : "Nothing to practise"; }catch(e){} };
    window.V4MWUPD=upd; upd(); const rq=window.renderHomeQuick; if(typeof renderHomeQuick==="function"){ renderHomeQuick=function(){ const r=rq.apply(this,arguments); upd(); return r; }; } const sh1=show; show=function(id){ const r=sh1.apply(this,arguments); if(id==="pick") upd(); return r; }; }

  // ---------- D) small animations (off in calm mode / reduced motion) ----------
  const calm=()=>document.documentElement.classList.contains("focus")||document.body.classList.contains("focus")||document.body.classList.contains("calm")||matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cb=$("contbtn"); if(cb){ cb.addEventListener("pointerdown",()=>{ if(calm()) return; cb.classList.remove("v4go"); void cb.offsetWidth; cb.classList.add("v4go"); }); }
}catch(e){ console.log("v04b",e); } })();

/* ==== js/70-golden-look.js ==== */

// ===== v0.4 part 3: Golden look in the paper-craft style (gold figures in menus, race, shop) =====
(function(){ try{
// GOLD v3: polished gold statue look from a paper-craft figure picture (keeps the white sticker border)
window.GOLDIFY=function(src,keep2x){
  const w=src.naturalWidth||src.width, h=src.naturalHeight||src.height, S=2;
  const W=w*S, H=h*S, cv=document.createElement("canvas"); cv.width=W; cv.height=H;
  const x=cv.getContext("2d",{willReadFrequently:true}); x.imageSmoothingQuality="high"; x.drawImage(src,0,0,W,H);
  const id=x.getImageData(0,0,W,H), d=id.data, N=W*H;
  const A=new Float32Array(N), Y=new Float32Array(N), white=new Uint8Array(N), RO=new Float32Array(N), CH=new Float32Array(N), OX=new Float32Array(N), CR=new Float32Array(N), CG=new Float32Array(N), CB=new Float32Array(N);
  for(let i=0,p=0;i<N;i++,p+=4){ const r=d[p]/255,g=d[p+1]/255,b=d[p+2]/255; A[i]=d[p+3]/255; Y[i]=.299*r+.587*g+.114*b;
    const mx=Math.max(r,g,b), mn=Math.min(r,g,b); white[i]=(mn>.80 && mx-mn<.12)?1:0;
    CR[i]=r; CG[i]=g; CB[i]=b;
    const sat=mx>0?(mx-mn)/mx:0; let hue=0; if(mx-mn>1e-4){ if(mx===r) hue=((g-b)/(mx-mn)+6)%6; else if(mx===g) hue=(b-r)/(mx-mn)+2; else hue=(r-g)/(mx-mn)+4; } hue*=60;
    const warm=(hue<55||hue>345)?1:0;                                   // orange, brown, yellow: the fur
    RO[i]=(!warm && sat>.22 && mx>.25)?1:0;                              // coloured clothes and bands -> rose gold
    CH[i]=(mn>.70 && sat<.22)?1:0;                                       // white and light parts -> champagne gold
    OX[i]=(mx<.22)?1:0; }                                                // pupils, nose, dark lines -> polished onyx
  const D=new Float32Array(N); for(let i=0;i<N;i++) D[i]=A[i]>.5?1e4:0;
  for(let y=0;y<H;y++) for(let xx=0;xx<W;xx++){ const i=y*W+xx; if(!D[i]) continue; let v=D[i];
    if(xx>0) v=Math.min(v,D[i-1]+1); if(y>0){ v=Math.min(v,D[i-W]+1); if(xx>0) v=Math.min(v,D[i-W-1]+1.414); if(xx<W-1) v=Math.min(v,D[i-W+1]+1.414); } if(xx===0||y===0) v=Math.min(v,1); D[i]=v; }
  for(let y=H-1;y>=0;y--) for(let xx=W-1;xx>=0;xx--){ const i=y*W+xx; if(!D[i]) continue; let v=D[i];
    if(xx<W-1) v=Math.min(v,D[i+1]+1); if(y<H-1){ v=Math.min(v,D[i+W]+1); if(xx<W-1) v=Math.min(v,D[i+W+1]+1.414); if(xx>0) v=Math.min(v,D[i+W-1]+1.414); } if(xx===W-1||y===H-1) v=Math.min(v,1); D[i]=v; }
  const B=new Uint8Array(N), q=new Int32Array(N); let qh=0,qt=0; const bmax=Math.max(6,Math.min(W,H)*.075);
  for(let i=0;i<N;i++) if(white[i] && D[i]>0 && D[i]<=2.5){ B[i]=1; q[qt++]=i; }
  while(qh<qt){ const i=q[qh++], y=(i/W)|0, xx=i-y*W; const nb=[xx>0?i-1:-1, xx<W-1?i+1:-1, y>0?i-W:-1, y<H-1?i+W:-1];
    for(const j of nb){ if(j>=0 && !B[j] && white[j] && D[j]<=bmax){ B[j]=1; q[qt++]=j; } } }
  const M=new Float32Array(N); for(let i=0;i<N;i++) M[i]=(A[i]>.02 && !B[i])?1:0;
  const blur=(src,r)=>{ if(r<1) return src; const t=new Float32Array(N), o=new Float32Array(N), k=2*r+1;
    for(let y=0;y<H;y++){ let s=0; for(let xx=-r;xx<=r;xx++) s+=src[y*W+Math.min(W-1,Math.max(0,xx))];
      for(let xx=0;xx<W;xx++){ t[y*W+xx]=s/k; s+=src[y*W+Math.min(W-1,xx+r+1)]-src[y*W+Math.max(0,xx-r)]; } }
    for(let xx=0;xx<W;xx++){ let s=0; for(let y=-r;y<=r;y++) s+=t[Math.min(H-1,Math.max(0,y))*W+xx];
      for(let y=0;y<H;y++){ o[y*W+xx]=s/k; s+=t[Math.min(H-1,y+r+1)*W+xx]-t[Math.max(0,y-r)*W+xx]; } } return o; };
  const sc=W/400, R=v=>Math.max(1,Math.round(v*sc));
  // edge-preserving smoothing (guided filter): the corrugated paper becomes polished metal, eyes and lines stay sharp
  const gf=(I,r,eps)=>{ const II=new Float32Array(N); for(let i=0;i<N;i++) II[i]=I[i]*I[i]; const mI=blur(I,r), mII=blur(II,r), a=new Float32Array(N), b=new Float32Array(N);
    for(let i=0;i<N;i++){ const v=mII[i]-mI[i]*mI[i]; a[i]=v/(v+eps); b[i]=mI[i]-a[i]*mI[i]; } const ma=blur(a,r), mb=blur(b,r), o=new Float32Array(N); for(let i=0;i<N;i++) o[i]=ma[i]*I[i]+mb[i]; return o; };
  const Ys=blur(gf(gf(Y,R(6),.006),R(4),.004),R(1));        // smooth: the corrugated paper becomes polished metal
  const Mb=blur(blur(M,R(8)),R(8));             // rounded body
  const Yb=blur(blur(Ys,R(9)),R(9));            // local average
  const Md=blur(blur(blur(M,R(26)),R(26)),R(26));   // big dome: the figure reads as a round statue
  const ROs=blur(blur(RO,R(1.5)),R(1.5)), CHs=blur(blur(CH,R(1.5)),R(1.5)), OXbig=blur(blur(OX,R(9)),R(9));
  for(let i=0;i<N;i++) if(OXbig[i]>.42) OX[i]=0;                       // only small dark spots (pupils, nose) become onyx, big dark fur stays gold
  const OXs=blur(OX,R(1));
  const Cr=gf(CR,R(4),.004), Cg=gf(CG,R(4),.004), Cb=gf(CB,R(4),.004);
  const E=new Float32Array(N); for(let y=1;y<H-1;y++) for(let xx=1;xx<W-1;xx++){ const i=y*W+xx; let m=0;
    for(const C of [Cr,Cg,Cb]){ const gx=C[i+1]-C[i-1], gy=C[i+W]-C[i-W]; m+=gx*gx+gy*gy; } E[i]=Math.min(1,Math.max(0,Math.sqrt(m)/Math.max(1,sc*.9)-.035)*3.6); }
  const Eb=blur(E,R(1.2));                                              // engraved grooves along every colour border
  const Yn=blur(blur(Ys,R(3.5)),R(3.5));          // calmer relief for the light: no speckled highlights
  const Ht=new Float32Array(N); for(let i=0;i<N;i++) Ht[i]=Md[i]*3.2+Mb[i]*1.0+Yn[i]*.75-Eb[i]*.55;   // plates of the drawing are raised, edges rounded
  const stops=[[0,[44,10,0]],[.12,[104,40,0]],[.25,[166,82,2]],[.38,[214,130,8]],[.50,[240,172,24]],[.62,[252,204,52]],[.74,[255,226,104]],[.85,[255,242,176]],[.93,[255,251,228]],[1,[255,255,255]]];
  const ramp=new Uint8Array(256*3); for(let k=0;k<256;k++){ const t=k/255; let j=0; while(j<stops.length-2 && t>stops[j+1][0]) j++;
    const a=stops[j],b=stops[j+1], u=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]))), s=u*u*(3-2*u); for(let c=0;c<3;c++) ramp[k*3+c]=Math.round(a[1][c]+(b[1][c]-a[1][c])*s); }
  const mk=st=>{ const o=new Uint8Array(256*3); for(let k=0;k<256;k++){ const t=k/255; let j=0; while(j<st.length-2 && t>st[j+1][0]) j++;
    const a=st[j],b=st[j+1], u=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]))), s=u*u*(3-2*u); for(let c=0;c<3;c++) o[k*3+c]=Math.round(a[1][c]+(b[1][c]-a[1][c])*s); } return o; };
  const rose=mk([[0,[46,8,4]],[.14,[110,34,22]],[.30,[170,74,50]],[.46,[214,116,84]],[.60,[236,152,116]],[.74,[248,190,156]],[.87,[255,224,200]],[.95,[255,244,234]],[1,[255,255,255]]]);
  const champ=mk([[0,[60,40,10]],[.16,[128,96,44]],[.32,[186,152,88]],[.48,[220,194,134]],[.62,[238,220,170]],[.76,[248,238,204]],[.88,[255,250,232]],[1,[255,255,255]]]);
  const onyx=mk([[0,[6,4,2]],[.40,[22,16,10]],[.62,[48,36,22]],[.80,[150,120,80]],[.92,[245,232,200]],[1,[255,255,255]]]);
  const nrm=v=>{ const n=Math.hypot(...v); return v.map(a=>a/n); };
  const L1=nrm([-.6,-.75,.5]), H1=nrm([L1[0],L1[1],L1[2]+1]), L2=nrm([.7,-.2,.6]), H2=nrm([L2[0],L2[1],L2[2]+1]);
  const k=11*sc;
  for(let y=0;y<H;y++) for(let xx=0;xx<W;xx++){ const i=y*W+xx, p=i*4; if(A[i]<=0.002) continue;
    if(B[i]){ d[p]=255; d[p+1]=253; d[p+2]=246; continue; }
    const hx=(Ht[y*W+Math.min(W-1,xx+1)]-Ht[y*W+Math.max(0,xx-1)])*k, hy=(Ht[Math.min(H-1,y+1)*W+xx]-Ht[Math.max(0,y-1)*W+xx])*k;
    let nx=-hx, ny=-hy, nz=1; const nn=Math.hypot(nx,ny,nz); nx/=nn; ny/=nn; nz/=nn;
    const dif=Math.max(0,nx*L1[0]+ny*L1[1]+nz*L1[2]);
    const s1=Math.pow(Math.max(0,nx*H1[0]+ny*H1[1]+nz*H1[2]),70), s2=Math.pow(Math.max(0,nx*H2[0]+ny*H2[1]+nz*H2[2]),30);
    // reflected environment: bright studio sky above, dark horizon band, warm floor below
    const ry=ny*2*nz - 0, e=Math.max(-1,Math.min(1,-ry*1.8));
    const env = e>0 ? .55+.45*Math.pow(e,.6) : .55-.62*Math.pow(-e,.7)*(1-.5*Math.pow(-e,3));
    const det=(Ys[i]-Yb[i])*2.3;
    let t=.40+.30*Ys[i]+det;
    t=t*(.28+.78*dif)+.30*(env-.45)+1.0*s1+.35*s2;
    t-=Eb[i]*.20;                                                        // the groove itself is a little darker
    t=Math.min(1,Math.max(0,t)); const c=Math.round(t*255)*3;
    const tO=Math.min(1,Math.max(0,.12+1.25*s1+.5*s2+.25*(env-.5))), cO=Math.round(tO*255)*3;
    const wr=ROs[i]*.32, wc=CHs[i]*.42, wo=OXs[i]*.92, wy=Math.max(0,1-wr-wc);
    for(let ch=0;ch<3;ch++){ const v=(ramp[c+ch]*wy+rose[c+ch]*wr+champ[c+ch]*wc)/(wy+wr+wc); d[p+ch]=Math.round(v*(1-wo)+onyx[cO+ch]*wo); } }
  x.putImageData(id,0,0);
  if(keep2x) return cv;
  const out=document.createElement("canvas"); out.width=w; out.height=h; const o=out.getContext("2d"); o.imageSmoothingQuality="high"; o.drawImage(cv,0,0,w,h); return out; };

  const GOLDON=()=>{ try{ return !!(EQ.gold && OWN.has("char:gold")); }catch(e){ return false; } }; window.GOLDON=GOLDON; window.GOLDURL=u=>goldURL(u);   // v1.0.30: the races with others gild single pictures (js/99)
  const calm=()=>document.body.classList.contains("focus")||matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cache={}, wait={}, Q=[]; let qBusy=false; const GOLDV=1, isG=c=>/^(data|blob):/.test(c);
  // v1.0.32: ready-made golden pictures. A pack (img/gold/pack_<figure>_<b busts, k race, r rides>.webp) is simply its pictures one after
  // the other; each says its own length in its first bytes, the names are listed here in the same order.
  const GPK={cat_k:"horse_cat horse_cat_b k_cx3_cheer k_cx3_gather k_cx3_ready k_cx3_sit k_cx3_sprint k_cx3_stand k_cx3_stretch k_cx3_tired k_cx3_trip kart_cat run_cat runk_cat_a runk_cat_b",cat_r:"ride_broom_cat ride_carpet_cat ride_elephant_cat ride_elephant_cat_b ride_hover_cat ride_rocket_cat ride_skate_cat ride_skates_cat ride_snail_cat ride_snail_cat_b ride_turtle_cat ride_turtle_cat_b ride_ufo_cat ride_unicorn_cat ride_unicorn_cat_b",fox_k:"horse_fox horse_fox_b k_fx3_cheer k_fx3_jump k_fx3_ready k_fx3_run1 k_fx3_sit k_fx3_stand k_fx3_tired k_fx3_trip kart_fox run_fox runk_fox_a runk_fox_b",fox_r:"ride_broom_fox ride_carpet_fox ride_elephant_fox ride_elephant_fox_b ride_hover_fox ride_rocket_fox ride_skate_fox ride_skates_fox ride_snail_fox ride_snail_fox_b ride_turtle_fox ride_turtle_fox_b ride_ufo_fox ride_unicorn_fox ride_unicorn_fox_b",frog_k:"horse_frog horse_frog_b k_rx3_cheer k_rx3_leap k_rx3_ready k_rx3_sit k_rx3_sprint k_rx3_stand k_rx3_takeoff k_rx3_tired k_rx3_trip kart_frog run_frog runk_frog_a runk_frog_b",frog_r:"ride_broom_frog ride_carpet_frog ride_elephant_frog ride_elephant_frog_b ride_hover_frog ride_rocket_frog ride_skate_frog ride_skates_frog ride_snail_frog ride_snail_frog_b ride_turtle_frog ride_turtle_frog_b ride_ufo_frog ride_unicorn_frog ride_unicorn_frog_b",hare_k:"horse_hare horse_hare_b k_hx3_cheer k_hx3_ready k_hx3_run1 k_hx3_run2 k_hx3_sit k_hx3_sprint k_hx3_stand k_hx3_tired k_hx3_trip kart_hare run_hare runk_hare_a runk_hare_b",hare_r:"ride_broom_hare ride_carpet_hare ride_elephant_hare ride_elephant_hare_b ride_hover_hare ride_rocket_hare ride_skate_hare ride_skates_hare ride_snail_hare ride_snail_hare_b ride_turtle_hare ride_turtle_hare_b ride_ufo_hare ride_unicorn_hare ride_unicorn_hare_b",panda_k:"horse_panda horse_panda_b k_px3_cheer k_px3_ready k_px3_run1 k_px3_run2 k_px3_sit k_px3_sprint k_px3_stand k_px3_tired k_px3_trip kart_panda run_panda runk_panda_a runk_panda_b",panda_r:"ride_broom_panda ride_carpet_panda ride_elephant_panda ride_elephant_panda_b ride_hover_panda ride_rocket_panda ride_skate_panda ride_skates_panda ride_snail_panda ride_snail_panda_b ride_turtle_panda ride_turtle_panda_b ride_ufo_panda ride_unicorn_panda ride_unicorn_panda_b",penguin_k:"horse_penguin horse_penguin_b k_gx3_cheer k_gx3_hop k_gx3_ready k_gx3_sit k_gx3_slide k_gx3_slip k_gx3_stand k_gx3_tired k_gx3_waddle kart_penguin run_penguin runk_penguin_a runk_penguin_b",penguin_r:"ride_broom_penguin ride_carpet_penguin ride_elephant_penguin ride_elephant_penguin_b ride_hover_penguin ride_rocket_penguin ride_skate_penguin ride_skates_penguin ride_snail_penguin ride_snail_penguin_b ride_turtle_penguin ride_turtle_penguin_b ride_ufo_penguin ride_unicorn_penguin ride_unicorn_penguin_b"}, GAT={}, GPP={}; for(const p in GPK) GPK[p].split(" ").forEach((n,i)=>GAT[n]=[p,i]);
  const gpack=p=>GPP[p]||(GPP[p]=fetch("img/gold/pack_"+p+".webp?v="+GOLDV).then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); }).then(ab=>{ const d=new DataView(ab), o=[]; for(let i=0;i+8<ab.byteLength;){ const z=d.getUint32(i+4,true)+8; o.push(ab.slice(i,i+z)); i+=z; } return o; }).catch(e=>{ delete GPP[p]; throw e; }));
  const gbytes=n=>GAT[n]?gpack(GAT[n][0]).then(o=>{ if(!o[GAT[n][1]]) throw 0; return o[GAT[n][1]]; }):Promise.reject(0);
  const gq=(fn,hi)=>{ if(hi) Q.unshift(fn); else Q.push(fn); if(!qBusy){ qBusy=true; setTimeout(run,0); } }; function run(){ const f=Q.shift(); if(!f){ qBusy=false; return; } try{ f(); }catch(e){} setTimeout(run,24); }
  function goldURL(u,hi){ if(cache[u]) return Promise.resolve(cache[u]); if(wait[u]) return wait[u];
    // working one out on the device is only the way back when a picture is missing
    return wait[u]=gbytes(u.replace(/^.*img\//,"").replace(/\.\w+(\?.*)?$/,"")).then(b=>new Promise((res,rej)=>{ const g=URL.createObjectURL(new Blob([b],{type:"image/webp"})), t=new Image(); t.onload=()=>{ cache[u]=g; res(g); }; t.onerror=rej; t.src=g; })).catch(()=>goldMake(u,hi)); }
  function goldMake(u,hi){ return new Promise(res=>{ const im=new Image(); im.onload=()=>gq(()=>{ try{ cache[u]=GOLDIFY(im,true).toDataURL("image/png"); res(cache[u]); }catch(e){ res(null); } },hi); im.onerror=()=>res(null); im.src=u; }); }
  // a soft light sweep over a gold picture inside an SVG (masked by the picture itself)
  let mk=0;
  function sweep(el,url){ if(document.body.classList.contains("racing")||(window.GFX&&GFX.level)) return; try{ const svg=el.ownerSVGElement; if(!svg || el.nextElementSibling&&el.nextElementSibling.classList&&el.nextElementSibling.classList.contains("gsw")) return;
      const NS="http://www.w3.org/2000/svg", id="gm"+(++mk), x=+el.getAttribute("x"), y=+el.getAttribute("y"), w=+el.getAttribute("width"), h=+el.getAttribute("height");
      const g=document.createElementNS(NS,"g"); g.setAttribute("class","gsw"); g.setAttribute("pointer-events","none");
      g.innerHTML=`<mask id="${id}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}"><image href="${url}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/></mask><g mask="url(#${id})"><rect class="gsr" x="${x-w*.55}" y="${y-h*.1}" width="${w*.55}" height="${h*1.2}" fill="url(#gsheen)"/></g>`;
      el.after(g); }catch(e){} }
  const ORIG=el=>{ const c=el.getAttribute(el.tagName.toLowerCase()==="image"?"href":"src")||""; return c&&!isG(c) ? c : (el.getAttribute("data-osrc")||c); };   // v0.10.7: a plain picture set later by the game wins over an old data-osrc
  function doImg(el){ if(el.hasAttribute("data-fr")){ if(el.hasAttribute("data-au")) return; el.setAttribute("data-au","1"); FRONT.fill(el,true).then(u=>{ if(u&&el.isConnected) sweep(el,u); }); return; }   // the drawn figures: js/25b puts them together in gold
    const attr=el.tagName.toLowerCase()==="image"?"href":"src"; const o=ORIG(el); if(!o || isG(o)) return;
    el.setAttribute("data-osrc",o); goldURL(o,!!el.closest("#goldcel")).then(u=>{ if(!u || el.getAttribute("data-osrc")!==o) return; if(!(GOLDON()||el.closest(".goldpv")||el.getAttribute("data-gold")==="2")) return; el.setAttribute(attr,u); if(attr==="href") sweep(el,u); }); }
  function restore(el){ if(el.hasAttribute("data-au")){ el.removeAttribute("data-au"); FRONT.plain(el); const n=el.nextElementSibling; if(n&&n.classList&&n.classList.contains("gsw")) n.remove(); return; }
    const o=el.getAttribute("data-osrc"); if(!o) return; const attr=el.tagName.toLowerCase()==="image"?"href":"src"; el.setAttribute(attr,o); el.removeAttribute("data-osrc"); const n=el.nextElementSibling; if(n&&n.classList&&n.classList.contains("gsw")) n.remove(); }
  const ME=()=>{ try{ return me; }catch(e){ return "fox"; } };
  // character carousel: every figure you own has a gold layer that fades in while it stands in the middle,
  // so the gold follows the spotlight smoothly when you swipe from one character to the next
  function carGold(on){ document.querySelectorAll(".ppc-i").forEach(it=>{
      if(!on || it.classList.contains("lock")){ it.classList.remove("gcar"); it.querySelectorAll(".gcopy,.ghalo,.gvs").forEach(e=>e.remove()); return; }
      if(it.classList.contains("gcar")) return; const base=it.querySelector("image.nc"); if(!base) return; it.classList.add("gcar");
      const h=document.createElement("i"); h.className="ghalo"; h.setAttribute("aria-hidden","true"); it.prepend(h);
      FRONT.picture(base,true).then(v=>{ if(!v || !base.isConnected || it.querySelector(".gcopy")) return; const c=base.cloneNode(); c.removeAttribute("data-gold"); c.removeAttribute("data-fr"); c.setAttribute("class",base.getAttribute("class")+" gcopy");
        [["href",v.url],["x",v.x],["y",v.y],["width",v.w],["height",v.h]].forEach(([n,w])=>c.setAttribute(n,w)); base.after(c); vshine(c,v.url); }); }); }
  // the upward shine and the sparkle at the highest point of the figure
  function vshine(img,u){ try{ const NS="http://www.w3.org/2000/svg", id="gvm"+(++mk);
      const x=+img.getAttribute("x")||0, y=+img.getAttribute("y")||0, w=+img.getAttribute("width"), h=+img.getAttribute("height");
      const g=document.createElementNS(NS,"g"); g.setAttribute("class","gvs"); g.setAttribute("pointer-events","none");
      g.innerHTML=`<mask id="${id}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}"><image href="${u}" x="${x}" y="${y}" width="${w}" height="${h}"/></mask><g mask="url(#${id})"><rect class="gvr" x="${x}" y="${y+h}" width="${w}" height="${h*.45}" fill="url(#gsheenv)"/></g><g class="gvsp"></g>`;
      img.after(g);
      const im=new Image(); im.onload=()=>{ try{ const cw=48, ch=Math.max(8,Math.round(48*im.naturalHeight/im.naturalWidth)), cv=document.createElement("canvas"); cv.width=cw; cv.height=ch;
          const cx=cv.getContext("2d"); cx.drawImage(im,0,0,cw,ch); const dd=cx.getImageData(0,0,cw,ch).data; let py=-1, sx=0, n=0;
          for(let yy=0;yy<ch && py<0;yy++){ let xx=0; while(xx<cw && dd[(yy*cw+xx)*4+3]<=140) xx++; while(xx<cw && dd[(yy*cw+xx)*4+3]>140){ sx+=xx; n++; xx++; } if(n) py=yy; }   // first tip from the left (an ear tip, not the gap between two ears)
          if(py<0) return; const sc=Math.min(w/im.naturalWidth,h/im.naturalHeight), ox=x+(w-im.naturalWidth*sc)/2, oy=y+(h-im.naturalHeight*sc)/2;
          const X=ox+(sx/n+.5)/cw*im.naturalWidth*sc, Y=oy+(py+.5)/ch*im.naturalHeight*sc+h*.07, r=w*.11;
          g.querySelector(".gvsp").innerHTML=`<g transform="translate(${X.toFixed(2)} ${Y.toFixed(2)})"><path class="gvst" d="M0 ${-r}C${r*.12} ${-r*.3} ${r*.3} ${-r*.12} ${r} 0C${r*.3} ${r*.12} ${r*.12} ${r*.3} 0 ${r}C${-r*.12} ${r*.3} ${-r*.3} ${r*.12} ${-r} 0C${-r*.3} ${-r*.12} ${-r*.12} ${-r*.3} 0 ${-r}Z"/></g>`; }catch(e){} };
      im.src=u; }catch(e){} }
  function scan(){ try{
    document.querySelectorAll('svg.goldpv image.nc,image[data-gold="2"]').forEach(doImg);   // data-gold=2: another player's golden look (podium)
    if(GOLDON()){
      document.querySelectorAll('image[data-gold="1"]').forEach(el=>{ if(!el.closest(".ppc-i")) doImg(el); });
      carGold(true);
    } else carGold(false); if(!GOLDON()) document.querySelectorAll("[data-osrc],[data-au]").forEach(el=>{ if(!el.closest(".goldpv") && el.getAttribute("data-gold")!=="2") restore(el); });
  }catch(e){} }
  let qd=0; const later=()=>{ if(qd) return; qd=requestAnimationFrame(()=>{ qd=0; scan(); }); };
  if(window.MutationObserver) new MutationObserver(ms=>{ const pic=n=>n.nodeType===1&&(n.matches("img,image")||!!n.querySelector("img,image")); if(ms.some(m=>m.type!=="childList"||[...m.addedNodes].some(pic))) later(); }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src","href","data-gold"]});   // v1.0.32: dust and effects without a picture no longer start a search of the whole page
  // shared sheen gradient
  const gdefs=document.createElementNS("http://www.w3.org/2000/svg","svg"); gdefs.setAttribute("width","0"); gdefs.setAttribute("height","0"); gdefs.setAttribute("aria-hidden","true"); gdefs.style.position="absolute"; document.body.appendChild(gdefs); gdefs.innerHTML=('<defs>'+'<linearGradient id="gsheen" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff8dc" stop-opacity=".0"/><stop offset=".55" stop-color="#fffbe9" stop-opacity=".85"/><stop offset=".65" stop-color="#fff8dc" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="gsheenv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fffbe9" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+'</defs>');
  window.GBYTES=gbytes;   // v1.0.33: the race painter (js/36) takes its golden poses from the same packs
  // ----- one gold "tick" instead of several timers: runs on game events, plus a slow safety check every 2 s -----
  let hadGold=(()=>{ try{ return OWN.has("char:gold"); }catch(e){ return false; } })();
  function goldTick(){ try{
    const fx=GOLDON() && !calm(); if(document.body.classList.contains("goldfx")!==fx) document.body.classList.toggle("goldfx",fx);
    if(fx){
      [document.getElementById("trk"), document.querySelector("#card .ask")].forEach((el,k)=>{ if(el && !el.querySelector(":scope>.gspk")){ const d=document.createElement("div"); d.className="gspk"+(k?" b":""); d.setAttribute("aria-hidden","true"); el.appendChild(d); } });
      const ask=document.querySelector("#card .ask"); if(ask && !ask.querySelector(":scope>.gaura")){ const g=document.createElement("div"); g.className="gaura"; g.setAttribute("aria-hidden","true"); ask.prepend(g); }
      fxLoops(); }
    const has=OWN.has("char:gold"); if(has && !hadGold){ cel.querySelector(".gcfig").innerHTML='<svg viewBox="22 -16 66 72" class="goldpv">'+bustSVG(me)+'</svg>'; cel.hidden=false; } hadGold=has;
  }catch(e){} }
  window.goldTick=goldTick;
  // sparkles that follow the runner and golden dust behind it: these frame loops only run during a race with the golden look
  let fxOn=false, lastDust=0, lastSp=0;
  function fxLoops(){ if(fxOn) return; fxOn=true; requestAnimationFrame(frame); }
  function frame(ts){ try{
      const B=document.body.classList; if(!B.contains("goldfx") || !B.contains("racing")){ fxOn=false; return; }
      const t=document.getElementById("trk"), r=document.getElementById("runner"); if(!t||!r||t.classList.contains("hidden")){ requestAnimationFrame(frame); return; }
      const cb=window.CAMBOX&&CAMBOX(); if(ts-lastSp<60){ requestAnimationFrame(frame); return; } lastSp=ts;   // v1.0.33: 15 times a second is enough for sparkles
      const a=cb?{left:0,top:0,width:1}:t.getBoundingClientRect(), b=cb?cb.b[0]:r.getBoundingClientRect(), z=cb?1:t.offsetWidth?a.width/t.offsetWidth:1;
      if(a.width && b){
        const g=t.querySelector(":scope>.gspk"); if(g){ g.style.inset="auto"; g.style.left=((b.left-a.left)/z+b.width/z*.14).toFixed(0)+"px"; g.style.top=((b.top-a.top)/z+b.height/z*.16).toFixed(0)+"px"; g.style.width=(b.width/z*.78)+"px"; g.style.height=(b.height/z*.62)+"px"; }
        if(ts-lastDust>=(window.GFX&&GFX.level?1e9:260) && t.querySelectorAll(".gdust").length<=12){ lastDust=ts;
          const d=document.createElement("i"); d.className="gdust"; d.setAttribute("aria-hidden","true");
          d.style.left=((b.left-a.left)/z+b.width/z*(.18+Math.random()*.2))+"px"; d.style.top=((b.top-a.top)/z+b.height/z*(.35+Math.random()*.4))+"px";
          d.style.setProperty("--s",(.6+Math.random()*.8).toFixed(2)); d.style.setProperty("--dy",(Math.random()*24-12).toFixed(0)+"px");
          t.appendChild(d); setTimeout(()=>d.remove(),1000); } }
    }catch(e){} requestAnimationFrame(frame); }
  // the big moment: unlocking the golden look
  const cel=document.createElement("div"); cel.id="goldcel"; cel.hidden=true; cel.setAttribute("role","dialog"); cel.setAttribute("aria-modal","true"); cel.setAttribute("aria-label","Golden look unlocked");
  cel.innerHTML='<div class="gcrays" aria-hidden="true"></div><div class="gcbox"><div class="gcfig"></div><b class="gct">Golden look unlocked!</b><p class="gcs">Only the best racers shine like this.</p><button type="button" class="primary gcok">Put it on</button></div>';
  document.body.appendChild(cel);
  cel.querySelector(".gcok").onclick=()=>{ cel.hidden=true; try{ if(!EQ.gold){ EQ.gold=true; saveShop(); applyChar(); } renderShop(); }catch(e){} };
  // when to tick: shop changes, character changes, screen changes, calm mode switch – and every 2 s as a safety net
  [["saveShop"],["applyChar"],["show"]].forEach(([n])=>{ const f0=window[n]; if(typeof f0!=="function") return; const w=function(){ const r=f0.apply(this,arguments); setTimeout(goldTick,0); return r; }; window[n]=w; });
  try{ new MutationObserver(()=>setTimeout(goldTick,0)).observe(document.body,{attributes:true,attributeFilter:["class"]}); }catch(e){}
  setInterval(goldTick,2000); setTimeout(goldTick,300);
  scan();
}catch(e){ console.log("v04 gold",e); } })();

/* ==== js/80-focus-keyboard.js ==== */
// ===== v0.4 part 4: Focus mode – fewer distractions for the pupils (e.g. during test phases) =====
(function(){ try{
  const FOC=()=>document.body.classList.contains("focus");
  // 1) one calm, friendly pose next to the questions (no flipping, no changing faces)
  const bp0=buddyPose; buddyPose=function(p,flip){ if(FOC()){ const b=document.getElementById("buddy"); if(b){ b.classList.remove("flip"); b.dataset.p="stand"; } return; } return bp0.apply(this,arguments); };
  const bn0=buddyNext; buddyNext=function(){ if(FOC()) return buddyPose("stand"); return bn0.apply(this,arguments); };
  // 2) rewards are collected and shown together on the result screen (no pop-ups during or after the race)
  let REW=[];
  const clean=t=>String(t).replace(/🪙/g," coins").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,"").replace(/\s+/g," ").trim();
  function rewBox(){ const end=document.getElementById("end"); if(!end) return; let bx=document.getElementById("focrew");
    if(!REW.length){ if(bx) bx.remove(); return; }
    if(!bx){ bx=document.createElement("div"); bx.id="focrew"; const cg=document.getElementById("coinsgot"); (cg&&cg.parentNode?cg.parentNode:end).insertBefore(bx, cg?cg.nextSibling:null); }
    bx.innerHTML='<b>Also new for you</b><ul></ul>'; const ul=bx.querySelector("ul"); [...new Set(REW)].forEach(t=>{ const li=document.createElement("li"); li.textContent=t; ul.appendChild(li); }); }
  const inRace=()=>{ const p=document.getElementById("play"), e=document.getElementById("end"); return (p&&!p.classList.contains("hidden"))||(e&&!e.classList.contains("hidden")); };
  const t0=toast; toast=function(t){ if(FOC() && inRace()){ if(/lead|in a row/i.test(t)) return;   // no race excitement messages
    const c=clean(t); if(c) REW.push(c); rewBox(); return; } return t0.apply(this,arguments); };
  const mp0=medalPop; medalPop=function(){ if(FOC()) return; return mp0.apply(this,arguments); };   // the result screen shows the medal anyway
  const gp0=giftPop; giftPop=function(){ if(FOC()) return; return gp0.apply(this,arguments); };       // the daily bonus is listed under the coins
  const st0=start; start=function(){ REW=[]; const b=document.getElementById("focrew"); if(b) b.remove(); return st0.apply(this,arguments); };
  // 3) settings text
  
}catch(e){ console.log("v04 calm",e); } })();
// ===== on-screen keyboard: keep the answer field visible (the race strip gets lower only as much as needed) =====
(function(){ try{
  const vh=()=>Math.min(window.innerHeight, window.visualViewport?visualViewport.height:1e9);
  let full=0, busy=false, focusT=0, tapT=-1e9;
  // iPhone/iPad open the keyboard only when the field is tapped; Android also opens it when the game puts the cursor into the field
  const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  document.addEventListener("pointerdown",e=>{ if(e.target && e.target.closest && e.target.closest("#ans input")) tapT=performance.now(); },true);
  function fitKb(){ if(busy || (window.VK&&VK.on)) return; busy=true; requestAnimationFrame(()=>{ busy=false; try{
      const trk=document.getElementById("trk"), inp=document.querySelector("#ans input"), B=document.body.classList;
      const typing=inp && document.activeElement===inp && B.contains("racing");
      if(!full || vh()>full) full=vh();
      const shrunk=typing && vh() < full*.82;        // the keyboard takes away at least a fifth of the screen
      // some apps (e.g. an app showing the game in a frame) lay the keyboard over the page without telling it:
      // then assume the keyboard covers about half of a phone screen and about 40 % of a tablet screen
      const est=typing && !shrunk && typeof COARSE!=="undefined" && COARSE && performance.now()-focusT>450 && (!IOS || tapT>=focusT-50);
      const kbUp=shrunk||est, avail=shrunk?vh():Math.round(window.innerHeight*(window.innerHeight>=1000?.58:.5));
      if(!trk) return;
      if(!kbUp){ if(trk.style.getPropertyValue("--tkh")){ trk.style.removeProperty("--tkh"); } B.remove("kbtight"); return; }
      if(window.scrollY) window.scrollTo(0,0);
      trk.style.removeProperty("--tkh"); B.remove("kbtight");
      const normal=trk.offsetHeight, t0=trk.getBoundingClientRect().top, need=inp.getBoundingClientRect().bottom+10-t0-normal;   // everything below the strip
      let h=Math.floor(avail-t0-need);
      if(h<64){ B.add("kbtight"); const need2=inp.getBoundingClientRect().bottom+10-t0-normal; h=Math.floor(avail-t0-need2); }
      h=Math.max(56,Math.min(normal,h));
      if(h<normal) trk.style.setProperty("--tkh",h+"px");
    }catch(e){} }); }
  window.addEventListener("resize",fitKb);
  if(window.visualViewport){ visualViewport.addEventListener("resize",fitKb); visualViewport.addEventListener("scroll",fitKb); }
  document.addEventListener("focusin",e=>{ if(e.target && e.target.closest && e.target.closest("#ans")) focusT=performance.now(); setTimeout(fitKb,60); setTimeout(fitKb,520); });
  document.addEventListener("pointerup",e=>{ if(e.target && e.target.closest && e.target.closest("#ans input")) setTimeout(fitKb,520); },true); document.addEventListener("focusout",()=>setTimeout(fitKb,60));
}catch(e){ console.log("v04 kbfit",e); } })();

/* ==== js/85-transitions.js ==== */
// ===== Transitions and tap animations (v0.6, reworked in v0.9) =====
// Screens: the new sheet slides in (from the right when you go deeper, from the left when you go back) and its
// parts follow one after another. It never starts invisible, so the paper does not flash empty.
// Taps: buttons and cards squash on touch and spring back; a newly chosen card gets its tape and marker stuck on.
// Only transform/opacity are animated (individual properties scale/translate/rotate, so existing transforms stay).
// Styles: css/45-transitions.css
(function(){ try{
  const DEPTH={pick:0,start:1,tset:1,shop:1,test:2,play:2,end:3}, STAGGER={pick:1,start:1,tset:1,shop:1,test:1,end:1};
  const reflow=el=>void el.offsetWidth;
  const replay=(el,cls,ms)=>{ if(!el) return; el.classList.remove(cls); reflow(el); el.classList.add(cls);
    clearTimeout(el["_t_"+cls]); el["_t_"+cls]=setTimeout(()=>el.classList.remove(cls),ms||700); };
  const shown=el=>el && el.offsetParent!==null;
  const visible=()=>[...document.querySelectorAll("main > section, body > section")].find(s=>!s.classList.contains("hidden"));
  const stagger=(els)=>{ els.filter(shown).slice(0,8).forEach((k,i)=>k.style.setProperty("--ti",i)); };
  let cur=(visible()||{}).id;
  const show0=show; show=function(id){
    const before=cur, r=show0.apply(this,arguments), sec=document.getElementById(id);
    if(sec && id!==before && before && !window.VTON){ const back=(DEPTH[id]??1)<(DEPTH[before]??1);
      if(STAGGER[id]) stagger([...sec.children]);
      sec.classList.toggle("tr-kids",!!STAGGER[id]);
      sec.classList.remove("tr-f","tr-b"); reflow(sec); sec.classList.add(back?"tr-b":"tr-f");
      clearTimeout(sec._trT); sec._trT=setTimeout(()=>sec.classList.remove("tr-f","tr-b","tr-kids"),950); }
    if(id==="shop" && before!=="shop"){ shopOpened=true; try{ renderShop(); }catch(e){} }
    cur=id; return r; };
  // practice type / race type changed: the Play button flips over, or the menu below the title builds up again
  const refresh=()=>{ const sec=visible(); if(!sec) return;
    if(sec.id==="pick") replay(document.getElementById("contbtn"),"tr-flip",700);
    else { const kids=[...sec.children].slice(1); stagger(kids); kids.forEach(el=>replay(el,"tr-swap",900)); } };
  ["applyTopic","applyTheme"].forEach(n=>{ const f0=window[n]; if(typeof f0!=="function") return;
    window[n]=function(){ const r=f0.apply(this,arguments); if(document.readyState==="complete") refresh(); return r; }; });
  // shop: the items pop in as a wave when a tab opens
  // (only when the shop opens or the tab changes – not after every purchase)
  let lastTab=null, shopOpened=false;
  if(typeof renderShop==="function"){ const rs=renderShop; renderShop=function(){ const r=rs.apply(this,arguments);
    try{ const g=document.getElementById("shopgrid"), tab=typeof shopTab!=="undefined"?shopTab:"";
      if(g && (shopOpened || tab!==lastTab)){ stagger([...g.children]); replay(g,"tr-wave",1100); } lastTab=tab; shopOpened=false; }catch(e){} return r; }; }
  // touch: press down, spring back, and a newly chosen card gets its tape stuck on
  const TAP='button, [role="radio"], [role="switch"], .pickc, .sitem, .ppc-i';
  const ok=el=>el && !el.disabled && !el.closest("#play, input, textarea, .rc");   // the race strip moves itself   // the race keeps its own answer feedback
  // the press shows at once on touch (like native apps); moving the finger more than 8 px (scrolling) lets it go again (v0.10.23)
  let pressed=null, pX=0, pY=0;
  const up=()=>{ if(pressed){ pressed.classList.remove("tr-press"); pressed=null; } };
  document.addEventListener("pointerdown",e=>{ const b=e.target.closest&&e.target.closest(TAP); if(!ok(b)) return; up(); pX=e.clientX; pY=e.clientY;
    pressed=b; b.classList.add("tr-press"); },true);
  document.addEventListener("pointermove",e=>{ if(Math.abs(e.clientX-pX)+Math.abs(e.clientY-pY)>8) up(); },{capture:true,passive:true});
  ["pointerup","pointercancel","pointerleave","scroll"].forEach(t=>document.addEventListener(t,up,{capture:true,passive:true}));
  document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest(TAP); if(!ok(b)) return;
    replay(b,"tr-tap",520);
    setTimeout(()=>{ if(b.matches('[aria-checked="true"],[aria-pressed="true"],.last,.on')) replay(b,"tr-sel",800); },0); },true);
}catch(e){ console.log("v09 transitions",e); } })();

/* ==== js/86-recent-words.js ==== */
// ===== Words answered correctly in the previous race come up less often in the next one (v0.7) =====
// The race picks words with wpick() (21-game-core.js): a weighted draw by card box. Here every word that was
// answered right in the last race gets only 15 % of its usual weight. Wrong words keep their full weight.
// Stored locally: vs6_recent = keys of the words answered right in the race that is running / ran last.
(function(){ try{
  const RECENT_FACTOR=.15;
  const load=()=>{ try{ return new Set(JSON.parse(store("vs6_recent")||"[]")); }catch(e){ return new Set(); } };
  let prev=load(), now=new Set();
  const racing=()=>{ const p=document.getElementById("play"); return p && !p.classList.contains("hidden"); };
  const st0=start; start=function(){ prev=load(); now=new Set(); try{ store("vs6_recent","[]"); }catch(e){} return st0.apply(this,arguments); };
  const bm0=boxMark; boxMark=function(w,ok){ const r=bm0.apply(this,arguments);
    try{ if(racing()){ const k=bkey(w); if(ok) now.add(k); else now.delete(k); store("vs6_recent",JSON.stringify([...now])); } }catch(e){}
    return r; };
  wpick=function(list,n,keyFn){ const m=boxes();
    return list.map(x=>{ const k=keyFn(x), wt=(BOXW[m[k]||0])*(prev.has(k)?RECENT_FACTOR:1); return {x,r:Math.pow(Math.random(),1/wt)}; })
      .sort((a,b)=>b.r-a.r).slice(0,n).map(o=>o.x); };
}catch(e){ console.log("v07 recent words",e); } })();

/* ==== js/87-horse-race.js ==== */
// ===== v0.8: horse race on the paper track. Every racer rides the same paper horse:
// two pictures per figure (img/horse_<figure>.webp legs stretched, ..._b.webp legs gathered) swap for the gallop.
// The page sets body.th-phorse (instead of the old th-horse) so the paper diorama, the Rive scenery and the
// kart-style HTML pictures are used; a ride from the shop still replaces your horse, as in the kart race. =====
(function(){ try{
  const ids=["runner","o1","o2"];
  function put(){ try{ const R=rivals(), who={runner:me,o1:R[0],o2:R[1]};
      ids.forEach(id=>{ const el=document.getElementById(id); if(!el) return; let w=el.querySelector(".horsewrap");
        if(!w){ w=document.createElement("span"); w.className="horsewrap"; w.innerHTML='<img class="horseimg ha" alt="" decoding="async" loading="lazy"><img class="horseimg hb" alt="" decoding="async" loading="lazy">'; el.appendChild(w); }
        const s="img/horse_"+who[id]; const a=w.querySelector(".ha"), b=w.querySelector(".hb");
        if(a.getAttribute("src")!==s+".webp" && a.getAttribute("data-osrc")!==s+".webp"){ a.removeAttribute("data-osrc"); b.removeAttribute("data-osrc"); a.setAttribute("src",s+".webp"); b.setAttribute("src",s+"_b.webp"); } }); }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); put(); return r; };
  put();
}catch(e){ console.log("v08 horse race",e); } })();

/* ==== js/89-home-v092.js ==== */
// ===== v0.9.2: new home screen
// A) the race type is chosen by swiping the big picture (Running = the title picture, Car race, Horse race)
// B) Continue is a round yellow button on the picture (only when there is a race to continue)
// C) tapping a practice type goes straight to the character and unit menu (arrow badge on the tiles)
// D) no "words learnt" bar on the home screen; no help lines under the levels (pictures come later)
// E) "?" next to the units explains when a word counts as learnt; a fully learnt unit pays a coin bonus
(function(){ try{
  const $=id=>document.getElementById(id), RT=["run","car","horse"], RN={run:"Running",car:"Car race",horse:"Horse race"};
  // ---------- A) race carousel: a strip moved with transform (no native scrolling), endless ----------
  // Slides: [copy of last] run car horse [copy of first]. pos 1..N are the real races; after sliding onto a copy
  // the strip jumps (without animation) to the matching real slide. Arrows, swipe and keys all go through go(±1).
  const fig=document.querySelector("#pick .ttlpic"), img0=fig&&fig.querySelector("img");
  if(fig && img0){
    const N=RT.length, real=p=>((p-1)%N+N)%N;
    const rc=document.createElement("div"); rc.className="rc"; rc.setAttribute("role","radiogroup"); rc.setAttribute("aria-label","Choose your race"); rc.tabIndex=0;
    const strip=document.createElement("div"); strip.className="rc-strip"; rc.appendChild(strip);
    const slide=(t,copy)=>{ const s=document.createElement("div"); s.className="rc-s"; s.dataset.t=t;
      if(copy) s.setAttribute("aria-hidden","true"); else { s.setAttribute("role","radio"); s.setAttribute("aria-label",RN[t]); }
      if(t==="run" && !copy) s.appendChild(img0); else s.innerHTML=`<img src="${t==="run"?img0.getAttribute("src"):"img/card_"+t+".webp"}" alt="" decoding="async" draggable="false">`;
      s.insertAdjacentHTML("beforeend",`<span class="rc-tag">${RN[t]}</span>`); return s; };
    strip.append(slide(RT[N-1],true), ...RT.map(t=>slide(t,false)), slide(RT[0],true));
    fig.appendChild(rc);
    fig.insertAdjacentHTML("beforeend",`<button type="button" class="rc-a rc-l" aria-label="Previous race">‹</button><button type="button" class="rc-a rc-r" aria-label="Next race">›</button><div class="rc-dots" aria-hidden="true">${RT.map(()=>"<i></i>").join("")}</div>`);
    let pos=1, moving=false;
    const paint=(dx,anim)=>{ strip.classList.toggle("anim",!!anim); strip.style.transform=`translate3d(calc(${-pos*100}% + ${dx||0}px),0,0)`; };
    const mark=()=>{ const i=real(pos); rc.querySelectorAll('.rc-s[role="radio"]').forEach((s,k)=>s.setAttribute("aria-checked",String(k===i)));
      fig.querySelectorAll(".rc-dots i").forEach((d,k)=>d.classList.toggle("on",k===i)); };
    const choose=()=>{ const t=RT[real(pos)]; if(t===theme) return; const pc=document.querySelector(`.pickc[data-t="${t}"]`); if(pc) pc.click(); else { theme=t; store("vs6_theme",t); applyTheme(); } };
    // the end of a slide is timed (not transitionend: that never comes in Focus mode, where transitions are off,
    // or when a slide is interrupted). A new tap during a slide finishes the old one at once and starts the next.
    let doneT=0;
    function finish(){ clearTimeout(doneT); if(!moving) return; moving=false;
      if(pos===0||pos===N+1){ pos=pos===0?N:1; paint(0,false); } choose(); }
    function go(d){ finish(); pos=Math.max(0,Math.min(N+1,pos+d)); moving=true; mark(); paint(0,true); doneT=setTimeout(finish,400); }
    const sync=()=>{ if(moving) finish(); pos=Math.max(0,RT.indexOf(theme))+1; paint(0,false); mark(); };
    fig.querySelector(".rc-l").onclick=()=>go(-1);
    fig.querySelector(".rc-r").onclick=()=>go(1);
    rc.addEventListener("keydown",e=>{ if(e.key==="ArrowLeft"||e.key==="ArrowRight"){ e.preventDefault(); go(e.key==="ArrowLeft"?-1:1); } });
    // swipe (finger and mouse): the strip follows the finger; letting go goes one race on, or springs back
    let drag=null;
    rc.addEventListener("pointerdown",e=>{ if(e.button>0) return; if(moving) finish(); drag={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,on:false}; });
    rc.addEventListener("pointermove",e=>{ if(!drag||e.pointerId!==drag.id) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if(!drag.on){ if(Math.abs(dx)<8) return; if(Math.abs(dy)>Math.abs(dx)){ drag=null; return; } drag.on=true; try{ rc.setPointerCapture(e.pointerId); }catch(_){} }
      paint(dx,false); });
    const end=e=>{ if(!drag||(e&&e.pointerId!==drag.id)) return; const d=drag; drag=null; if(!d.on) return;
      const dx=e.clientX-d.x, fast=Math.abs(dx)/(performance.now()-d.t)>.4, far=Math.abs(dx)>rc.clientWidth*.18;
      if(fast||far) go(-Math.sign(dx)); else paint(0,true); };
    rc.addEventListener("pointerup",end); rc.addEventListener("pointercancel",end);
    const at=applyTheme; applyTheme=function(){ const r=at.apply(this,arguments); try{ if(RT[real(pos)]!==theme) sync(); }catch(e){} return r; };
    const sh=show; show=function(id){ const r=sh.apply(this,arguments); if(id==="pick") sync(); return r; };
    sync();
    // the old race cards stay (other parts of the game click them) but are not shown
    document.querySelectorAll("#pick .picks.race-only, #pick .pickh.race-only").forEach(e=>e.classList.add("rc-old"));
  }
  // ---------- B) round yellow Continue button on the picture ----------
  const cb=$("contbtn"), hq=cb&&cb.closest(".homequick");
  if(fig && hq){ const wrap=document.createElement("div"); wrap.className="rcwrap"; fig.before(wrap); wrap.append(fig,hq); wrap.insertAdjacentHTML("afterbegin",`<span class="rc-title" aria-hidden="true">Choose your race</span>`); }
  const TOPN={vocab:"Vocabulary",verbs:"Irregular verbs",listen:"Listen & spell",test:"Vocab test"};
  const lastRace=()=>{ try{ const o=JSON.parse(store("vs6_last")||"null"); return o && TOPN[o.p] && RN[o.t] && o.pg>=201 && o.pg<=231 ? o : null; }catch(e){ return null; } };
  const cp=cb&&cb.querySelector(".cplay"); if(cp) cp.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.3 0-1.7L9.6 4.3C8.9 3.9 8 4.4 8 5.2z" fill="currentColor"/></svg>';
  window.renderHomeQuick=function(){ try{ const o=lastRace(); if(!cb) return; cb.hidden=!o; const b=cb.querySelector("b"); if(b) b.textContent="Continue";
      cb.dataset.mode="cont"; if(o){ const L2=LV[o.l]||LV.easy; cb.setAttribute("aria-label",`Continue: ${TOPN[o.p]}, up to page ${o.pg}, ${RN[o.t]}, ${L2.name}`); }
      const ml=document.querySelector("#pick .menulink"); if(ml) ml.hidden=true; }catch(e){} };
  renderHomeQuick();
  // ---------- C) a practice type goes straight to the menu ----------
  const tops=$("topics");
  if(tops){ tops.classList.add("tgo-on","tact");
    tops.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("button[data-p]"); if(!b||!e.isTrusted) return;
      setTimeout(()=>{ window.flow(()=>show(topic==="test"?"tset":"start")); },0); }); }
  // ---------- E) when is a word learnt? + unit bonus ----------
  const UNIT_BONUS=1000;
  const dlg=document.createElement("div"); dlg.className="v3dlg learntinfo"; dlg.hidden=true;
  dlg.innerHTML=`<div class="card"><h3>When is a word learnt?</h3>
    <p>A word is <b>learnt</b> when you get it right <b>2 times in a row</b>.</p>
    <p>At least <b>one</b> of the two answers must be <b>typed</b> – tapping an answer is not enough. You type words in races, in Listen &amp; spell and in the vocab test.</p>
    <p>A mistake starts the word again.</p>
    <p>The line under each unit shows how many of its words you have learnt.</p>
    <p class="ubonus"><img src="img/ic_coin.webp" alt="" class="ei"> <b>Unit bonus:</b> learn all the words of a unit and get <b>${UNIT_BONUS.toLocaleString("en")} coins</b>!</p>
    <button type="button" class="primary">OK</button></div>`;
  document.body.appendChild(dlg);
  dlg.querySelector(".primary").onclick=()=>{ dlg.hidden=true; }; dlg.onclick=e=>{ if(e.target===dlg) dlg.hidden=true; };
  const urow=document.querySelector("#start .unitrow");
  if(urow && !urow.querySelector(".uhelp")){ const q=document.createElement("button"); q.type="button"; q.className="uhelp"; q.textContent="?"; q.setAttribute("aria-label","When is a word learnt?");
    q.onclick=()=>{ dlg.hidden=false; dlg.querySelector(".primary").focus(); }; urow.appendChild(q); }
  const done=()=>{ try{ return JSON.parse(store("vs6_unitbonus")||"{}")||{}; }catch(e){ return {}; } };
  function unitPop(u){ try{ if(document.body.classList.contains("focus")){ toast(`Unit ${u} learnt! +${UNIT_BONUS.toLocaleString("en")} coins`); return; }
      const el=$("giftpop"); if(!el) return; let coins=""; for(let k=0;k<9;k++) coins+=`<i class="gc" style="--a:${-80+k*20}deg;--d:${k*.04}s"><img class="ei" src="img/ic_coin.webp" alt=""></i>`;
      el.innerHTML=`<div class="gbox"><div class="gwrap">${coins}<img class="ubimg" src="img/ic_m5.webp" alt=""></div><b>Unit ${u} learnt!</b><span>All ${UNITS[u]?`words of “${UNITS[u]}”`:"words"} · +${UNIT_BONUS.toLocaleString("en")} coins</span></div>`;
      el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); try{ sfx.medal(); }catch(e){}
      setTimeout(()=>el.classList.remove("on"),4200); el.onclick=()=>el.classList.remove("on"); }catch(e){} }
  function checkUnits(delay){ try{ const D=done(); let got=0;
      Object.keys(UNITS).forEach(u=>{ if(D[u]) return; const ws=WORDS.filter(w=>w.b===+u); if(ws.length && learnt(ws)===ws.length){ D[u]=1; got=+u; addCoins(UNIT_BONUS); } });
      if(got){ store("vs6_unitbonus",JSON.stringify(D)); setTimeout(()=>unitPop(got),delay||0); } }catch(e){} }
  const sh2=show; show=function(id){ const r=sh2.apply(this,arguments); if(id==="end") checkUnits(1800); return r; };
  if(typeof handIn==="function"){ const hi=handIn; handIn=function(){ const r=hi.apply(this,arguments); checkUnits(1200); return r; }; }
  window.checkUnits=checkUnits;
}catch(e){ console.log("v0.9.2 home",e); } })();

/* ==== js/90-unit-runner.js ==== */
// ===== v0.9.2: the character menu shows your racer as it will look in the race (with the ride, if one is on),
// running on top of the chosen unit button. It hops when you choose another unit, race type or ride. =====
(function(){ try{
  const row=document.querySelector("#start .unitrow"); if(!row) return;
  const box=document.createElement("span"); box.className="urun"; box.setAttribute("aria-hidden","true");
  const wear=()=>["neck","hat","face"].map(sl=>EQ[sl]).filter(k=>k&&OWN.has("hat:"+k)).concat(window.GOLDON&&GOLDON()?["gold"]:[]);
  const kind=()=>rideOn()?((window.ANIRIDES||{})[EQ.ride]?"ani-"+EQ.ride:"ride"):theme==="horse"?"horse":theme==="car"?"car":"run";
  let lastBtn=null, shownK="";
  const hop=()=>{ box.classList.remove("hop"); void box.offsetWidth; box.classList.add("hop"); };
  function place(){ try{
      const btn=row.querySelector('button[aria-pressed="true"]:not(.uhelp)');
      if(!btn){ box.remove(); box.nfid=""; lastBtn=null; row.classList.remove("urow-run"); return; }
      row.classList.add("urow-run");
      const k=kind(), seen=!!btn.offsetParent;                       // a jump when it moves to another unit, or shows up with a new race type or ride
      if(btn!==lastBtn || (seen && shownK && shownK!==k)){ btn.appendChild(box); if(lastBtn) hop(); lastBtn=btn; }
      box.dataset.k=k; if(seen) shownK=k;
      { const r=rideOn()?EQ.ride:theme==="car"?"kart":theme==="horse"?"horse":"run", w=wear(), id=r+me+w; if(seen && box.nfid!==id && NEWFOX.BOX[r]){ box.nfid=id; box.querySelectorAll(".nfc").forEach(e=>{ e.remove(); NEWFOX.drop(e); }); const f=()=>document.body.classList.contains("focus")?0:1; box.nfc=NEWFOX.canvas(r,me,w,f); box.append(box.nfc); } }   // v1.0.39: runs or rides for real, in its outfit
    }catch(e){} }
  new MutationObserver(place).observe(row,{subtree:true,attributes:true,attributeFilter:["aria-pressed"]});
  ["applyChar","applyTheme"].forEach(n=>{ const f=window[n]; if(typeof f!=="function") return; window[n]=function(){ const r=f.apply(this,arguments); place(); return r; }; });
  if(typeof saveShop==="function"){ const s0=saveShop; saveShop=function(){ const r=s0.apply(this,arguments); place(); return r; }; }
  const sh=show; show=function(id){ const r=sh.apply(this,arguments); if(id==="start") place(); return r; };
  box.addEventListener("animationend",e=>{ if(e.animationName==="urhop") box.classList.remove("hop"); });
  place();
}catch(e){ console.log("v0.9.2 unit runner",e); } })();

/* ==== js/91-header-v092.js ==== */
// ===== v0.9.2: the same top-right corner everywhere: coins with a clear "Shop" label, then the settings gear.
// No Continue button any more (the practice tiles lead to the menu). =====
(function(){ try{
  const gear0=document.getElementById("gearbtn");
  // settings gear in the menu and in the shop (the race and the running test keep their own bars)
  [["#start .setbar","snd1"],["#tset .setbar",null],["#shop .setbar",null]].forEach(([sel,old])=>{ const bar=document.querySelector(sel); if(!bar||!gear0||bar.querySelector(".gearbtn")) return;
    const g=gear0.cloneNode(true); g.removeAttribute("id"); g.onclick=()=>gear0.click(); bar.appendChild(g);
    if(old){ const o=document.getElementById(old); if(o) o.classList.add("hdr-off"); } });
  // coin pills: coins | bag "Shop"
  document.querySelectorAll(".coinpill").forEach(p=>{ if(p.querySelector(".shoplab")) return;
    p.insertAdjacentHTML("beforeend",'<span class="shoplab"><img src="img/ic_shop.webp" alt="">Shop</span>'); p.setAttribute("aria-label","Coins – open the shop"); });
  // Continue is gone
  const cb=document.getElementById("contbtn"), hq=cb&&cb.closest(".homequick"); if(hq) hq.remove();
  window.renderHomeQuick=function(){};
}catch(e){ console.log("v0.9.2 header",e); } })();
// ===== v0.9.2: small pictures on the level buttons (img/lv_easy|normal|hard.webp); a missing picture is simply left out =====
(function(){ try{
  const K=["easy","normal","hard"];
  document.querySelectorAll("#levels button").forEach((b,k)=>{ if(!K[k]||b.querySelector(".lvimg")) return;
    const im=document.createElement("img"); im.className="lvimg"; im.alt=""; im.decoding="async"; im.onerror=()=>im.remove(); im.src="img/lv_"+K[k]+".webp"; b.prepend(im); });
}catch(e){ console.log("v0.9.2 level pics",e); } })();

/* ==== js/92-home-popups.js ==== */
// ===== v0.9.2: the four home tiles (My words, daily bonus, quests, save code) open pop-ups of the same kind.
// One helper builds every pop-up: a paper card with a title row (icon, title, ✕) and a body.
// The existing panels (#daybox, #questbox, .savebox) are moved into their pop-ups; their own headings are hidden. =====
(function(){ try{
  function popup(id,icon,title){ const o=document.createElement("div"); o.className="hpop"; o.id=id; o.hidden=true;
    o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label",title);
    o.innerHTML=`<div class="hpbox"><div class="hphead"><img src="img/${icon}.webp" alt=""><b>${title}</b><button type="button" class="hpx" aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg></button></div><div class="hpbody"></div></div>`;
    const close=()=>{ o.hidden=true; try{ window.V4MWUPD&&V4MWUPD(); }catch(e){} };
    o.querySelector(".hpx").onclick=close; o.addEventListener("click",e=>{ if(e.target===o) close(); });
    document.body.appendChild(o); return o; }
  window.makePopup=popup;   // also used by other parts (vocab test help)
  const P={ day:[document.getElementById("daybox"),"ic_gift","Daily bonus"],
            quest:[document.getElementById("questbox"),"ic_map","This week’s quests"],
            save:[document.querySelector(".savebox"),"ic_key","Save code"] };
  const strip=document.querySelector(".hstrip");
  Object.entries(P).forEach(([k,[panel,icon,title]])=>{ if(!panel) return;
    const o=popup("hp-"+k,icon,title); panel.classList.add("inpop"); panel.querySelectorAll("details").forEach(d=>d.open=true);
    o.querySelector(".hpbody").appendChild(panel);
    const btn=strip&&strip.querySelector(`[data-p="${k}"]`);
    if(btn){ btn.onclick=()=>{ if(k==="quest"){ try{ renderQuests(); }catch(e){} } if(k==="day"){ try{ renderDays(); }catch(e){} } o.hidden=false; o.querySelector(".hpx").focus(); }; btn.removeAttribute("aria-expanded"); } });
  const hp=document.querySelector(".hpanels"); if(hp) hp.remove();
  // the save-code buttons open their own dialog: close this pop-up first so it does not cover it
  ["saveshow","saveload"].forEach(id=>{ const b=document.getElementById(id); if(b) b.addEventListener("click",()=>{ const o=document.getElementById("hp-save"); if(o) o.hidden=true; },true); });
  // My words: same frame, with a short explanation
  const mw=document.getElementById("mywords");
  if(mw){ mw.classList.add("hpop"); const box=mw.querySelector(".mwbox"); box.classList.add("hpbox");
    const head=mw.querySelector(".mwhead"); head.classList.add("hphead"); head.insertAdjacentHTML("afterbegin",'<img src="img/ic_cards.svg" alt="">'); const mx=mw.querySelector(".mwx"); mx.classList.add("hpx"); mx.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
    const sub=mw.querySelector(".mwsub");
    sub.insertAdjacentHTML("beforebegin",`<div class="mwhow"><p><b>What is this?</b> Every word you get wrong in a race or a test lands here.</p>
      <ul><li><b>Listen</b> to a word with the speaker button.</li><li><b>Practise with cards:</b> see the German word, think of the English one, turn the card.</li><li><b>Race my words:</b> a race with only these words.</li></ul>
      <p>A word leaves the list when you get it right.</p></div>`); }
}catch(e){ console.log("v0.9.2 home popups",e); } })();

/* ==== js/93-test-help.js ==== */
// ===== v0.9.2: "?" right of the page fields of the vocab test, explains how the vocab test works and is marked =====
(function(){ try{
  const row=document.querySelector("#testpick .prange"); if(!row||!window.makePopup) return;
  const o=makePopup("hp-testhelp","ic_test","How the vocab test works");
  // grade table: one row per mark (1 to 5), the points for "+", plain and "−" side by side; 6 below 3 points
  const pts=k=>{ const p=10-k/2; return (Math.floor(p)+(p%1?"½":""))+" pts"; };
  let rows=""; for(let m=0;m<5;m++){ rows+=`<tr><th>${m+1}</th>`+[0,1,2].map(j=>{ const k=m*3+j; return `<td><b>${GRADES[k]}</b><span>${pts(k)}</span></td>`; }).join("")+"</tr>"; }
  rows+=`<tr><th>6</th><td colspan="3"><span>less than 3 pts</span></td></tr>`;
  const key=`<table class="th-key"><thead><tr><th>Mark</th><td>+</td><td></td><td>−</td></tr></thead><tbody>${rows}</tbody></table>`;
  o.querySelector(".hpbody").innerHTML=`
    <ul class="th-list">
      <li><b>10 words</b> from your pages: you see the German word and write the English word.</li>
      <li>You have <b>5 minutes</b>. You can change your answers until you hand in.</li>
    </ul>
    <h4>Points</h4>
    <ul class="th-list">
      <li>Right: <b>1 point</b>.</li>
      <li>A small spelling mistake or two swapped letters: <b>½ point</b>.</li>
      <li>Wrong or empty: <b>0 points</b>.</li>
      <li>Capital letters do not count, but you get a little note.</li>
    </ul>
    <h4>Your mark</h4>
    ${key}
    <p class="th-note"><b>Please note:</b> this is a practice test. Your teacher may mark a real test differently.</p>
    <button type="button" class="primary th-ok">OK</button>`;
  o.querySelector(".th-ok").onclick=()=>{ o.hidden=true; };
  const q=document.createElement("button"); q.type="button"; q.className="qhelp"; q.textContent="?"; q.setAttribute("aria-label","How the vocab test works");
  q.onclick=()=>{ o.hidden=false; o.querySelector(".hpx").focus(); };
  row.appendChild(q);
}catch(e){ console.log("v0.9.2 test help",e); } })();

/* ==== js/94-word-list.js ==== */
// ===== v0.9.2: Word list – every word of a unit, sorted into Learnt / Practising / Not yet.
// Opened from a round list button: in the menu at the right end of the page row (under the "?"), in the vocab test left of the "?".
// Learnt = right 2 times in a row, once typed (isLearnt); practising = answered before (box 1+); not yet = never asked. =====
(function(){ try{
  if(!window.makePopup) return;
  const ST=[["learnt","Learnt","✓"],["prac","Practising","◐"],["new","Not yet","○"]];
  const status=(b,s)=>isLearnt(s)?"learnt":b>=1?"prac":"new";
  const o=makePopup("hp-words","ic_book","Word list"), body=o.querySelector(".hpbody");
  body.innerHTML=`<div class="wl-units" role="tablist" aria-label="Unit">${Object.keys(UNITS).map(u=>`<button type="button" role="tab" data-u="${u}">Unit ${u}</button>`).join("")}</div>
    <div class="wl-sum"><b></b><i class="wl-bar"><i></i></i></div>
    <div class="wl-tabs" role="tablist">${ST.map(([k,n,i])=>`<button type="button" role="tab" data-s="${k}"><span class="wl-ic wl-${k}">${i}</span> ${n} <small></small></button>`).join("")}</div>
    <div class="wl-list"></div>`;
  let unit=1, show="learnt";
  const SAY='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#2b2233"/><path d="M16 8a5 5 0 0 1 0 8" fill="none" stroke="#2b2233" stroke-width="2" stroke-linecap="round"/></svg>';
  function render(){ const m=boxes(), S=learnState(), ws=WORDS.filter(w=>w.b===unit), by={learnt:[],prac:[],new:[]};
    ws.forEach(w=>by[status(m[bkey(w)]||0,S[bkey(w)])].push(w));
    body.querySelectorAll(".wl-units button").forEach(b=>b.setAttribute("aria-selected",String(+b.dataset.u===unit)));
    body.querySelectorAll(".wl-tabs button").forEach(b=>{ b.setAttribute("aria-selected",String(b.dataset.s===show)); b.querySelector("small").textContent=by[b.dataset.s].length; });
    body.querySelector(".wl-sum b").textContent=`Unit ${unit}: ${UNITS[unit]} · ${by.learnt.length} of ${ws.length} learnt`;
    body.querySelector(".wl-bar i").style.width=Math.round(by.learnt.length/(ws.length||1)*100)+"%";
    const list=body.querySelector(".wl-list"), L=by[show].slice().sort((a,b)=>disp(a.en).localeCompare(disp(b.en)));
    list.innerHTML=L.length?"":`<p class="wl-empty">${show==="learnt"?"No learnt words yet – get a word right 2 times in a row, at least once typed.":show==="prac"?"No words in practice right now.":"You have practised every word of this unit!"}</p>`;
    L.forEach(w=>{ const r=document.createElement("div"); r.className="wl-row"; const s=S[bkey(w)]||[0,0], n=Math.min(s[0],LEARN_ROW);
      // practising: two dots for the right answers in a row, and "type it" once they are both there but none was typed
      r.innerHTML=`<button type="button" class="wl-say" aria-label="Listen">${SAY}</button><span class="en"></span><span class="de"></span>`+(show==="prac"?(n>=LEARN_ROW&&!s[1]?`<span class="wl-type">type it</span>`:`<span class="wl-dots" aria-label="${n} of ${LEARN_ROW}">${[0,1].map(k=>`<i class="${k<n?"on":""}"></i>`).join("")}</span>`):"");
      r.querySelector(".en").textContent=disp(w.en); r.querySelector(".de").textContent=w.de; r.querySelector(".wl-say").onclick=()=>say(sayText(w)); list.appendChild(r); }); }
  // unit change (and opening): the list unfolds from the top, its rows follow one after another
  function unfold(){ const L=body.querySelector(".wl-list"); L.scrollTop=0; [...L.children].slice(0,14).forEach((r,i)=>r.style.setProperty("--i",i));
    L.classList.remove("wl-unfold"); void L.offsetWidth; L.classList.add("wl-unfold"); }
  body.querySelector(".wl-list").addEventListener("animationend",e=>{ if(e.target.classList.contains("wl-list")) e.target.classList.remove("wl-unfold"); });
  body.querySelectorAll(".wl-units button").forEach(b=>b.onclick=()=>{ if(+b.dataset.u===unit) return; unit=+b.dataset.u; render(); unfold(); });
  body.querySelectorAll(".wl-tabs button").forEach(b=>b.onclick=()=>{ show=b.dataset.s; render(); });
  const unitOfPage=p=>{ const av=WORDS.filter(w=>w.vp<=p); return av.length?Math.max(...av.map(w=>w.b)):1; };
  function open(fromTest){ const p=fromTest?(+document.getElementById("tfrom").value||0):page;
    unit=p>=201&&p<=231?unitOfPage(p):1; render(); o.hidden=false; unfold(); o.querySelector(".hpx").focus(); }
  const ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.7" fill="currentColor"/><circle cx="4.5" cy="12" r="1.7" fill="currentColor"/><circle cx="4.5" cy="18" r="1.7" fill="currentColor"/></svg>';
  const btn=fromTest=>{ const b=document.createElement("button"); b.type="button"; b.className="qhelp wlbtn"; b.innerHTML=ICON; b.setAttribute("aria-label","Word list"); b.onclick=()=>open(fromTest); return b; };
  const pb=document.querySelector("#start .pagebox"); if(pb) pb.appendChild(btn(false));   // right end of the page row, under the "?"
  const th=document.querySelector("#testpick .prange .qhelp"); if(th) th.before(btn(true));
}catch(e){ console.log("v0.9.2 word list",e); } })();

/* ==== js/95-test-units.js ==== */
// ===== v0.9.2: the vocab test can also be set by unit: Unit 1–5 buttons above the page fields fill in the unit's pages =====
(function(){ try{
  const row=document.querySelector("#testpick .prange"), f=document.getElementById("tfrom"), t=document.getElementById("tto"); if(!row||!f||!t) return;
  const R={}; Object.keys(UNITS).forEach(u=>{ const vp=WORDS.filter(w=>w.b===+u).map(w=>w.vp); R[u]=[Math.min(...vp),Math.max(...vp)]; });
  const box=document.createElement("div"); box.className="unitrow tunits"; box.setAttribute("role","group"); box.setAttribute("aria-label","Unit");
  box.innerHTML=Object.keys(UNITS).map(u=>`<button type="button" data-u="${u}" aria-label="Unit ${u}: ${UNITS[u]}">Unit ${u}</button>`).join("");
  row.before(box);
  const fire=el=>el.dispatchEvent(new Event("input",{bubbles:true}));
  const mark=()=>{ const a=+f.value, b=+t.value; box.querySelectorAll("button").forEach(x=>{ const r=R[x.dataset.u]; x.setAttribute("aria-pressed",String(a===r[0]&&b===r[1])); }); };
  box.querySelectorAll("button").forEach(x=>x.onclick=()=>{ const r=R[x.dataset.u]; f.value=r[0]; t.value=r[1]; fire(f); fire(t); mark(); });
  [f,t].forEach(el=>el.addEventListener("input",mark)); mark();
}catch(e){ console.log("v0.9.2 test units",e); } })();
// short placeholders, so they fit next to the two round buttons on a phone
(function(){ const a=document.getElementById("tfrom"), b=document.getElementById("tto"); if(a) a.placeholder="210"; if(b) b.placeholder="212"; })();

/* ==== js/96-animations.js ==== */
// ===== v0.9.2: small animations for results and progress. Each part is a few lines and only adds classes;
// the motion itself is in css/51-animations.css (Focus mode and "reduce motion" turn it into short fades). =====
(function(){ try{
  const $=id=>document.getElementById(id), calm=()=>document.body.classList.contains("focus"), still=()=>calm()||matchMedia("(prefers-reduced-motion: reduce)").matches;
  const replay=(el,cls)=>{ if(!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const stagger=(els,start)=>els.forEach((e,i)=>e.style.setProperty("--ai",i+(start||0)));
  const countUp=(el,from,to,ms,fmt)=>{ const t0=performance.now(); (function f(n){ const k=Math.min(1,(n-t0)/ms), e=1-Math.pow(1-k,3);
      el.textContent=fmt(Math.round(from+(to-from)*e)); if(k<1) requestAnimationFrame(f); })(t0); };

  // 1) race result: the words to practise unfold row by row; the coins count up and a few coins fly up to the corner
  // a few coins fly from the line "+224" to the corner (v1.0.42: with the ceremony, js/111, they set off when that line is there)
  const fly=window.COINFLY=function(){ const b=document.querySelector("#coinsgot b"); if(!b||still()) return; const r0=b.getBoundingClientRect(); if(!r0.width) return; for(let k=0;k<6;k++){ const c=document.createElement("img"); c.src="img/ic_coin.webp"; c.alt=""; c.className="an-flycoin";
          c.style.left=(r0.left+r0.width/2)+"px"; c.style.top=(r0.top+r0.height/2)+"px"; c.style.setProperty("--d",(k*70)+"ms"); c.style.setProperty("--x",(innerWidth-60-r0.left-r0.width/2)+"px"); c.style.setProperty("--y",(16-r0.top)+"px");
          document.body.appendChild(c); setTimeout(()=>c.remove(),1600+k*70); } };
  const sh=show; show=function(id){ const r=sh.apply(this,arguments);
    if(id==="end") setTimeout(()=>{ try{
      const miss=$("miss"); if(miss){ stagger([...miss.children]); replay(miss,"an-unfold"); }
      if($("end").classList.contains("cer")) return;   // the ceremony counts and clinks its own coins later
      const cg=$("coinsgot"), b=cg&&cg.querySelector("b"), m=b&&/\+(\d+)/.exec(b.textContent);
      if(m && !calm()){ const n=+m[1], t=b.firstChild; if(t&&t.nodeType===3) countUp(t,0,n,900,v=>"+"+v+" "); fly(); sfx.coins(6); }
    }catch(e){} },350);
    if(id==="start") growBars();
    return r; };

  // 2) vocab test result: the answers are marked one after the other, then the mark is stamped on
  if(typeof handIn==="function"){ const hi=handIn; handIn=function(){ const r=hi.apply(this,arguments); try{
      const ol=$("trlist"), n=ol?ol.children.length:10; if(ol){ stagger([...ol.children]); replay(ol,"an-mark"); }
      const g=$("tgrade"); if(g){ g.style.setProperty("--ai",n); replay(g,"an-stamp"); }
      if(!calm()){ for(let k=0;k<n;k++) sfx.stamp(k*.13+.18); sfx.stamp(n*.13+.3,true); }   // the stamps can be heard, in time with the picture
    }catch(e){} return r; }; }

  // 3) progress bars grow from the value you saw last time (menu units) or from zero (word list)
  const SEEN="vs6_seenbars";
  function growBars(){ try{ const seen=JSON.parse(store(SEEN)||"{}")||{};
      requestAnimationFrame(()=>{ document.querySelectorAll("#start .unitrow button[data-u] i b").forEach(bar=>{
        const u=bar.closest("button").dataset.u, now=parseFloat(bar.style.width)||0, before=Math.min(now,seen[u]??now);
        seen[u]=now; if(before>=now) return; bar.style.transition="none"; bar.style.width=before+"%"; void bar.offsetWidth;
        bar.style.transition=""; bar.classList.add("an-grow"); bar.style.width=now+"%"; });
        try{ store(SEEN,JSON.stringify(seen)); }catch(e){} }); }catch(e){} }
  const wl=$("hp-words");
  if(wl){ new MutationObserver(()=>{ const bar=wl.querySelector(".wl-bar i"); if(!bar||wl.hidden) return; const w=bar.style.width;
      if(bar.dataset.w===w) return; bar.dataset.w=w; bar.style.transition="none"; bar.style.width="0%"; void bar.offsetWidth; bar.style.transition=""; bar.classList.add("an-grow"); bar.style.width=w; })
      .observe(wl,{subtree:true,attributes:true,attributeFilter:["style","hidden"]}); }

  // 4) quests and 5) daily calendar: when their pop-up opens, the bars fill, done quests get their tick, the days appear one by one
  const onOpen=(id,fn)=>{ const o=$(id); if(o) new MutationObserver(()=>{ if(!o.hidden) fn(o); }).observe(o,{attributes:true,attributeFilter:["hidden"]}); };
  onOpen("hp-quest",o=>{ const rows=[...o.querySelectorAll(".qrow")]; stagger(rows); rows.forEach(r=>replay(r,"an-q")); });
  onOpen("hp-day",o=>{ const tiles=[...o.querySelectorAll(".dtile")]; stagger(tiles); tiles.forEach(t=>replay(t,"an-day")); });

  // 6) shop: buying makes the coin counter run down and the new item jumps with a shine
  let coins=COINS, lastPick=-1;
  const grid=$("shopgrid"); if(grid) grid.addEventListener("click",e=>{ const it=e.target.closest&&e.target.closest(".sitem"); if(it) lastPick=[...grid.querySelectorAll(".sitem")].indexOf(it); },true);
  const uc=updCoins; updCoins=function(){ const before=coins, r=uc.apply(this,arguments); coins=COINS;
    if(COINS<before) document.querySelectorAll(".coinpill").forEach(p=>{ const b=p.querySelector("b"); if(b && !calm()) countUp(b,before,COINS,700,v=>v.toLocaleString("en")); replay(p,"an-spend"); });
    return r; };
  const rs=renderShop; renderShop=function(){ const spent=COINS<(renderShop._c??COINS), r=rs.apply(this,arguments); renderShop._c=COINS;
    if(spent && lastPick>=0 && grid){ const it=grid.querySelectorAll(".sitem")[lastPick]; if(it) replay(it,"an-bought"); }
    return r; };
  renderShop._c=COINS;

  // v1.0.42: what you have just bought, big for a moment: your racer cheers in the new clothes or sits on the new ride
  window.GOTIT=function(name){ if(still()||!grid) return false; const tab=shopTab, pick=lastPick; setTimeout(()=>{ try{ const it=grid.querySelectorAll(".sitem")[pick]; document.querySelectorAll("#gotit").forEach(e=>e.remove());
      const o=document.createElement("div"); o.id="gotit"; o.setAttribute("role","status"); o.innerHTML='<i class="paprays"></i><div class="gi"><div class="gip"></div><b></b></div>'; o.querySelector("b").textContent=name;
      const p=o.querySelector(".gip"); if(tab==="hat"||tab==="char") p.innerHTML='<svg viewBox="'+(tab==="hat"?"14 -34 82 90":"14 -16 82 72")+'" class="gif">'+bustPose(me,"cheer0")+"</svg>"; else { const v=it&&(it.querySelector("svg")||it.firstElementChild); if(v){ const c=v.cloneNode(true); c.classList.add("gif"); if(tab==="track") c.setAttribute("preserveAspectRatio","xMidYMid meet"); p.append(c); } }
      // the picture in the new clothes is put together first, then the card pops up
      o.className="wait"; document.body.append(o); const gold=!!(EQ.gold&&OWN.has("char:gold")); let shown=false; const pop=()=>{ if(shown) return; shown=true; o.classList.remove("wait"); setTimeout(()=>o.remove(),2050); };
      Promise.all([...o.querySelectorAll("[data-fr]")].map(e=>FRONT.fill(e,gold))).then(pop,pop);
      setTimeout(()=>{ if(!shown){ const v=it&&it.querySelector("svg"); if(v){ const c=v.cloneNode(true); c.classList.add("gif"); p.replaceChildren(c); } pop(); } },900); }catch(e){} },40); return true; };   // (after 0.9 s a slow iPad takes the picture from the shop card, which is there already)

  // 7) My words cards: the card really turns over; "I knew it" sends it off to the right, "Not yet" back into the pile
  const mw=$("mywords");
  if(mw){ const box=mw.querySelector(".mwcard");
    box.addEventListener("click",e=>{ const fl=e.target.closest&&e.target.closest(".mwflip"); if(fl && !fl.classList.contains("turned")){ setTimeout(()=>replay(fl,"an-turn"),0); sfx.flip(); } },true);
    box.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest(".mwyes,.mwno"); if(!b||b.dataset.go||calm()) return;
      e.stopImmediatePropagation(); e.preventDefault(); const fl=box.querySelector(".mwflip"); if(fl) replay(fl,b.classList.contains("mwyes")?"an-out":"an-back");
      setTimeout(()=>{ b.dataset.go="1"; b.click(); },260); },true); }
}catch(e){ console.log("v0.9.2 animations",e); } })();

/* ==== js/97-settings-v092.js ==== */
// ===== v0.9.2: settings with small icons.
// Sounds and Music: two switches side by side, each with its own volume slider below (dimmed while that switch is off).
// Rivals in the race: off = the two rivals are not shown (they still race in the background, so places, medals and quests work as before).
// Everything is stored on this iPad only. =====
(function(){ try{
  const card=document.querySelector(".v3set .card"); if(!card) return;
  const I={ sfx:'<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
            mus:'<path d="M9 17V5l11-2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6.5" cy="17.5" r="2.8" fill="currentColor"/><circle cx="17.5" cy="15.5" r="2.8" fill="currentColor"/>',
            setcalm:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
            setriv:'<circle cx="8" cy="8" r="3.2" fill="currentColor"/><path d="M2.5 19c.6-3.6 2.8-5.6 5.5-5.6s4.9 2 5.5 5.6z" fill="currentColor"/><circle cx="16.5" cy="9" r="2.7" fill="currentColor" opacity=".55"/><path d="M13.2 13.6c.9-.6 2-1 3.3-1 2.4 0 4.3 1.8 4.9 5.2h-6.2" fill="currentColor" opacity=".55"/>' };
  const ic=k=>`<svg class="setic" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
  const sw=(id,k,name)=>`<button type="button" class="v3row" id="${id}" role="switch">${ic(k)}<span><b>${name}</b></span><i class="v3sw" aria-hidden="true"></i></button>`;
  const vol=(id,k,name)=>`<label class="v3row v3vol" id="${id}">${ic(k)}<span><b>${name}</b></span><input type="range" min="0" max="100" step="5" aria-label="${name}"></label>`;

  // ---------- sounds and music ----------
  card.querySelector("h3").insertAdjacentHTML("afterend",`<div class="v3pair">${sw("setsfx","sfx","Sounds")}${sw("setmus","mus","Music")}</div>`
    +vol("volsfx","sfx","Sound volume")+vol("volmus","mus","Music volume"));
  const S={ sfx:["sfxOn","sfxVol"], mus:["musOn","musVol"] };
  const syncSnd=()=>Object.keys(S).forEach(k=>{ const [on,v]=S[k];
    document.getElementById("set"+k).setAttribute("aria-checked",String(SND[on]));
    const row=document.getElementById("vol"+k); row.classList.toggle("off",!SND[on]); row.querySelector("input").value=SND[v]; });
  Object.keys(S).forEach(k=>{ const [on,v]=S[k], input=document.querySelector("#vol"+k+" input");
    document.getElementById("set"+k).onclick=()=>{ SND[on]=!SND[on]; sndSave(); syncSnd(); if(k==="sfx" && SND.sfxOn) sfx.ok(); };
    input.oninput=()=>{ SND[v]=+input.value; setVol(); };
    input.onchange=()=>{ sndSave(); if(k==="sfx") sfx.ok(); }; });

  // ---------- rivals, after Focus mode ----------
  const calm=document.getElementById("setcalm");
  if(calm) calm.insertAdjacentHTML("afterend",sw("setriv","setriv","Rivals in the race"));
  if(calm && !calm.querySelector(".setic")) calm.insertAdjacentHTML("afterbegin",ic("setcalm"));
  // ---------- save code: needed rarely, so it lives here and not on the home page; opens the pop-up from js/92-home-popups.js ----------
  const riv=document.getElementById("setriv"), setM=document.querySelector(".v3set");
  if(riv && document.getElementById("hp-save")){
    riv.insertAdjacentHTML("afterend",'<button type="button" class="v3row" id="setsave"><img class="setic" src="img/ic_key.webp" alt=""><span><b>Save code</b></span><svg class="setgo" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>');
    document.getElementById("setsave").onclick=()=>{ setM.hidden=true; const o=document.getElementById("hp-save"); o.hidden=false; o.querySelector(".hpx").focus(); }; }
  const KEY="vs6_norivals", hidden=()=>{ try{ return store(KEY)==="1"; }catch(e){ return false; } };
  const apply=()=>{ const off=hidden(); document.body.classList.toggle("norivals",off); document.getElementById("setriv").setAttribute("aria-checked",String(!off)); };
  document.getElementById("setriv").onclick=()=>{ try{ store(KEY,hidden()?"0":"1"); }catch(e){} apply(); };

  document.querySelectorAll(".gearbtn").forEach(x=>x.addEventListener("click",()=>{ apply(); syncSnd(); }));
  apply();
}catch(e){ console.log("v0.9.2 settings",e); } })();

/* ==== js/98-music.js ==== */
// ===== v0.9.2: soundtrack in the style of old game consoles (pulse waves, triangle bass, noise drums), made in the browser.
// One calm theme for the menus and one theme per race type. In the race the music gets fuller in the last third and on a streak of 5,
// and every second time through it changes its sound, so it never just loops the same way.
// No music in the vocab test and in Listen & spell (you need to hear the words). Focus mode uses the calm theme in the race too. =====
(function(){ try{
  const NT={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
  const midi=n=>{ const m=/^([a-g])(#|b)?(\d)$/.exec(n); return m ? NT[m[1]]+(m[2]==="#"?1:m[2]==="b"?-1:0)+12*(+m[3]+1) : null; };
  const hz=m=>440*Math.pow(2,(m-69)/12);
  const chordOf=name=>{ const m=/^([A-G])(#|b)?(m)?$/.exec(name), r=NT[m[1].toLowerCase()]+(m[2]==="#"?1:m[2]==="b"?-1:0); return [r, r+(m[3]?3:4), r+7]; };
  const bars=s=>s.trim().split("|").map(b=>b.trim().split(/\s+/));

  // ---------- the tracks: chords per bar, melody per step ("-" = hold, "." = rest), bass/arp/drum patterns per bar ----------
  const TR={
    // v1.0.11: the menu, car and horse tunes rebuilt in the same GBA/DS handheld style as the running race (own melodies)
    menu:{ step:.3125, gba:true, prog:"F C Dm Bb F C Bb C Dm Am Bb F Gm C F F", lead:"pulse25", bassT:"triangle",
      mel:`c6 - a5 - f5 - a5 c6 | e6 - - - c6 - . . | d6 - f6 - e6 d6 c6 - | d6 - - - bb5 - . . | a5 - c6 - f6 - e6 f6 | g6 - e6 - c6 - - - | d6 - c6 - bb5 - a5 g5 | g5 - - - . . . . |
           f5 - a5 - d6 - c6 d6 | e6 - c6 - a5 - - - | bb5 - d6 - f6 - e6 d6 | c6 - - - a5 - f5 - | g5 - bb5 - d6 - c6 bb5 | a5 - g5 - e5 - g5 - | f5 - - - - - . . | . . . . . . . .`,
      bass:"r . . . 5 . . .", bass2:"r . 5 . o . 5 .", arp:"0 . 1 . 2 . 1 .", drums:{k:"x . . . . . . .", s:". . . . x . . .", h:". . x . . . x .", h2:". x . x . x . x"} },
    // v1.0.10: the running race in the style of handheld games of the GBA/DS years: calmer, a square lead with a late vibrato
    // and an echo, a second voice under it, a soft string pad, harp-like plucks and soft drums (gba:true, see playGba)
    run:{ step:.24, gba:true, prog:"C F G C Am F G G F G Em Am Dm G C C", lead:"pulse25", bassT:"triangle", arpDiv:1,
      mel:`e5 - g5 - c6 - b5 c6 | a5 - - - f5 - a5 - | g5 - b5 - d6 - c6 b5 | c6 - - - g5 - e5 - | a5 - c6 - e6 - d6 c6 | c6 - a5 - f5 - a5 c6 | d6 - - b5 g5 - b5 d6 | d6 - - - . . g5 - |
           a5 - c6 - f6 - e6 d6 | d6 - b5 - g5 - d6 - | e6 - d6 - b5 - g5 - | a5 - - - e5 - a5 c6 | d6 - f6 - a6 - g6 f6 | f6 - - e6 d6 - b5 - | c6 - e6 - g6 - - - | - - - - . . . .`,
      bass:"r . 5 . o . 5 .", bass2:"r . 5 r o . 5 o", arp:". 0 . 1 . 2 . 1", drums:{k:"x . . . x . . .", s:". . x . . . x .", h:". x . x . x . x", h2:"x x x x x x x x"} },
    car:{ step:.2, gba:true, prog:"Am F G Em Am F G G F G Em Am F G E E", lead:"pulse25", bassT:"triangle",
      mel:`a5 - e6 - c6 - b5 a5 | c6 - - a5 f5 - a5 - | b5 - d6 - g6 - f6 e6 | e6 - - - b5 - . . | a5 - c6 - e6 - a6 g6 | f6 - e6 - c6 - a5 c6 | d6 - b5 - g5 - b5 d6 | d6 - - - . . . . |
           c6 - a5 - c6 - f6 e6 | d6 - b5 - d6 - g6 f6 | e6 - - - b5 - e6 - | c6 - - - a5 - . . | a5 - c6 - f6 - a6 - | g6 - f6 - d6 - b5 - | g#5 - b5 - e6 - - - | - - - - g#5 - b5 - |`.replace(/\|\s*$/,""),
      bass:"r . r o r . 5 o", bass2:"r r o r r r o r", arp:". 0 . 1 . 2 . 1", drums:{k:"x . . x x . . .", s:". . x . . . x .", h:". x . x . x . x", h2:"x x x x x x x x"} },
    horse:{ step:.19, gba:true, prog:"D G D A Bm G A D G A D Bm G A D D", lead:"pulse25", bassT:"triangle",
      mel:`a5 - f#5 a5 - d6 | b5 - - g5 - b5 | a5 - f#5 d5 - f#5 | e5 - - . . a5 | b5 - d6 f#6 - e6 | d6 - b5 g5 - b5 | a5 - c#6 e6 - c#6 | d6 - - - . . |
           b5 - d6 g6 - d6 | c#6 - e6 a6 - e6 | f#6 - - d6 - a5 | b5 - - f#5 - - | g5 - b5 d6 - g6 | e6 - c#6 a5 - c#6 | d6 - f#6 a6 - f#6 | d6 - - - . .`,
      bass:"r . . 5 . .", bass2:"r . o 5 . o", arp:". 0 1 . 2 1", drums:{k:"x . . x . .", c:"x . x x . x", h:". . x . . x", h2:"x . x x . x"} }
  };
  Object.values(TR).forEach(t=>{ t.prog=t.prog.split(" ").map(chordOf); t.mel=bars(t.mel); t.n=t.mel[0].length; });

  // ---------- one note of music: rises fast, holds, then lets go ----------
  function note(c,out,f,t,d,type,v,det){ try{ const o=c.createOscillator(), g=c.createGain(), w=pulseWave(c,type);
      if(w) o.setPeriodicWave(w); else o.type=type; o.frequency.setValueAtTime(f,t); if(det) o.detune.value=det;
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.linearRampToValueAtTime(v*.7,t+Math.min(.09,d*.5));
      g.gain.setValueAtTime(v*.7,t+Math.max(.02,d-.05)); g.gain.linearRampToValueAtTime(0,t+d);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+d+.02); }catch(e){} }
  // ---------- v1.0.10: GBA/DS-style voices ----------
  // a lead note: soft attack, then after a moment a gentle vibrato, as handheld games of that time did
  function gnote(c,out,f,t,d,type,v){ try{ const o=c.createOscillator(), g=c.createGain(), w=pulseWave(c,type), lfo=c.createOscillator(), lg=c.createGain();
      if(w) o.setPeriodicWave(w); else o.type=type; o.frequency.setValueAtTime(f,t);
      lfo.frequency.value=5.6; lg.gain.setValueAtTime(0,t); if(d>.3) lg.gain.linearRampToValueAtTime(14,t+Math.min(.45,d*.6)); lfo.connect(lg); lg.connect(o.detune);
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.02); g.gain.linearRampToValueAtTime(v*.75,t+.12);
      g.gain.setValueAtTime(v*.75,t+Math.max(.05,d-.06)); g.gain.linearRampToValueAtTime(0,t+d);
      o.connect(g); g.connect(out); [o,lfo].forEach(x=>{ x.start(t); x.stop(t+d+.03); }); }catch(e){} }
  // a string pad: two slightly detuned saws behind a low-pass, slow to swell
  function pad(c,out,fs,t,d,v){ try{ const g=c.createGain(), lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=1100; lp.Q.value=.3;
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+d*.35); g.gain.setValueAtTime(v,t+d*.8); g.gain.linearRampToValueAtTime(0,t+d);
      lp.connect(g); g.connect(out);
      fs.forEach(f=>[-7,7].forEach(det=>{ const o=c.createOscillator(); o.type="sawtooth"; o.frequency.value=f; o.detune.value=det; o.connect(lp); o.start(t); o.stop(t+d+.03); })); }catch(e){} }
  // a harp-like pluck: a triangle that dies away quickly
  function pluck(c,out,f,t,v){ try{ const o=c.createOscillator(), g=c.createGain(); o.type="triangle"; o.frequency.value=f;
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.004); g.gain.exponentialRampToValueAtTime(.0008,t+.45);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+.5); }catch(e){} }
  // soft drums: a round kick, a short "snap" for the snare, a quiet closed hat
  function ghit(c,out,kind,t){ try{ const g=c.createGain(); g.connect(out);
      if(kind==="k"){ const o=c.createOscillator(); o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(48,t+.1);
        g.gain.setValueAtTime(.2,t); g.gain.exponentialRampToValueAtTime(.001,t+.14); o.connect(g); o.start(t); o.stop(t+.16); return; }
      const s=c.createBufferSource(), f=c.createBiquadFilter(), snare=kind==="s"; s.buffer=noiseBuf(c);
      f.type=snare?"bandpass":"highpass"; f.frequency.value=snare?1800:8000; if(snare) f.Q.value=.8; s.connect(f); f.connect(g);
      g.gain.setValueAtTime(snare?.09:.022,t); g.gain.exponentialRampToValueAtTime(.001,t+(snare?.09:.03)); s.start(t,Math.random()); s.stop(t+.12);
      if(snare){ const o=c.createOscillator(), og=c.createGain(); o.type="triangle"; o.frequency.setValueAtTime(220,t); o.frequency.exponentialRampToValueAtTime(140,t+.06);
        og.gain.setValueAtTime(.06,t); og.gain.exponentialRampToValueAtTime(.001,t+.08); o.connect(og); og.connect(out); o.start(t); o.stop(t+.1); } }catch(e){} }
  // one step of a GBA-style track
  function playGba(c,t){ const T=cur.t, n=T.n, b=Math.floor(pos/n), s=pos%n, loop=Math.floor(b/T.mel.length), lv=level();
    const ch=T.prog[b%T.prog.length], mel=T.mel[b%T.mel.length], dur=T.step, alt=loop%2===1, lead=ebus||bus;
    const tok=mel[s], m=midi(tok);
    if(m!==null){ let k=s+1, len=1; while(k<n && mel[k]==="-"){ len++; k++; } const d=len*dur*.95, v=alt?.05:.06;
      gnote(c,lead,hz(m),t,d,alt?"pulse12":T.lead,v);
      // second voice: the nearest chord note at least a third below the melody
      const tones=[]; for(let o=48;o<=84;o+=12) ch.forEach(x=>tones.push(o+((x%12)+12)%12)); const h=tones.filter(x=>x<=m-3).sort((p,q)=>q-p)[0];
      if(h!=null) gnote(c,lead,hz(h),t,d,"pulse12",lv>1?.034:.022); }
    if(s===0) pad(c,bus,[hz(60+ch[0]),hz(60+ch[1]),hz(60+ch[2])].map(f=>f/2),t,n*dur,.012);
    const row=((lv>1&&T.bass2)||T.bass).split(" "), bt=row[s];
    if(bt && bt!=="."){ const bm=36+ch[0]+({r:0,"5":7,o:12})[bt]; note(c,bus,hz(bm),t,dur*1.6,T.bassT,.17); }
    const a=T.arp.split(" ")[s]; if(a && a!==".") pluck(c,bus,hz(72+ch[0]+[0,ch[1]-ch[0],7,12][+a]),t,.035);
    const D=T.drums, on=(r,i)=>r && r.split(" ")[i]==="x";
    if(on(D.k,s)) ghit(c,bus,"k",t); if(on(D.s,s)) ghit(c,bus,"s",t); if(on(D.c,s)) hit(c,bus,"c",t); if(on(lv>1&&D.h2||D.h,s)) ghit(c,bus,"h",t);
    return dur; }
  function hit(c,out,kind,t){ try{ const g=c.createGain(); g.connect(out);
      if(kind==="k"){ const o=c.createOscillator(); o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(42,t+.13);
        g.gain.setValueAtTime(.32,t); g.gain.exponentialRampToValueAtTime(.001,t+.16); o.connect(g); o.start(t); o.stop(t+.18); return; }
      if(kind==="c"){ const o=c.createOscillator(); o.type="triangle"; o.frequency.setValueAtTime(jit(760,.04),t);   // horse: wooden "clop"
        g.gain.setValueAtTime(.13,t); g.gain.exponentialRampToValueAtTime(.001,t+.05); o.connect(g); o.start(t); o.stop(t+.06); return; }
      const s=c.createBufferSource(), f=c.createBiquadFilter(), snare=kind==="s"; s.buffer=noiseBuf(c);
      f.type="highpass"; f.frequency.value=snare?1100:7000; s.connect(f); f.connect(g);
      g.gain.setValueAtTime(snare?.13:.045,t); g.gain.exponentialRampToValueAtTime(.001,t+(snare?.13:.035)); s.start(t,Math.random()); s.stop(t+.15); }catch(e){} }

  // ---------- the player: notes are planned a quarter second ahead, step by step ----------
  let cur=null, want=null, bus=null, ebus=null, timer=0, nextT=0, pos=0;
  const level=()=>{ try{ if(!document.body.classList.contains("racing")||document.body.classList.contains("focus")) return 1;
      return (goalN>0 && dist/goalN>=.66) || (typeof streak!=="undefined" && streak>=5) ? 2 : 1; }catch(e){ return 1; } };
  function playStep(c,t){ const T=cur.t, n=T.n, b=Math.floor(pos/n), s=pos%n, loop=Math.floor(b/T.mel.length), lv=level();
    const ch=T.prog[b%T.prog.length], mel=T.mel[b%T.mel.length], alt=loop%2===1, dur=T.step*(lv>1?.94:1);
    // melody: every second time through a thinner sound and a higher arpeggio
    const tok=mel[s], m=midi(tok);
    if(m!==null){ let k=s+1, len=1; while(k<n && mel[k]==="-"){ len++; k++; } const d=len*dur*.92, f=hz(m), v=alt?.055:.07;
      note(c,bus,f,t,d,alt?"pulse12":T.lead,v);
      if(T.chorus) note(c,bus,f,t,d,"pulse12",v*.5,9);
      if(lv>1) note(c,bus,hz(m-12),t,d,"pulse12",.04);                       // final third / streak: the melody doubled lower
      if(T.echo) note(c,bus,f,t+dur*3,Math.min(d,dur*2),T.lead,v*.3); }
    // bass
    const row=((lv>1&&T.bass2)||T.bass).split(" "), bt=row[s];
    if(bt && bt!=="." && bt!=="-"){ let k=s+1, len=1; while(k<n && row[k]==="-"){ len++; k++; }
      const bm=36+ch[0]+({r:0,"3":ch[1]-ch[0],"5":7,o:12})[bt]; note(c,bus,hz(bm),t,len*dur*.85,T.bassT,T.bassT==="triangle"?.2:.05); }
    // arpeggio over the chord
    const ad=T.arpDiv||1, ar=T.arp.split(" ");
    for(let j=0;j<ad;j++){ const a=ar[s*ad+j]; if(!a||a===".") continue; const am=60+ch[0]+[0,ch[1]-ch[0],7,12][+a];
      note(c,bus,hz(am+(alt&&ad>1?12:0)),t+j*dur/ad,dur/ad*.8,"pulse12",.025); }
    // drums
    const D=T.drums, on=(row,i)=>row && row.split(" ")[i]==="x";
    if(on(lv>1&&D.k2||D.k,s)) hit(c,bus,"k",t); if(on(D.s,s)) hit(c,bus,"s",t); if(on(D.c,s)) hit(c,bus,"c",t);
    if(on(lv>1&&D.h2||D.h,s)){ hit(c,bus,"h",t); if(lv>1 && !D.h2) hit(c,bus,"h",t+dur/2); }
    return dur; }
  // v1.0.8: music from files through howler.js (lib/howler.core.min.js, loaded when first needed);
  // a theme without a file, or without howler, plays the built-in tune as before
  const FILES={}   // v1.0.9: the Lyria test piece (audio/music_run.mp4) was too busy for the race; every theme plays its built-in tune again, HW={};
  let HLIB=null, fcur=null;
  const howler=()=>HLIB||(HLIB=new Promise(ok=>{ if(window.Howl) return ok(true); const sc=document.createElement("script"); sc.src="lib/howler.core.min.js"; sc.onload=()=>ok(!!window.Howl); sc.onerror=()=>ok(false); document.head.appendChild(sc); }));
  const fvol=()=>Math.pow(SND.musVol/100,1.5)*.9*SND.duck;
  function fstop(){ const h=fcur; fcur=null; if(!h) return; try{ h.fade(h.volume(),0,400); setTimeout(()=>{ if(fcur!==h) h.stop(); },450); }catch(e){} }
  function fstart(name){ return howler().then(ok=>{ if(!ok || !cur || cur.name!==name) return false;
      const h=HW[name]||(HW[name]=new Howl({ src:[FILES[name]], format:["mp4"], loop:true, html5:false, volume:0 }));
      fcur=h; h.volume(0); if(!h.playing()) h.play(); h.fade(0,fvol(),600); return true; }); }
  window.MUSICFILE={ vol:()=>{ if(fcur) try{ fcur.volume(fvol()); }catch(e){} }, pause:p=>{ if(fcur) try{ p?fcur.pause():fcur.play(); }catch(e){} } };
  function tick(){ const c=SND.ctx; if(!c||!cur) return; while(nextT<c.currentTime+.25){ nextT+=(cur.t.gba?playGba:playStep)(c,nextT); pos++; } }
  function stop(){ fstop(); clearInterval(timer); timer=0; cur=null; if(bus&&SND.ctx){ const b=bus, t=SND.ctx.currentTime; b.gain.setTargetAtTime(0,t,.08); setTimeout(()=>{ try{ b.disconnect(); }catch(e){} },900); } bus=null; }
  function start(name){ if(cur && cur.name===name) return; stop(); if(!name||!SND.musOn) return; const c=ac(); if(!c) return;
    cur={name,t:TR[name]};
    if(FILES[name]){ fstart(name).then(ok=>{ if(!ok && cur && cur.name===name && !timer) synth(c); }); return; }
    synth(c); }
  function synth(c){ bus=c.createGain(); bus.gain.value=0; bus.gain.setTargetAtTime(1,c.currentTime,.15); bus.connect(SND.musBus);
    ebus=null; if(cur.t.gba){ const e=c.createGain(), dl=c.createDelay(1), fb=c.createGain(), lp=c.createBiquadFilter(), wet=c.createGain();   // echo for the lead: 3 steps later, fading
      dl.delayTime.value=cur.t.step*3; fb.gain.value=.28; lp.type="lowpass"; lp.frequency.value=2400; wet.gain.value=.32;
      e.connect(bus); e.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(bus); ebus=e; }
    pos=0; nextT=c.currentTime+.1; timer=setInterval(tick,60); tick(); }
  function play(name){ want=name; start(name); }

  // short tunes for the result: a fanfare for a win, a friendly little tune otherwise
  // v1.0.14: GBA/DS-style tunes for the result. Win: a snare roll, then a fanfare (lead with a second voice, bass, pad, cymbal).
  // 2nd/3rd place: a friendly, warm little tune.
  function jingle(won){ stop(); want=null; if(!SND.musOn) return; const c=ac(); if(!c) return;
    const out=c.createGain(); out.connect(SND.musBus); out.gain.value=1;
    const e=c.createGain(), dl=c.createDelay(1), fb=c.createGain(), lp=c.createBiquadFilter(), wet=c.createGain();
    dl.delayTime.value=.18; fb.gain.value=.25; lp.type="lowpass"; lp.frequency.value=2600; wet.gain.value=.3;
    e.connect(out); e.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(out);
    const t0=c.currentTime+.06, cym=(t,v)=>{ try{ const s=c.createBufferSource(), f=c.createBiquadFilter(), g=c.createGain(); s.buffer=noiseBuf(c); f.type="highpass"; f.frequency.value=6500;
      g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+1.3); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t+1.4); }catch(x){} };
    // melody as [note, length in beats]; a beat is "b" seconds
    const play=(mel,b,start,harm,bass,chords)=>{ let t=start;
      mel.forEach(([n,l])=>{ const m=midi(n), d=l*b; if(m!=null){ gnote(c,e,hz(m),t,d*.95,"pulse25",.07); gnote(c,e,hz(m)*1.006,t,d*.95,"pulse25",.03);
          if(harm){ const h=harm(m); if(h) gnote(c,e,hz(h),t,d*.95,"pulse12",.035); } } t+=d; });
      bass.forEach(([n,at,l])=>note(c,out,hz(midi(n)),start+at*b,l*b*.9,"triangle",.22));
      chords.forEach(([fs,at,l])=>pad(c,out,fs.map(n=>hz(midi(n))),start+at*b,l*b,.02));
      return t; };
    if(won){ const b=.15;
      for(let k=0;k<6;k++) ghit(c,out,"s",t0+.11+k*.055);                                        // snare roll
      const st=t0+.48; ghit(c,out,"k",st);
      const mel=[["g5",1],["g5",1],["g5",1],["c6",3],["a5",1],["b5",1],["c6",1],["e6",1],["d6",1],["c6",1],["g6",6]];
      const harm=m=>{ const ch=[0,4,7].map(x=>x+60); let best=null; for(let o=48;o<=84;o+=12) [0,4,7].forEach(x=>{ const v=o+x; if(v<=m-3 && (best==null||v>best)) best=v; }); return best; };
      const end=play(mel,b,st,harm,[["c3",0,3],["g2",3,3],["f2",6,3],["g2",9,2],["c3",11,6]],[[["c4","e4","g4"],0,6],[["f4","a4","c5"],6,3],[["g4","b4","d5"],9,2],[["c4","e4","g4"],11,6]]);
      [0,3,6,9,11].forEach(k=>ghit(c,out,"k",st+k*b)); [1.5,4.5,7.5].forEach(k=>ghit(c,out,"s",st+k*b));
      cym(st+11*b,.04);
      setTimeout(()=>{ try{ out.disconnect(); }catch(x){} },(end-c.currentTime+2)*1000); }
    else { const b=.17, st=t0;
      const mel=[["e5",1],["g5",1],["c6",2],["b5",1],["a5",1],["g5",2],["a5",1],["b5",1],["c6",4]];
      const harm=m=>m-4>0?m-5:null;
      const end=play(mel,b,st,m=>m-5,[["c3",0,4],["f2",4,4],["g2",8,2],["c3",10,4]],[[["c4","e4","g4"],0,4],[["f4","a4","c5"],4,4],[["g4","b4","d5"],8,2],[["c4","e4","g4"],10,4]]);
      [0,4,8,10].forEach(k=>ghit(c,out,"k",st+k*b)); cym(st+10*b,.035);
      setTimeout(()=>{ try{ out.disconnect(); }catch(x){} },(end-c.currentTime+2)*1000); } }

  const raceTrack=()=>{ if(topic==="listen") return null; if(document.body.classList.contains("focus")) return "menu"; return theme==="car"?"car":theme==="horse"?"horse":"run"; };
  window.MUSIC={ play, stop:()=>{ want=null; stop(); }, race:()=>play(raceTrack()), jingle,
    sync:()=>{ if(SND.musOn) start(want); else stop(); },
    duck:(ms)=>{ SND.duck=.2; setVol(); clearTimeout(MUSIC.dT); MUSIC.dT=setTimeout(()=>{ SND.duck=1; setVol(); },ms||1800); } };

  // ---------- where the music changes ----------
  const sh=show; show=function(id){ const was=(document.querySelector("section:not(.hidden)")||{}).id, r=sh.apply(this,arguments);
    if(id==="pick"||id==="start"||id==="tset"||id==="shop") play("menu");
    else if(id==="play"||id==="test") MUSIC.stop();                         // the race music starts after the countdown
    else if(id==="end"){ try{ jingle(placeOf()===1); }catch(e){} want="menu"; setTimeout(()=>{ if(!document.getElementById("end").classList.contains("hidden")) MUSIC.sync(); },3200); }
    if(was && was!==id && id!=="play" && was!=="play") sfx.whoosh();
    return r; };
  const fin=finish; finish=function(){ MUSIC.stop(); return fin.apply(this,arguments); };
  const sy=say; say=function(){ MUSIC.duck(); return sy.apply(this,arguments); };   // words spoken aloud are always clearly heard
  const su=sndUI; sndUI=function(){ const r=su.apply(this,arguments); MUSIC.sync(); return r; };
  document.addEventListener("visibilitychange",()=>{ try{ if(!SND.ctx) return; if(document.hidden) SND.ctx.suspend(); else if(sndAny()) SND.ctx.resume(); }catch(e){} try{ MUSICFILE.pause(document.hidden); }catch(e){} });
  // iPads only allow sound after a first touch: start the music then
  document.addEventListener("pointerdown",function first(){ document.removeEventListener("pointerdown",first,true); MUSIC.sync(); },true);
  // a soft tick for buttons outside the race (answers in the race have their own sounds)
  document.addEventListener("pointerdown",e=>{ const b=e.target.closest&&e.target.closest("button,[role=tab],.sitem,.v3row"); if(b && !b.closest("#play") && !b.disabled) sfx.tap(); },true);
  want="menu";
}catch(e){ console.log("v0.9.2 music",e); } })();

/* ==== js/99-class-race-board.js ==== */
// ===== v0.10.2: Class race board – the scrolling paper track and the winners' podium on the teacher's screen =====
// Draws what js/99-class-race.js decides (who is on the track, where, who stands on the podium).
// Rive draws the scenery and up to three runners (racers who run without a ride, in the back row), like the normal race;
// karts, horses, paper rides and further runners are HTML pictures with stop-motion poses.
// Depth: the Rive canvas lies behind every HTML figure, so Rive runners may only stand in the back row (ln 3) –
// everybody in front of them is then also drawn in front of them.
// Until Rive is ready (or without it) everything is HTML, so the board always works.
(function(){ try{
  const el=(t,cls,txt)=>{ const e=document.createElement(t); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; };
  const snd=(f,...a)=>{ try{ sfx[f](...a); }catch(e){} };
  const FIGS=["fox","hare","panda","frog","cat","penguin"], RACES={run:1,car:1,horse:1};
  const safeChar=c=>FIGS.includes(c)?c:"fox", safeRide=r=>(window.PRIDES||[]).includes(r)?r:"", safeRt=r=>RACES[r]?r:"run";
  const calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  // outfit items (hat, face, neck): only known items, one per slot, drawn neck → face → hat like everywhere else
  const safeWear=w=>{ const S=(typeof OSLOT!=="undefined"&&OSLOT)||{}, by={}; (Array.isArray(w)?w:[]).slice(0,6).forEach(k=>{ if(typeof k==="string"&&S[k]&&!by[S[k]]) by[S[k]]=k; });
    return ["neck","hat","face"].map(sl=>by[sl]).filter(Boolean); };

  // ---------- pictures ----------
  // still picture (lobby, pupil's result): runner, kart, horse or paper ride
  // one picture: a plain <img>, or – with outfit items – an <svg> with the picture and the items on top (same class, so the
  // same size, position and stop-motion animation; positions from window.CROUT / window.RIDEOUT like the normal race)
  const NOIV=0;
  function dressed(name,cls,wear,gold){ if(NEWFOX.dressed(name,wear,gold)) return NEWFOX.svg((cls?cls+" ":"")+"crpic",name,wear,gold);
    const i=el("img",cls); i.alt=""; i.decoding="async"; i.src=NEWFOX.src(name); return i; }
  // still picture (lobby, pupil's result): runner, kart, horse or paper ride
  function pic(c,ride,rt,cls,wear,gold){ c=safeChar(c); ride=safeRide(ride); rt=safeRt(rt);
    const i=dressed(rt==="horse"?"horse_"+c:ride?"ride_"+ride+"_"+c:(rt==="car"?"kart_":"run_")+c, cls||"crfig", safeWear(wear), gold); if(gold) i.classList.add("crgold");
    i.dataset.k=rt==="horse"?"horse":ride?"ride":rt; return i; }
  // v1.0.29: the special rides' streak effects, as in the normal race (js/102, css/55–56): x/b = where the trail starts
  const RFX={broom:{x:6,b:30,h:52,parts:["tr"],front:["tw"]},carpet:{x:9,b:14,h:46,parts:["tr"],front:["tw"]},ufo:{x:4,b:24,h:56,parts:["beam","tr"],front:["tw"]}};
  function rideFx(w,ride){ const c=RFX[ride], uni=ride==="unicorn"; if(!c && !uni) return; w.dataset.fx=ride;
    const sp=(cls,kids)=>{ const f=el("span",cls); f.setAttribute("aria-hidden","true"); kids.forEach(k=>f.append(el("i",k))); return f; };
    if(uni){ w.prepend(sp("unirb",[""])); w.append(el("span","unihorn")); }
    else { const b=sp("rfx",["mg"].concat(c.parts)); w.prepend(b); if(c.front) w.append(sp("rfx front",c.front));
      w.querySelectorAll(".rfx").forEach(f=>{ f.style.setProperty("--fx-x",c.x+"%"); f.style.setProperty("--fx-b",c.b+"%"); if(c.h) f.style.setProperty("--fx-h",c.h+"%"); }); }
    requestAnimationFrame(()=>fxBox(w)); setTimeout(()=>fxBox(w),600); }
  // the effect boxes take the size and place of the picture (it is centred with translate -50%)
  // (the picture is an <svg class="crpic"> with the outfit, or an <img>; the board may be zoomed by the camera)
  function fxBox(w){ try{ const s=w.nfc&&NEWFOX.spot(w.nfc); if(!s) return;
      w.querySelectorAll(".rfx,.unirb,.unihorn").forEach(f=>{ f.style.left=s.left.toFixed(1)+"px"; f.style.top=s.top.toFixed(1)+"px"; f.style.width=s.width.toFixed(1)+"px"; f.style.height=s.height.toFixed(1)+"px"; f.style.setProperty("--w",s.width.toFixed(1)+"px"); }); }catch(e){} }
  // moving figure: a small canvas (js/30b) on which it runs, drives or rides
  function fig(c,ride,rt,wear,gold){ c=safeChar(c); ride=safeRide(ride); rt=safeRt(rt); wear=safeWear(wear);
    const w=el("div","crfg nfg"), kind=rt==="horse"?"horse":ride||(rt==="car"?"kart":"run"); if(gold) w.classList.add("crgold");
    w.dataset.k=kind==="run"?"run":kind==="horse"?"horse":kind==="kart"?"car":(window.ANIRIDES||{})[ride]?"ani":(window.PRIDEFLY||{})[ride]?"fly":"ride"; w.dataset.c=c;
    const trk=()=>w.trk&&w.trk.isConnected?w.trk:(w.trk=w.closest(".crtrk,.trk"));
    const e=w.nfc=NEWFOX.canvas(kind,c,wear.concat(gold?["gold"]:[]),()=>{ const t=trk(); return t&&(t.matches(".crtrk.still,.trk.ready,.trk.rest"))?0:1; },()=>{ const t=trk(); return !t?200:t.classList.contains("crtrk")?t.gv||0:window.GROUNDV||0; });
    e.nf.fire=()=>{ const p=w.parentNode; return !!p&&p.classList.contains("fire"); }; w.append(e);
    if(ride && rt!=="horse") rideFx(w,ride);
    return w; }

  // ---------- one painted canvas per board (v1.0.33: the painter of the normal race, js/36) ----------
  const SLOTS=["me","r1","r2"], MODE={run:2,cheer:6,rest:0}, BACK=3, PT=window.RPAINT;
  function paintBoard(B){ if(!PT || calm()) return;
    const c=B.cv=el("canvas","crrvc"); c.setAttribute("aria-hidden","true"); (B.world||B.box).prepend(c); B.g=c.getContext("2d",{alpha:false});
    Promise.all(["back","track"].map(l=>PT.file("img/"+B.map+"_"+l+".webp?v=6"))).then(L=>{ B.L=L; }).catch(()=>{ c.remove(); }); }
  function boardFrame(B,now){ if(!B.L) return;
    // the camera scales the world with CSS; figure positions are taken in world units
    const w=B.world||B.box, tr=w.getBoundingClientRect(), z=(tr.width/(w.offsetWidth||1))||1, h=B.box.clientHeight, bw=B.box.clientWidth; if(!h||!bw) return;
    const d=window.GFX?GFX.dpr():Math.min(2,window.devicePixelRatio||1), S=h/118, q=S*d, c=B.cv;
    if(B.w!==bw || B.d!==d || !(B.h>=h)){ B.w=bw; B.d=d; B.h=h; c.width=Math.round(bw*d); c.height=Math.round(h*d); c.style.height=h+"px"; }
    const g=B.g, at=SLOTS.map(slot=>{ const R=B.slot[slot]; if(!R || !R.box.isConnected || !PT.need(R.char,R.wear,R.gold)) return null; const r=R.box.getBoundingClientRect(); return r.width?[R,PT.box({left:(r.left-tr.left)/z,top:(r.top-tr.top)/z,width:r.width/z,height:r.height/z},S)]:null; });
    PT.layer(g,q,c.width,B.L[0],"back",-((B.sx*.125)%951.11)); PT.layer(g,q,c.width,B.L[1],"track",-(B.sx%426.713));
    { const X=B.fx; X.dash.splice(0).forEach(R=>{ if(!R.el.isConnected) return; const r=R.box.getBoundingClientRect(); PFX.dash(X.Q,((r.left-tr.left)/z+r.width/z*.28)/S,((r.top-tr.top)/z+r.height/z*.6)/S,r.height/z/S*.8); });
      PFX.rush(X.Q,B.dt||0,window.GFX&&GFX.level>1||B.box.classList.contains("final")?0:X.k,bw/S,118); g.setTransform(q,0,0,q,0,0); PFX.strips(g,X.Q,B.dt||0); }
    at.reverse().forEach(a=>{ if(!a) return; const R=a[0], p=a[1], m=MODE[R.pose]==null?2:MODE[R.pose]; if(R.pm!==m){ R.pm=m; R.pt=now; }
      PT.draw(g,q,R.char,m,now-R.pt,p[0],p[1],p[2],R); R.box.classList.add("rv"); });
    if(!B.live){ B.live=true; B.box.classList.add("rvon"); } }
  // give up to three Rive runners to racers that run without a ride (best placed first); everybody else stays HTML
  function assignSlots(B,want){ const keep={};
    SLOTS.forEach(s=>{ const R=B.slot[s]; if(R && want.includes(R)) keep[R.id]=s; else { if(R) R.box.classList.remove("rv"); B.slot[s]=null; } });
    want.forEach(R=>{ if(keep[R.id]) return; const s=SLOTS.find(x=>!B.slot[x]); if(s){ B.slot[s]=R; } }); }

  // ---------- the board ----------
  function create(parent,map){
    const B={map:map||"meadow",sx:0,v:0,tv:0,slot:{},racers:new Map()};
    const box=B.box=el("div","crtrk"), lay=(cls,f)=>{ const d=el("div",cls), t=el("i"); t.style.backgroundImage="url(img/"+B.map+"_"+f+".webp?v=6)"; d.append(t); return d; };
    // v1.0.23: everything on the track lives in a "world" the camera can pan and zoom; banner and vignette stay on the screen
    const world=B.world=el("div","crworld"), lanes=el("div","crlanes");
    world.append(lay("crback","back"),lay("crroad","track"),lanes,lay("crfore","fore")); box.append(world,el("div","crvig"),el("div","crcall")); parent.append(box);
    const L=[[box.querySelector(".crback>i"),.125,951.11],[box.querySelector(".crroad>i"),1,426.713],[box.querySelector(".crfore>i"),2.2,1365.556]];   // background slow, track, row in front fast
    // paper strips as in the single race: from about the middle of the race, and behind those who gain ground (v1.0.42: painted on the board, js/30a)
    B.fx={Q:PFX.lines(),k:0,dash:[]};
    let tl=0;
    (function step(now){ if(!box.isConnected){ if(B.L){ B.L.forEach(PT.drop); B.L=null; } return; } requestAnimationFrame(step);
      const dt=Math.min(.1,(now-(tl||now))/1000); tl=now; const u=box.clientHeight/118; box.gv=B.v*u;
      const goal=B.tv*(now<(B.burst||0)?1.25:1); B.v+=(goal-B.v)*Math.min(1,dt*4);
      B.dt=dt; B.fx.k=calm()?0:Math.max(0,Math.min(1,(B.v-370)/160)); B.sx=(B.sx+B.v*dt)%1e6; box.classList.toggle("still",B.v<20);
      L.forEach(([d,f,w],k)=>{ if(B.live && k<2) return; if(d._u!==u){ d._u=u; d.style.width="calc(100% + "+Math.ceil(w*u+4)+"px)"; } d.style.transform="translate3d("+(-((B.sx*f)%w)*u).toFixed(1)+"px,0,0)"; });   // v1.0.33: the strips are moved, not painted again
      boardFrame(B,now||performance.now()); })(performance.now());
    paintBoard(B);
    const api={
      // state: "still", "slow" (countdown) or "run"; progress 0..1 (the race picks up speed like the normal race)
      motion(state,progress){ B.tv=calm()||state==="still"?0:(state==="slow"?200:320)*(.8+.8*(progress||0)); },   // 80 % at the start, 160 % at the end
      // racers: [{id,name,tag,char,ride,rt,x,ln,lead}] – x 0..1 along the track, ln = depth row 0 (front) … 3
      racers(list){ const seen=new Set(), gain=[];
        list.forEach(p=>{ seen.add(p.id); let R=B.racers.get(p.id);
          if(!R){ const w=el("div","crrun enter"), f=fig(p.char,p.ride,p.rt,p.wear,p.gold);
            w.append(el("span","crtag",p.name),f); lanes.append(w); R={id:p.id,el:w,box:f,char:safeChar(p.char),wear:safeWear(p.wear),pose:"run",runner:riveRunner(p.ride,p.rt,p.gold)}; B.racers.set(p.id,R);
            w.style.setProperty("--x",p.from!=null?String(p.from):"-0.15"); void w.offsetWidth; w.classList.remove("enter"); }
          R.el.style.setProperty("--x",(+p.x).toFixed(4)); R.el.style.setProperty("--ln",p.ln); const dx=(+p.x)-(R.x==null?+p.x:R.x); if(dx>.03 && !calm()) gain.push([dx,R]); R.ln=+p.ln||0; R.el.style.zIndex=10+(3-p.ln)*2; R.rive=R.runner && p.ln===BACK;
          R.el.classList.toggle("lead",!!p.lead); const wasF=R.fire; R.fire=!!p.fire && !calm(); R.el.classList.toggle("fire",R.fire); R.el.classList.toggle("crfx",!!R.box.dataset.fx); if(R.box.dataset.fx && (!wasF || !R.fxok)){ fxBox(R.box); R.fxok=!!R.box.querySelector(".rfx,.unirb")&&!!R.box.querySelector(".rfx,.unirb").style.width; } R.el.classList.toggle("me",!!p.me); R.el.querySelector(".crtag").textContent=p.tag||p.name; R.x=+p.x; });
        B.racers.forEach((R,id)=>{ if(seen.has(id)) return; B.racers.delete(id); R.el.classList.add("leave"); R.el.style.setProperty("--x",(R.x||0)>.5?"1.25":"-0.25"); setTimeout(()=>R.el.remove(),1200); });
        // behind the three who gain most a few strips flit past, and the ground speeds up for a moment
        if(gain.length && B.tv>0){ B.burst=performance.now()+1300; gain.sort((a,b)=>b[0]-a[0]).slice(0,3).forEach(g=>B.fx.dash.push(g[1])); }
        assignSlots(B,list.map(p=>B.racers.get(p.id)).filter(R=>R&&R.rive)); },
      // v1.0.23 camera: cam(id, zoom, secs) zooms onto a racer (where it is heading), cam(null) shows the whole track again.
      // secs sets how long the move takes (a slow drift or a quick cut); calm() keeps the camera still.
      cam(id,z,secs){ const W=box.clientWidth, H=box.clientHeight, R=id&&B.racers.get(id);
        world.style.transitionDuration=(secs==null?1.2:secs)+"s";
        if(!R || !(z>1) || calm() || !W){ world.style.transform=""; box.classList.remove("zoomed"); B.camId=null; return api; }
        const fh=R.box.offsetHeight||H*.3, px=(R.x||0)*W, py=H*(1-.03-R.ln*.095)-fh*.5;
        const tx=Math.min(0,Math.max(W-W*z,W*.5-px*z)), ty=Math.min(0,Math.max(H-H*z,H*.56-py*z));
        world.style.transform="translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) scale("+z+")"; box.classList.toggle("zoomed",z>1.25); B.camId=id; return api; },
      // a cut: jump to a shot at once (no move), e.g. close on the pack before the start
      cut(id,z){ api.cam(id,z,0); void world.offsetWidth; return api; },
      // a paper banner across the top of the track for a moment ("New leader: Mia!")
      call(txt,ms,kind){ const c=box.querySelector(".crcall"); if(!c) return api; c.textContent=txt; c.dataset.k=kind||""; c.classList.remove("on"); void c.offsetWidth; c.classList.add("on");
        clearTimeout(B.callT); B.callT=setTimeout(()=>c.classList.remove("on"),ms||2400); return api; },
      // the winners' podium: 3rd, 2nd, then the winner – one after the other; done() when all stand
      podium(win,done){ api.racers([]); api.motion("still"); api.cam(null,1,0); box.classList.add("final"); B.fx.Q=PFX.lines(); clearTimeout(B.callT); const cc=box.querySelector(".crcall"); if(cc) cc.classList.remove("on");
        // v1.0.42: the figures from the front in their own clothes, as on the podium of the result page (js/28)
        const bust=(p,pose)=>{ const id=safeChar(p.char), v=CHARS[id].vb, h=v.split(" ")[3]/64, w=v.split(" ")[2]/64; let g=""; try{ window.BUSTWHO={wear:safeWear(p.wear),gold:!!p.gold}; g=bustPose(id,pose); }catch(e){} finally{ window.BUSTWHO=null; }
          const t=document.createElement("template"); t.innerHTML=`<svg class="crpodpic" viewBox="${v}" aria-hidden="true" style="height:calc(var(--fh)*${h.toFixed(3)});width:calc(var(--fh)*${w.toFixed(3)})">${g}</svg>`; return t.content.firstChild; };
        const rose=k=>{ const t=document.createElement("template"); t.innerHTML=roseSVG(k,"crrose"); return t.content.firstChild; };
        const st=el("div","crstage"), steps={}, order=[3,2,1].filter(k=>win[k-1]); let t=[], ended=false;
        [2,1,3].forEach(k=>{ const p=win[k-1]; if(!p) return;
          const col=el("div","crstep p"+k), stand=el("div","crpodfig"), block=el("div","crblock"), plate=el("div","crplate"), pts=el("small","crpts","0");
          if(k===1) stand.append(el("i","crrays paprays")); stand.append(bust(p,["","cheer0","cheer0","wave0"][k])); plate.append(el("b",null,p.name),pts); block.append(rose(k),plate);
          col.append(stand,block); st.append(col);
          steps[k]={col,stand,pts,p}; });
        const ban=el("div","crban"); st.append(ban); box.append(st);
        const count=(e,to)=>{ const t0=performance.now(); (function f(n){ const q=Math.min(1,(n-t0)/1100); e.textContent=Math.round(to*(1-Math.pow(1-q,3))).toLocaleString("en")+" points"; if(q<1) requestAnimationFrame(f); })(t0); };
        const show=k=>{ const s=steps[k]; if(!s || s.col.classList.contains("up")) return;
          s.col.classList.add("up"); snd(k===1?"medal":"whoosh"); count(s.pts,s.p.score);
          setTimeout(()=>{ s.col.classList.add("on"); snd(k===1?"cheer":"bell"); try{ confetti(k===1?90:25); }catch(e){} },300);
          if(k===1) box.classList.add("winner"); };
        const finish=()=>{ if(ended) return; ended=true; t.forEach(clearTimeout); order.forEach(show); ban.textContent=""; ban.classList.remove("on"); setTimeout(()=>{ box.classList.add("done"); if(done) done(); },order.length?1300:0); };
        let at=500; order.forEach(k=>{
          if(k===1 && order.length>1){ t.push(setTimeout(()=>{ ban.textContent="And the winner is …"; ban.classList.add("on"); for(let i=0;i<8;i++) setTimeout(()=>snd("step"),i*110); },at)); at+=1900; t.push(setTimeout(()=>ban.classList.remove("on"),at-200)); }
          t.push(setTimeout(()=>show(k),at)); at+=k===1?2600:2400; });
        t.push(setTimeout(finish,at)); st.onclick=finish; st.title="Tap to show all"; return api; },
      el:box };
    return api;
  }
  // runner: may be drawn by Rive if it stands in the back row
  // (the Rive file colours a kind of figure, not a single racer: a golden racer is therefore a picture)
  const riveRunner=(ride,rt,gold)=>!safeRide(ride)&&safeRt(rt)==="run"&&!gold;
  window.CRBOARD={create,fig,pic,fxBox,riveRunner,BACK,SLOTS:SLOTS.length};
}catch(e){ console.log("class race board",e); } })();

/* ==== js/99-class-race.js ==== */
// ===== v0.10: Class race – a Kahoot-style race for the whole class (board drawing: js/99-class-race-board.js) =====
// The teacher's iPad (on the projector) is the HOST: it opens a room with a 6-digit code, takes the
// pupils' answers and shows the race. Pupils JOIN on their own iPads with the code and a nickname.
// Every question starts for everybody at the same time; right and fast answers move a pupil forward.
// Hosting needs the teacher unlock (the teacher's save code). Nothing about the pupils is stored:
// nicknames live only in the host's memory (and its local race backup) while the room is open.
// Connection: NET below. On the class website (GitHub Pages) the iPads connect over the internet with WebRTC
// (PeerJS: lib/peerjs.min.js, first contact via the free PeerJS matchmaker, relay via Metered TURN because school
// WLANs block direct connections). Inside claude.ai (test artifact) WebRTC is blocked: there tabs of the same
// browser connect (BroadcastChannel). "Add test pupils" simulates a class on the host.
(function(){ try{
  const VERSION=1, ROOMLIFE=2*3600e3, MAXP=40;
  const el=(t,cls,txt)=>{ const e=document.createElement(t); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; };
  const btn=(cls,txt,fn)=>{ const b=el("button",cls,txt); b.type="button"; if(fn) b.onclick=fn; return b; };
  const rnd=n=>Math.floor(Math.random()*n);
  const jget=k=>{ try{ return JSON.parse(store(k)||"null"); }catch(e){ return null; } };
  const jset=(k,v)=>{ try{ if(v==null) localStorage.removeItem(k); else store(k,JSON.stringify(v)); }catch(e){} };
  const snd=(f,...a)=>{ try{ sfx[f](...a); }catch(e){} };
  const ord=n=>n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");
  let wake=null; const keepAwake=on=>{ try{ if(on && !wake && navigator.wakeLock) navigator.wakeLock.request("screen").then(w=>{ wake=w; w.addEventListener("release",()=>{ wake=null; }); }).catch(()=>{});
      if(!on && wake){ wake.release(); wake=null; } }catch(e){} };

  // ---------- connection ----------
  // open(code, myId, onMessage) → {send(msg), close()} or null when this device cannot connect.
  // Messages carry "to": "host", "all" or a pupil id; everybody else ignores them.
  // A pupil gets {type:"nohost"} from the connection itself when no room has this code.
  const deliver=(id,on)=>m=>{ if(!m || typeof m!=="object" || m.v!==VERSION) return; if(m.to!==id && !(m.to==="all" && id!=="host")) return; try{ on(m); }catch(err){ console.log("class race",err); } };
  const LOCAL={ open(code,id,on){ let bc=null; try{ bc=new BroadcastChannel("vs6cr-"+code); }catch(e){ return null; }
      const get=deliver(id,on); bc.onmessage=e=>get(e.data);
      return { send(m){ m.v=VERSION; m.from=id; try{ bc.postMessage(m); }catch(e){} }, close(){ try{ bc.close(); }catch(e){} } }; } };
  // over the internet: the host is the PeerJS peer "vs6cr-<code>", every pupil opens one data connection to it
  const TURN="https://vocabsprint.metered.live/api/v1/turn/credentials?apiKey=24d1d29d327b131fa97930422a0a40ad7331";
  let LIB=null, ICE=null;
  const lib=()=>LIB||(LIB=new Promise((ok,no)=>{ if(window.Peer) return ok(); const sc=document.createElement("script"); sc.src="lib/peerjs.min.js"; sc.onload=()=>ok(); sc.onerror=()=>{ LIB=null; no(); }; document.head.appendChild(sc); }));
  const ice=()=>ICE||(ICE=fetch(TURN).then(r=>r.ok?r.json():[]).catch(()=>[]).then(list=>[{urls:"stun:stun.l.google.com:19302"}].concat(Array.isArray(list)?list:[])));
  const WEB={ open(code,id,on){
      const get=deliver(id,on), conns=new Map(), queue=[]; let peer=null, link=null, closed=false;
      const out=(c,m)=>{ try{ if(c && c.open) c.send(m); }catch(e){} };
      const connectHost=()=>{ if(closed || !peer || peer.disconnected) return; link=peer.connect("vs6cr-"+code,{reliable:true});
        link.on("open",()=>{ while(queue.length) out(link,queue.shift()); });
        link.on("data",get); link.on("close",()=>{ link=null; }); };
      Promise.all([lib(),ice()]).then(([,servers])=>{ if(closed) return;
        const own=QS.get("peer"), opt=Object.assign({config:{iceServers:servers}},own?{host:own.split(":")[0],port:+own.split(":")[1]||9000,path:"/",secure:false}:{});
        peer=new Peer(id==="host"?"vs6cr-"+code:undefined,opt);
        peer.on("open",()=>{ if(id!=="host") connectHost(); });
        peer.on("disconnected",()=>{ if(!closed) try{ peer.reconnect(); }catch(e){} });    // lost the matchmaker: open connections keep working
        peer.on("error",e=>{ if(e.type==="peer-unavailable" && id!=="host") get({v:VERSION,to:id,type:"nohost"}); else console.log("class race net",e.type); });
        if(id==="host") peer.on("connection",c=>{
          c.on("data",m=>{ if(m && typeof m.from==="string") conns.set(m.from,c); get(m); });
          c.on("close",()=>{ conns.forEach((x,k)=>{ if(x===c) conns.delete(k); }); }); });
      }).catch(()=>{ if(id!=="host") get({v:VERSION,to:id,type:"nohost",why:"offline"}); });
      return { send(m){ m.v=VERSION; m.from=id;
          if(id==="host"){ if(m.to==="all") conns.forEach(c=>out(c,m)); else out(conns.get(m.to),m); return; }
          if(link && link.open) out(link,m); else { queue.push(m); if(!link) connectHost(); } },     // the pupil's iPad slept: connect again
        close(){ closed=true; try{ peer && peer.destroy(); }catch(e){} } }; } };
  // the class website uses the internet connection; claude.ai (WebRTC blocked) and local tests use tabs of one browser.
  // Tests: ?net=web forces the internet connection, &peer=host:port uses an own PeerJS matchmaker.
  const QS=new URLSearchParams(location.search), NET=/github\.io$/i.test(location.hostname) || QS.get("net")==="web" ? WEB : LOCAL;

  // ---------- shared helpers ----------
  const RACES={run:"Running",car:"Car race",horse:"Horse race"};
  const FIGS=Object.keys(CHARS);
  const safeChar=c=>FIGS.includes(c)?c:"fox", safeRide=r=>(window.PRIDES||[]).includes(r)?r:"";
  const safeRt=r=>RACES[r]?r:"run";
  const safeWear=w=>{ const S=(typeof OSLOT!=="undefined"&&OSLOT)||{}, by={}; (Array.isArray(w)?w:[]).slice(0,6).forEach(k=>{ if(typeof k==="string"&&S[k]&&!by[S[k]]) by[S[k]]=k; });
    return ["neck","hat","face"].map(sl=>by[sl]).filter(Boolean); };
  const {fig,pic}=window.CRBOARD;
  const bust=(c,pose)=>FRONT.src(c,pose);
  const BAD=["fick","fuck","shit","scheis","scheiß","hure","nazi","hitler","wichs","penis","fotze","schlampe","spast","behindert","nutte","kack","missgeburt","cunt","porn","hurensohn","bastard","pimmel","titten","muschi","vagina","schwuchtel","neger","nigg","whore","slut","bitch","dick","arsch","sex","opfer","idiot","depp","loser"];
  const cleanName=s=>String(s||"").replace(/[^\p{L}\p{N} ]/gu,"").replace(/\s+/g," ").trim().slice(0,12);
  const rude=s=>{ const t=s.toLowerCase().replace(/[^a-zäöüß]/g,"").replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e"); return BAD.some(b=>t.includes(b)); };
  const unitEnd=u=>Math.max(...WORDS.filter(w=>w.b===u).map(w=>w.vp));
  function overlay(id,wide){ let o=document.getElementById(id); if(o) return o;
    o=el("div","crlay"); o.id=id; o.hidden=true; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Class race");
    const s=el("div","crsheet"+(wide?" wide":"")); o.appendChild(s); document.body.appendChild(o); return o; }
  function openLay(o){ o.hidden=false; document.body.classList.add("cron"); window.scrollTo(0,0); keepAwake(true); }
  function closeLay(o){ o.hidden=true; if(document.querySelectorAll(".crlay:not([hidden])").length===0){ document.body.classList.remove("cron"); keepAwake(false); } }
  const typeCheck=(q,given)=>{   // 1 = right, .5 = small spelling mistake, 0 = wrong (same rules as the vocab test)
    const g=String(given||"").trim(); if(!g) return 0;
    const t=norm(window.STRIPFILL?STRIPFILL(g):g), ans=[q.answer,...(q.alt||[])].map(norm);
    if(ans.includes(t) || norm2(g)===norm2(q.answer)) return 1;
    if(q.wi!=null && WORDS[q.wi] && typeof tcheck==="function"){ try{ return tcheck(WORDS[q.wi],g).pts; }catch(e){} }
    return ans.some(a=>a.length>=4 && lev(t,a)<=1) ? .5 : 0; };

  // ---------- teacher unlock ----------
  // Hosting is for teachers only: unlock once per iPad with the teacher's save code (the one with all items).
  const isTeacher=()=>store("vs6_teacher")==="1";
  const teacherCode=c=>{ try{ const s=readSave(c); return !!s && s.ver===2 && s.coins===409550; }catch(e){ return false; } };

  // ================= HOST =================
  const CRT={easy:["mcEnDe","tf","mcDeEn","cloze"], normal:["mcEnDe","cloze","type","mcDeEn","tf","clozeType"], hard:["clozeType","type","cloze","mcDeEn","type","clozeType"]};
  const CRV={easy:["vTf","vMc","vGap"], normal:["vMc","vGap","vType","vTf","vGapType"], hard:["vType","vGapType","vMc","vGapType"]};
  const PODIUM=[500,300,200];   // extra coins for 1st, 2nd and 3rd place (10 coins per right answer for everybody)
  const TIMES={short:.7,normal:1,long:1.5}, VFN={past:"Simple past",pp:"3rd form",both:"Simple past + 3rd form"};
  const BOTN=["Mia","Ben","Emma","Noah","Lena","Paul","Hannah","Leon","Sophie","Elias","Marie","Jonas","Lina","Clara","Ida","Luis","Ella","Max","Emil","Lotta","Anton","Mila","Theo","Frieda","Oskar","Greta","Henry","Nele","Jakob","Lea"];
  const PMIN=Math.min(...WORDS.map(w=>w.vp)), PMAX=Math.max(...WORDS.map(w=>w.vp));
  const defCfg={topic:"vocab",by:"unit",unit:1,from:PMIN,to:PMIN+2,vform:"past",lvl:"normal",n:15,time:"normal",auto:false};
  // v1.0.30: the teacher chooses the map; every iPad in the race shows this one
  const MAPS={meadow:"Meadow",museum:"Museum",london:"London",autumn:"Autumn",winter:"Winter",night:"Night",candy:"Candy",space:"Space"};
  const safeMap=m=>MAPS[m]?m:"meadow", mapScene=m=>"img/"+(safeMap(m)==="meadow"?"pp":m)+"_scene.webp", ownMap=()=>safeMap((window.PAPERMAP&&PAPERMAP())||"meadow");
  const hostMap=()=>safeMap(H&&H.cfg&&H.cfg.map||ownMap());
  const PRE_MS=1900;          // the "Get ready" banner between two questions
  const FAST=[60,40,20];      // extra points for the three fastest right answers of a question
  let H=null;   // the open room (host side)
  const hostLay=()=>overlay("crh",true);
  const cfg=()=>Object.assign({},defCfg,jget("vs6_crcfg")||{});
  // which words: a whole unit, or pages from–to (like the vocab test). Verbs: up to the end of the unit, or met on those pages
  const span=c=>c.by==="pages"?[c.from,c.to]:[PMIN,unitEnd(c.unit)];
  function verbPool(c){ const [a,b]=span(c), on=p=>p && p>=a && p<=b;
    return VERBS.filter(v=>c.vform==="pp"?on(v.vpp):c.vform==="both"?(v.pp && v.vpp<=b && v.vp<=b && (on(v.vp)||on(v.vpp))):on(v.vp)); }
  function wordPool(c){ return WORDS.filter(w=>!w.x && w.en && w.de && (c.by==="pages"?w.vp>=c.from && w.vp<=c.to:w.b===c.unit)); }
  const where=c=>c.by==="pages"?(c.from===c.to?"page "+c.from:"pages "+c.from+"–"+c.to):c.topic==="verbs"?"up to Unit "+c.unit:"Unit "+c.unit;
  const cfgLabel=c=>(c.topic==="verbs"?"Irregular verbs · "+VFN[c.vform]:"Vocabulary")+" · "+where(c)+" · "+LV[c.lvl].name+" · "+c.n+" questions";
  function makeQs(c){
    const keep={L,lvl,vform,topic}; L=LV[c.lvl]; lvl=c.lvl; vform=c.vform; topic=c.topic;
    try{
      const out=[];
      if(c.topic==="verbs"){
        const T=CRV[c.lvl], list=shuffle(verbPool(c)).slice(0,c.n);
        list.forEach((v,k)=>{ const f=c.vform==="both"?(k%2?"pp":"past"):c.vform, w={verb:v,f,en:v.inf+" – "+v.past+(v.pp?" – "+v.pp:""),de:v.de,b:0,ex:"",x:""};
          let t=T[k%T.length]; if(!okV(w,t)) t=c.lvl==="hard"?"vType":"vMc"; const q=build({w,t});
          out.push(pack(q,t,{vi:VERBS.indexOf(v),f,en:(f==="past"?v.past:v.pp)+"  ("+v.inf+")",de:v.de})); });
      } else {
        const T=CRT[c.lvl], list=shuffle(wordPool(c)).slice(0,c.n);
        list.forEach((w,k)=>{ let t=T[k%T.length]; if(!okT(w,t)) t=c.lvl==="hard"&&typable(w)?"type":"mcEnDe"; const q=build({w,t});
          out.push(pack(q,t,{wi:WORDS.indexOf(w),en:disp(w.en),de:w.de,em:w.em||""})); });
      }
      return shuffle(out).map((q,k)=>Object.assign(q,{n:k}));
    } finally { L=keep.L; lvl=keep.lvl; vform=keep.vform; topic=keep.topic; }
    function pack(q,t,ref){ const n=q.answer?norm(q.answer):"";
      const secs=Math.round((q.kind==="type"?25:/tf$|Tf$/.test(t)?10:15)*TIMES[c.time]);
      return Object.assign({t,dir:q.dir,q:q.q,kind:q.kind,opts:q.opts||null,correct:q.correct||null,answer:q.answer||null,alt:q.alt||null,long:!!q.long,
        reveal:q.reveal||q.correct||q.answer, pat:q.kind==="type"?(LV[c.lvl].hint?n.split("").map((ch,k)=>k===0?ch.toUpperCase():"_").join(" "):n.length+" letters"):"", secs}, ref); }
  }
  function newCode(){ return String(100000+rnd(900000)); }
  function saveHost(){ if(!H) return; const {net,timer,bots,board,preT,camT,autoT,...rest}=H; jset("vs6_crhost",Object.assign(rest,{t:Date.now()})); }
  const people=()=>H.order.map(id=>H.players[id]).filter(p=>p && !p.gone);
  function ranked(){ return people().slice().sort((a,b)=>b.score-a.score || a.joined-b.joined); }
  function send(to,m){ if(H && H.net) H.net.send(Object.assign({to,map:hostMap()},m)); }
  function publicQ(q,left){ const {en,de,...rest}=q; return Object.assign(rest,{total:H.qs.length,left}); }

  function hostOpen(restore){
    if(!restore){ const c=cfg(); H={code:newCode(),rid:Date.now().toString(36),cfg:c,qs:[],n:-1,phase:"lobby",players:{},order:[],banned:[],miss:[],auto:!!c.auto,t0:Date.now()}; }
    else H=restore;
    H.net=NET.open(H.code,"host",hostMsg); H.bots={}; openLay(hostLay());
    if(H.phase==="q") ask(H.n,true); else if(H.phase==="pre") ask(H.n); else if(H.phase==="reveal") reveal(true); else if(H.phase==="final") final(); else { H.phase="lobby"; renderLobby(); }
    people().forEach(p=>{ if(!p.bot) send(p.id,stateFor(p)); });
    saveHost();
  }
  function hostClose(){ if(!H) return; clearInterval(H.timer); clearTimeout(H.preT); clearTimeout(H.autoT); clearTimeout(H.camT); Object.values(H.bots||{}).forEach(clearTimeout); send("all",{type:"closed"}); if(H.net) H.net.close(); H=null; jset("vs6_crhost",null);
    closeLay(hostLay()); try{ MUSIC.stop(); }catch(e){} show("pick"); }
  function stateFor(p){
    if(H.phase==="lobby") return {type:"lobby",name:p.name,count:people().length};
    if(H.phase==="count") return {type:"count",name:p.name,near:nearFor(p)};
    if(H.phase==="pre") return {type:"pre",n:H.n,total:H.qs.length,near:nearFor(p)};
    if(H.phase==="q"){ const q=H.qs[H.n]; return {type:"q",q:publicQ(q,Math.max(0,H.qEnd-Date.now())),done:!!p.ans[H.n],near:nearFor(p)}; }
    if(H.phase==="reveal") return revealFor(p);
    if(H.phase==="final") return finalFor(p);
    return {type:"lobby",name:p.name,count:0};
  }
  function hostMsg(m){ if(!H) return;
    if(m.type==="join"){
      const id=String(m.from||"").slice(0,24); if(!/^[a-z0-9]+-[a-z0-9]+$/.test(id)) return; const dev=id.split("-")[0];
      if(H.banned.includes(dev)) return send(id,{type:"reject",why:"removed"});
      let p=H.players[id];
      if(!p){ const nm=cleanName(m.name).toLowerCase(), old=people().find(x=>!x.bot && x.id.split("-")[0]===dev && (x.name.toLowerCase()===nm || x.typed===nm));   // same iPad, same name, new tab
        if(old){ delete H.players[old.id]; H.order[H.order.indexOf(old.id)]=id; old.id=id; p=H.players[id]=old; } }
      if(!p){ if(people().length>=MAXP) return send(id,{type:"reject",why:"full"});
        let name=cleanName(m.name); if(!name) return send(id,{type:"reject",why:"name"}); if(rude(name)) return send(id,{type:"reject",why:"rude"});
        const taken=new Set(people().map(x=>x.name.toLowerCase())); if(taken.has(name.toLowerCase())){ let k=2; while(taken.has((name.slice(0,9)+" "+k).toLowerCase())) k++; name=name.slice(0,9)+" "+k; }
        p=H.players[id]={id,name,typed:cleanName(m.name).toLowerCase(),char:safeChar(m.char),ride:safeRide(m.ride),rt:safeRt(m.rt),wear:safeWear(m.wear),gold:m.gold===true,score:0,streak:0,right:0,ans:{},joined:Date.now(),lane:H.order.length%4}; H.order.push(id);
        if(H.phase==="lobby") snd("tap");
      } else { p.gone=false; p.char=safeChar(m.char); p.ride=safeRide(m.ride); p.rt=safeRt(m.rt); p.wear=safeWear(m.wear); p.gold=m.gold===true; }
      send(id,Object.assign({type:"welcome",name:p.name,code:H.code},{state:stateFor(p)})); refresh(); saveHost(); return; }
    const p=H.players[m.from]; if(!p) return;
    if(m.type==="leave"){ p.gone=true; refresh(); saveHost(); return; }
    if(m.type==="ans") take(p,m);
  }
  // v1.0.30: 100 points for a right answer and up to 200 for speed (it drops quickest at the start, so a second counts there);
  // the bonus for right answers in a row is small and the same for everybody who makes no mistakes
  const speedPts=(ms,lim)=>Math.round(200*Math.pow(1-ms/lim,1.6));
  function fastest(){ const r=people().filter(p=>p.ans[H.n] && p.ans[H.n].ok===1 && p.ans[H.n].ms!=null).sort((a,b)=>a.ans[H.n].ms-b.ans[H.n].ms);
    if(people().length>1) r.slice(0,FAST.length).forEach((p,k)=>{ const a=p.ans[H.n]; if(a.fast) return; a.fast=k+1; a.pts+=FAST[k]; p.score+=FAST[k]; }); }
  function take(p,m){
    if(H.phase!=="q" || m.n!==H.n || p.ans[H.n]) return;
    const q=H.qs[H.n], lim=q.secs*1000, ms=Math.max(0,Math.min(lim,+m.ms||0)), ok=[0,.5,1].includes(m.ok)?m.ok:0;
    let pts=0; if(ok===1){ p.streak++; pts=100+speedPts(ms,lim)+Math.min(2,p.streak-1)*10; p.right++; } else if(ok===.5){ p.streak++; pts=50; p.right+=.5; } else p.streak=0;
    p.score+=pts; p.ans[H.n]={ok,pts,ms,given:String(m.given||"").slice(0,40)};
    const live=people(); if(live.every(x=>x.ans[H.n])) setTimeout(()=>{ if(H && H.phase==="q") reveal(); },500);
    renderCount(); saveHost();
  }
  function kick(id){ const p=H.players[id]; if(!p) return; send(id,{type:"kicked"}); delete H.players[id]; H.order=H.order.filter(x=>x!==id); if(!p.bot) H.banned.push(id.split("-")[0]); refresh(); saveHost(); }
  function refresh(){ if(!H) return; if(H.phase==="lobby") renderLobby(); else if(H.phase!=="final"){ renderCount(); renderTrack(); }
    people().forEach(p=>{ if(!p.bot && H.phase==="lobby") send(p.id,{type:"lobby",name:p.name,count:people().length}); }); }

  // ----- test pupils (simulation on the host) -----
  function addBots(k){ const used=new Set(people().map(p=>p.name)); let added=0;
    shuffle(BOTN).forEach(n=>{ if(added>=k || used.has(n) || people().length>=MAXP) return; added++;
      const id="bot"+rnd(1e9); setTimeout(()=>{ if(!H) return; const ch=FIGS[rnd(FIGS.length)];
        const S=(typeof OSLOT!=="undefined"&&OSLOT)||{}, pickW=sl=>{ const l=Object.keys(S).filter(k=>S[k]===sl); return Math.random()<.5&&l.length?l[rnd(l.length)]:""; };   // v1.0.23: test pupils wear outfits too
        H.players[id]={id,name:n,char:ch,wear:safeWear(["neck","hat","face"].map(pickW).filter(Boolean)),rt:["run","car","horse"][rnd(3)],ride:Math.random()<.25?(window.PRIDES||[])[rnd(8)]||"":"",score:0,streak:0,right:0,ans:{},joined:Date.now(),lane:H.order.length%4,bot:true,skill:.45+Math.random()*.5};
        H.order.push(id); if(H.phase==="lobby"){ snd("tap"); renderLobby(); } saveHost(); }, added*140); }); }
  function botsAnswer(){ const q=H.qs[H.n], lim=q.secs*1000;
    people().filter(p=>p.bot).forEach(p=>{ if(Math.random()<.06) return;
      const t=lim*(.18+(1-p.skill)*.5+Math.random()*.35), ok=Math.random()<p.skill?1:(q.kind==="type"&&Math.random()<.4?.5:0);
      const given=ok===1?(q.correct||q.answer):q.opts?shuffle(q.opts.filter(o=>o!==q.correct))[0]:(q.answer||"").slice(0,-1);
      H.bots[p.id]=setTimeout(()=>{ if(H && H.phase==="q") take(p,{n:q.n,ok,ms:t,given}); },Math.min(lim-200,t)); }); }

  // ----- host screens -----
  function frame(title){ const s=hostLay().querySelector(".crsheet"); s.innerHTML=""; s.classList.remove("lob");
    const head=el("div","crhead"); head.append(el("b","crtitle",title));
    if(H){ const c=el("span","crcodepill"); c.append(el("small",null,"Code"),el("b",null,H.code.replace(/(\d{3})(\d{3})/,"$1 $2"))); head.append(c, el("span","crnum")); }
    head.append(el("span","crsp"));
    head.append(btn("crx",H?"Close room":"Back",()=>{ if(!H){ closeLay(hostLay()); show("pick"); return; } v3ask("Close the room?","The race ends for everybody.","Keep it open","Close room",hostClose); }));
    s.appendChild(head); const body=el("div","crbody"); s.appendChild(body); return body; }
  function seg(label,opts,val,on){ const w=el("div","crrow"); w.append(el("span","crlab",label)); const g=el("div","crseg"); g.setAttribute("role","radiogroup"); g.setAttribute("aria-label",label);
    opts.forEach(([v,t])=>{ const b=btn("",t,()=>on(v)); b.setAttribute("role","radio"); b.setAttribute("aria-checked",String(v===val)); g.appendChild(b); }); w.appendChild(g); return w; }
  function renderSetup(){ const c=cfg(), body=frame("Class race"); hostLay().querySelector(".crsheet").classList.add("setup");
    const set=(k,v)=>{ c[k]=v; jset("vs6_crcfg",c); renderSetup(); };
    const card=el("div","crcard"); card.append(el("h2","crh2","Set up the race"));
    card.append(seg("Practise",[["vocab","Vocabulary"],["verbs","Irregular verbs"]],c.topic,v=>set("topic",v)));
    card.append(seg("Choose by",[["unit","Unit"],["pages","Pages"]],c.by,v=>set("by",v)));
    if(c.by==="pages") card.append(pages(c,set));
    else card.append(seg(c.topic==="verbs"?"Verbs up to":"Words from",Object.keys(UNITS).map(u=>[+u,"Unit "+u]),c.unit,v=>set("unit",v)));
    if(c.topic==="verbs") card.append(seg("Verb form",[["past","Simple past"],["pp","3rd form"],["both","Both"]],c.vform,v=>set("vform",v)));
    card.append(seg("Level",[["easy","Easy"],["normal","Normal"],["hard","Hard"]],c.lvl,v=>set("lvl",v)));
    card.append(seg("Questions",[[10,"10"],[15,"15"],[20,"20"]],c.n,v=>set("n",v)));
    card.append(seg("Time per question",[["short","Short"],["normal","Normal"],["long","Long"]],c.time,v=>set("time",v)));
    card.append(seg("Next question",[[false,"I tap"],[true,"By itself"]],!!c.auto,v=>set("auto",v)));
    { const w=el("div","crrow crmaprow"); w.append(el("span","crlab","Map")); const g=el("div","crmaps"); g.setAttribute("role","radiogroup"); g.setAttribute("aria-label","Map"); const now=safeMap(c.map||ownMap());
      Object.entries(MAPS).forEach(([k,t])=>{ const b=btn("crmap",null,()=>set("map",k)); b.setAttribute("role","radio"); b.setAttribute("aria-checked",String(k===now)); const i=el("img"); i.alt=""; i.src=mapScene(k); i.loading="lazy"; b.append(i,el("span",null,t)); g.append(b); }); w.append(g); card.append(w); }
    const pool=c.topic==="verbs"?verbPool(c).length:wordPool(c).length, enough=pool>=Math.min(c.n,8);
    const info=el("p","crinfo",!pool?"No "+(c.topic==="verbs"?"verbs in this form":"words")+" on "+where(c)+". Choose "+(c.by==="pages"?"other pages.":"a later unit."):
      pool+(c.topic==="verbs"?" verbs":" words")+" to choose from ("+where(c)+(c.by==="unit"&&c.topic!=="verbs"?": "+UNITS[c.unit]:"")+")"+(pool<c.n&&enough?" – the race gets "+pool+" questions.":"")+(!enough?" That is not enough for a race.":""));
    if(!enough) info.classList.add("bad");
    card.append(info);
    const go=btn("primary crgo","Open the room",()=>{ hostOpen(); }); go.disabled=!enough; card.append(go);
    body.append(card);
    const note=el("div","crnote"); if(NET===LOCAL) note.append(el("b",null,"Test version: "),el("span",null,"Pupils can only join from another tab in this browser here. On the class website they join from their own iPads. To try it out, open the room and add test pupils."));
    else note.append(el("span",null,"Pupils join on their own iPads (internet needed). “Add test pupils” in the room adds pretend pupils for a try-out."));
    body.append(note);
    body.append(btn("crlink","Lock teacher mode on this iPad",()=>v3ask("Lock teacher mode?","You need your teacher code again to host a class race.","Keep it","Lock",()=>{ try{ localStorage.removeItem("vs6_teacher"); }catch(e){} closeLay(hostLay()); show("pick"); renderJoin(); })));
  }
  // pages from–to with − / + (kept inside the word list's pages)
  function pages(c,set){ const w=el("div","crrow"); w.append(el("span","crlab","Pages")); const r=el("div","crpages");
    const step=(k,lab)=>{ const box=el("div","crpg"), v=el("b",null,String(c[k]));
      const mv=d=>{ const n=Math.max(PMIN,Math.min(PMAX,c[k]+d)); c[k]=n; if(c.from>c.to){ if(k==="from") c.to=n; else c.from=n; } set(k,n); };
      const m=btn("","−",()=>mv(-1)), p=btn("","+",()=>mv(1)); m.setAttribute("aria-label",lab+" −1"); p.setAttribute("aria-label",lab+" +1");
      box.append(el("small",null,lab),m,v,p); return box; };
    r.append(step("from","From"),step("to","to")); w.append(r); return w; }
  // v1.0.31: the waiting room – the code in chalk on a school board, below it the race's own track where every pupil runs in with a name tag.
  // The screen stays when somebody joins or leaves: only the racers and the number change.
  function stage(map){ const d=el("div","ststage"); d.setAttribute("aria-hidden","true"); ["back","track"].forEach(k=>{ const l=el("i",k); l.style.backgroundImage="url(img/"+(MAPS[map]?map:"meadow")+"_"+k+".webp?v=6)"; d.append(l); }); return d; }
  function codeSlots(code,len){ const g=el("span","cjslots"+(len===4?" four":"")); g.setAttribute("aria-hidden","true"); for(let n=0;n<len;n++){ const d=code[n]||"", b=el("i",d?"in":"",d); g.append(b); } return g; }
  function renderLobby(){ const sh=hostLay().querySelector(".crsheet"), old=sh.querySelector(".lobscene");
    if(old && old.dataset.code===H.code && sh.classList.contains("lob")) return lobbyPlayers(sh);
    const body=frame("Class race"); sh.classList.remove("setup"); sh.classList.add("lob");
    const board=el("div","cjboard lobboard"), how=el("div","lobhow"), code=el("div","lobcode");
    how.append(el("b",null,"Together → Class race"),el("span",null,"Use a nickname – not your real name!"));
    const cs=codeSlots(H.code,6); code.append(cs); code.setAttribute("role","img"); code.setAttribute("aria-label","Code "+H.code.split("").join(" "));
    board.append(how,code); body.append(board);
    const sc=el("div","lobscene"); sc.dataset.code=H.code; const cnt=el("div","lobcount"); cnt.setAttribute("role","status"); cnt.append(el("b"),el("span"));
    const wait=el("p","lobwait","Waiting for players"); wait.append(el("i"),el("i"),el("i"));
    sc.append(stage(hostMap()),el("div","lobgrid"),wait); body.append(sc); sh.querySelector(".crtitle").after(cnt);
    const row=el("div","crbtns lobbtns"), chips=el("div","lobchips"); cfgLabel(H.cfg).split(" · ").forEach(t=>chips.append(el("span",null,t)));
    row.append(chips,btn("ghost","Settings",()=>{ v3ask("Change the settings?","The room closes and gets a new code.","Keep the room","Change settings",()=>{ hostClose(); renderSetup(); openLay(hostLay()); }); }),
      btn("ghost","Add test pupils",()=>addBots(25)), btn("primary lobgo","Start the race",startRace));
    body.append(row); lobbyPlayers(sh);
    if(window.ResizeObserver) new ResizeObserver(()=>lobbyFit(sh)).observe(sc);
  }
  function lobbyPlayers(sh){ const g=sh.querySelector(".lobgrid"), L=people(), have=new Map([...g.children].map(b=>[b.dataset.id,b]));
    L.forEach(p=>{ const sig=JSON.stringify([p.name,p.char,p.ride,p.rt,p.wear,!!p.gold]); let b=have.get(p.id); have.delete(p.id);
      if(b && b.dataset.sig===sig) return;
      const fresh=!b; if(fresh){ b=btn("lobp in"); b.dataset.id=p.id; g.append(b); b.style.setProperty("--d",(-Math.random()*1.4).toFixed(2)+"s");
        b.onclick=()=>v3ask("Remove "+p.name+"?","They can’t join this race again.","Keep","Remove",()=>kick(p.id)); }
      b.dataset.sig=sig; b.innerHTML=""; const f=el("span","lobfig"); f.append(pic(p.char,p.ride,p.rt,null,p.wear,p.gold)); b.append(f,el("span","lobtag",p.name)); b.setAttribute("aria-label","Remove "+p.name); });
    have.forEach(b=>b.remove());
    const n=L.length, c=sh.querySelector(".lobcount"), nb=c.querySelector("b"); if(nb.textContent!==String(n)){ nb.textContent=n; c.querySelector("span").textContent=n===1?"player":"players"; c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
    c.hidden=!n; sh.querySelector(".lobwait").hidden=!!n; sh.querySelector(".lobgo").disabled=!n; lobbyFit(sh); renderCount(); }
  // the racers are as big as the number of players allows
  function lobbyFit(sh){ const g=sh.querySelector(".lobgrid"); if(!g) return; const n=g.children.length, W=g.clientWidth, h=g.clientHeight; if(!n||!W||!h) return;
    let best=[0,1,1]; for(let r=1;r<=n;r++){ const c=Math.ceil(n/r), v=Math.min(W/c/1.12,h/r); if(v>best[0]) best=[v,c,r]; }
    const [v,c,r]=best, ch=Math.floor(Math.min(v,h*.7,270)), cw=Math.floor(Math.min(W/c,ch*1.35)), pad=Math.max(0,Math.floor((W-c*cw)/2)-1);
    g.style.setProperty("--ch",ch+"px"); g.style.setProperty("--cw",cw+"px"); g.style.padding="0 "+pad+"px";
    // the lanes reach up to the feet of the row at the back, so nobody stands in the sky
    sh.querySelector(".lobscene .ststage").style.setProperty("--gr",Math.round(Math.max(56,Math.min(86,((r-1)*ch+ch*.3)/h*100+8)))+"%"); }
  function renderCount(){ const e=hostLay().querySelector(".crnum"); if(!e||!H) return; const live=people();
    e.textContent=live.length+(live.length===1?" player":" players");
    const a=hostLay().querySelector(".cranswered"); if(a && H.phase==="q") a.textContent=live.filter(p=>p.ans[H.n]).length+" / "+live.length+" answered"; }
  function startRace(){ if(!people().length) return;
    H.qs=makeQs(H.cfg); H.miss=H.qs.map(()=>0); H.rid=Date.now().toString(36); people().forEach(p=>{ p.score=0; p.streak=0; p.right=0; p.ans={}; });
    H.phase="count"; saveHost(); sendEach(p=>({type:"count",near:nearFor(p)})); raceFrame(); H.board.motion("slow",0); try{ MUSIC.race(); }catch(e){}
    H.lastRank=null; H.lastLead=null; H.shots=[]; { const s0=H.shown&&H.shown[Math.floor(H.shown.length/2)]; setTimeout(()=>{ if(!H||!H.board) return; H.board.cut(s0,1.7); setTimeout(()=>H&&H.board&&H.board.cam(null,1,2.6),400); },60); }
    const box=hostLay().querySelector(".crq"); box.innerHTML=""; const cd=el("div","crcd"); box.append(cd);
    const W=THEMES.run.cd; let k=0;
    (function step(){ if(!H||H.phase!=="count") return; cd.textContent=W[k]; cd.classList.remove("pop"); void cd.offsetWidth; cd.classList.add("pop");
      if(k===2){ snd("beep",true); snd("shot"); setTimeout(()=>pre(0),700); } else { snd("beep",false); k++; setTimeout(step,1000); } })();
  }
  // board during the race: the big track on top, the question card below (controls in its footer)
  function raceFrame(){ const body=frame("Class race"); hostLay().querySelector(".crsheet").classList.remove("setup");
    const arena=el("div","crarena"); body.append(arena);
    H.board=CRBOARD.create(arena,hostMap());
    const lb=el("div","crlive"); lb.setAttribute("aria-label","Ranking"); arena.append(lb);
    body.append(el("div","crq")); H.shown=null; renderTrack(); }
  // v1.0.23: the live ranking next to the track – top 6 with their points; an arrow shows who moved up or down
  function renderLive(){ const lb=hostLay().querySelector(".crlive"); if(!lb||!H) return; const r=ranked(), old=H.lastShown||{};
    lb.innerHTML=""; lb.append(el("b","crlivet","Ranking"));
    const ol=el("ol","crlivel");
    r.slice(0,6).forEach((p,k)=>{ const li=el("li",k===0&&p.score>0?"top":null), o=old[p.id], mv=o==null||!p.score?0:o-k;
      const im=el("img"); im.alt=""; im.src=bust(p.char);
      li.append(el("span","crlr",p.score>0?String(k+1):"·"),im,el("span","crln",p.name),el("span","crlp",p.score>0?p.score.toLocaleString("en"):""));
      if(mv) li.append(el("i",mv>0?"up":"down",mv>0?"▲":"▼"));
      if((p.streak||0)>=FIRE_AT) li.classList.add("fire");
      ol.appendChild(li); });
    lb.append(ol);
    const meCount=r.length>6?el("small","crlmore","+ "+(r.length-6)+" more"):null; if(meCount) lb.append(meCount); }
  // 7 racers on the track: random at the start, then the best 7 after every answer
  const SHOWN=7;
  function pickShown(order){ const live=people(), byId=Object.fromEntries(live.map(p=>[p.id,p]));
    if(!H.shown || order) H.shown=(order||shuffle(live.slice())).slice(0,SHOWN).map(p=>p.id);
    H.shown=H.shown.filter(id=>byId[id]); live.filter(p=>!H.shown.includes(p.id)).slice(0,SHOWN-H.shown.length).forEach(p=>H.shown.push(p.id));
    return H.shown.map(id=>byId[id]); }
  // v1.0.21: 5 right answers in a row set a racer on fire, as in the normal race
  const FIRE_AT=5;
  function renderTrack(rerank){ if(!H || !H.board) return;
    const r=ranked(), show=pickShown(rerank?r:null), best=Math.max(0,...show.map(p=>p.score)), byRank=show.slice().sort((a,b)=>r.indexOf(a)-r.indexOf(b)), used=[0,0,0,0];
    show.forEach(p=>{ if(p.ln!=null && p.onTrack) used[p.ln]++; });
    // depth rows: runners without a ride go to the back row first (only there can Rive draw them without being in front of nearer figures)
    const lane=p=>{ if(CRBOARD.riveRunner(p.ride,p.rt,p.gold) && used[CRBOARD.BACK]<CRBOARD.SLOTS) return CRBOARD.BACK; const front=used.slice(0,CRBOARD.BACK); return front.indexOf(Math.min(...front)); };
    H.board.racers(show.map(p=>{ if(p.ln==null || !p.onTrack){ p.ln=lane(p); used[p.ln]++; }
      // places on the screen follow the ranking (leader in front, one step per place); a big gap in points adds a little distance
      const k=r.indexOf(p), j=byRank.indexOf(p), x=best>0?.8-j*.088-Math.min(.05,(best-p.score)/8000):.12+show.indexOf(p)*.075;
      return {id:p.id,name:p.name,tag:(p.score>0?(k+1)+". ":"")+p.name,char:p.char,ride:p.ride,rt:p.rt,wear:p.wear,gold:!!p.gold,x,ln:p.ln,lead:k===0&&p.score>0,fire:(p.streak||0)>=FIRE_AT}; }));
    people().forEach(p=>{ p.onTrack=show.includes(p); }); renderLive(); }
  // v1.0.23 the director: after an answer the camera goes to the moment of the question – a new leader, somebody
  // who caught fire (5 right in a row), the biggest climb – or else the leader; then back to the whole track.
  // v1.0.30: all moments of a question are collected and one is picked by weight; the kind and the racer of the last shots count
  // much less, so the same picture does not come twice in a row. Now and then the camera just stays on the whole track.
  function moment(){ const r=ranked(), old=H.lastRank, shown=new Set(H.shown||[]), lead=r[0]&&r[0].score>0?r[0]:null, n=H.n, C=[];
    const mem=Object.fromEntries(r.map((p,k)=>[p.id,k])), oldLead=H.lastLead; H.lastRank=mem; H.lastLead=lead&&lead.id;
    if(!lead) return null;
    const one=(...t)=>t[Math.floor(Math.random()*t.length)], vis=p=>p&&shown.has(p.id), A=p=>p.ans[n]||{};
    const add=(w,kind,p,txt,k,z)=>{ if(p===null || vis(p)) C.push({w,kind,id:p?p.id:null,txt,k,z}); };
    if(oldLead && oldLead!==lead.id) add(9,"newlead",lead,one("New leader: "+lead.name+"!",lead.name+" takes over first place!",lead.name+" is in front now!"),"lead");
    else add(oldLead?1:4,"lead",lead,oldLead?one(lead.name+" stays in front",lead.name+" leads by "+(lead.score-((r[1]||{}).score||0))+" points","Who can catch "+lead.name+"?"):lead.name+" takes the lead!","lead");
    r.forEach((p,k)=>{ const o=old?old[p.id]:null, up=o!=null?o-k:0;
      if(p.streak===FIRE_AT) add(7,"fire",p,one(p.name+" is on fire – 5 in a row!",p.name+" is unstoppable – 5 in a row!"),"fire");
      else if(p.streak===8||p.streak===12) add(5,"fire",p,p.name+": "+p.streak+" right in a row!","fire");
      if(up>=2) add(3+Math.min(4,up),"climb",p,one(p.name+" moves up "+up+" places!",p.name+" jumps from "+ord(o+1)+" to "+ord(k+1)+"!"),"up");
      const a=A(p), b=p.ans[n-1]; if(a.fast===1) add(5,"fast",p,one("Fastest answer: "+p.name+", "+(a.ms/1000).toFixed(1)+" seconds!",p.name+" was the quickest this time!"),"up");
      if(a.ok===1 && b && b.ok<1) add(2,"back",p,one(p.name+" is back on track!",p.name+" bounces back!"),"up");
      const q=r[k+1]; if(q && q.score>0 && p.score-q.score<60 && k<4){ if(k===0) add(5,"duel",q,one(q.name+" is right behind "+p.name+"!","Only "+(p.score-q.score)+" points between "+p.name+" and "+q.name+"!"),"up",1.55);
        else add(3,"duel",q,p.name+" and "+q.name+" fight for "+ord(k+1)+" place!","up",1.55); }
      if(k===2 && o!=null && o>2) add(4,"podium",p,p.name+" is in the top three now!","up"); });
    const live=people(), right=live.filter(p=>A(p).ok===1).length;
    if(live.length>2 && right===live.length) add(6,"all",null,one("Everybody got it right!","All right – well done, everyone!"),"up");
    else if(live.length>3 && right>0 && right<=Math.ceil(live.length*.25)) add(5,"hard",null,"A tricky one – only "+right+" got it!","final");
    add(1,"wide",null,"",null);
    const past=H.shots||(H.shots=[]); C.forEach(c=>{ past.slice(-3).forEach((o,k,l)=>{ const age=l.length-k; if(o.kind===c.kind) c.w*=age===1?.04:.4; if(c.id && o.id===c.id) c.w*=age===1?.12:.5; }); });
    let t=Math.random()*C.reduce((a,c)=>a+c.w,0), pick=C[C.length-1]; for(const c of C){ t-=c.w; if(t<=0){ pick=c; break; } }
    past.push({kind:pick.kind,id:pick.id}); if(past.length>6) past.shift(); return pick; }
  // v1.0.30: before every question a paper banner flies in from the right, stays for a moment and leaves to the left –
  // on the board and on every pupil's iPad at the same time
  function fly(lay,n,total){ lay.querySelectorAll(".crfly").forEach(x=>x.remove()); const last=n===total-1;
    const w=el("div","crfly"+(last?" last":"")), b=el("div","crflyb"); w.setAttribute("role","status"); b.append(el("b",null,n===0?"Get ready!":last?"Final question!":"Next question"),el("span",null,n===0?"Question 1 of "+total:last?"Get ready!":"Get ready! · "+(n+1)+" of "+total)); w.append(b); lay.append(w);
    snd("whoosh"); setTimeout(()=>snd("whoosh"),PRE_MS-450); setTimeout(()=>w.remove(),PRE_MS+250); }
  function pre(n){ if(!H) return; clearInterval(H.timer); clearTimeout(H.camT); clearTimeout(H.autoT); clearTimeout(H.preT); H.n=n; H.phase="pre"; saveHost();
    if(!H.board || !H.board.el.isConnected) raceFrame();
    H.board.cam(null,1,.9); const box=hostLay().querySelector(".crq"); if(box) box.classList.add("out");
    sendEach(p=>({type:"pre",n,total:H.qs.length,near:nearFor(p)})); fly(hostLay(),n,H.qs.length);
    H.preT=setTimeout(()=>{ if(H && H.phase==="pre") ask(n); },PRE_MS); }
  // the question card (no sending, no timer)
  function drawQ(n){
    if(!H.board || !H.board.el.isConnected) raceFrame();
    const q=H.qs[n], box=hostLay().querySelector(".crq"), who=people(); box.innerHTML=""; box.classList.remove("shown","out");
    // v1.0.30: the same card as in the normal race and on the pupils' iPads: task chip, a racer with the speech bubble the time
    // runs through, a big clock, and the answers as cards
    const card=qCard(Object.assign({},q,{total:H.qs.length}),who.length?who[n%who.length].char:me), qa=el("div","crqa"), ans=el("div","crans"); qa.append(card,ans); box.append(qa);
    if(q.kind==="mc"){ const g=el("div","opts"+(q.opts.length===2?" two":"")); q.opts.forEach((o,k)=>{ const d=btn("cropt2"); d.disabled=true; d.dataset.k="ABCD"[k]; d.style.setProperty("--i",k); d.append(el("span",null,o),el("em")); g.appendChild(d); }); ans.append(g); }
    else ans.append(tiles(q));
    const foot=el("div","crfoot"); foot.append(el("b","cranswered",""),el("div","crres"),el("div","crctl")); box.append(foot);
    return card;
  }
  // typing questions: one paper tile per letter, the first letter given where the level gives it
  function tiles(q,word){ const w=el("div","crtiles"+(word?" done":"")); const src=word||q.answer||"";
    if(!word && !/_/.test(q.pat||"")){ w.append(el("p","crtype","Type the answer on your iPad"),el("b","crlen",q.pat||"")); return w; }
    if(!word) w.append(el("p","crtype","Type the answer on your iPad"));
    const r=el("div","crtl"); let first=true; src.split(" ").forEach(part=>{ const g=el("span","crtw1"); part.split("").forEach(ch=>{ const L=/[\p{L}\p{N}]/u.test(ch); g.append(el("i",L?"":"p",word||!L?ch:first?ch.toUpperCase():"")); if(L) first=false; }); r.append(g); }); w.append(r); return w; }
  // the time: the colour in the bubble runs out and the clock counts the seconds; red for the last part
  function setTime(card,left,lim){ TIMEFILL(card,left/lim); const ck=card.querySelector(".crclock"); if(ck) ck.style.setProperty("--tl",(left/lim).toFixed(3)); const low=left<Math.max(5000,lim*.3); card.classList.toggle("tlow",low && left>0);
    const c=card.querySelector(".crclock b"), n=String(Math.ceil(left/1000)); if(c && c.textContent!==n){ c.textContent=n; return low; } return false; }
  function ask(n,resume){
    if(!H) return; clearInterval(H.timer); H.n=n; H.phase="q"; const q=H.qs[n];
    if(!resume || !H.qEnd || H.qEnd<Date.now()) H.qEnd=Date.now()+q.secs*1000;
    const card=drawQ(n); H.board.motion("run",n/H.qs.length); H.board.cam(null,1,1);
    clearTimeout(H.camT); H.camT=setTimeout(()=>{ const r=ranked(); if(H && H.board && H.phase==="q" && r[0] && r[0].score>0) H.board.cam(r[0].id,1.12,6); },1600);
    hostLay().querySelector(".crctl").append(btn("ghost","End question",()=>reveal()));
    sendEach(p=>({type:"q",q:publicQ(q,H.qEnd-Date.now()),near:nearFor(p)})); if(!resume) botsAnswer(); else people().filter(p=>p.bot && !p.ans[n]).forEach(p=>{ const ok=Math.random()<p.skill?1:0; take(p,{n,ok,ms:q.secs*600,given:ok?(q.correct||q.answer):q.opts?q.opts.find(o=>o!==q.correct):""}); });
    renderCount(); renderTrack(); saveHost();
    const lim=q.secs*1000; H.timer=setInterval(()=>{ const left=Math.max(0,H.qEnd-Date.now()); if(setTime(card,left,lim) && left>0 && left<=5000) snd("beep",false); if(left<=0) reveal(); },100); setTime(card,Math.max(0,H.qEnd-Date.now()),lim);
  }
  // iteration 33: the pupil's own small track shows them and the racer ahead and behind (first or last: the two next to them)
  function nearFor(p){ const r=ranked(), k=r.indexOf(p), a=Math.max(0,Math.min(r.length-3,k-1));
    return r.slice(a,a+3).map(o=>({id:o.id,name:o.name,char:o.char,ride:o.ride||"",rt:o.rt,wear:o.wear||[],gold:!!o.gold,score:o.score,rank:r.indexOf(o)+1,streak:o.streak||0})); }
  function sendEach(make){ people().filter(p=>!p.bot).forEach(p=>send(p.id,make(p))); }
  function revealFor(p){ const q=H.qs[H.n], a=p.ans[H.n]||{ok:0,pts:0}, r=ranked(); return {type:"reveal",near:nearFor(p),n:H.n,total:H.qs.length,ok:a.ok,pts:a.pts,fast:a.fast||0,score:p.score,rank:r.indexOf(p)+1,of:r.length,streak:p.streak,correct:q.reveal,last:H.n===H.qs.length-1}; }
  function reveal(resume){
    if(!H) return; clearInterval(H.timer); Object.values(H.bots).forEach(clearTimeout); H.bots={};
    const q=H.qs[H.n], live=people();
    if(H.phase==="q"){ live.forEach(p=>{ if(!p.ans[H.n]){ p.ans[H.n]={ok:0,pts:0,given:""}; p.streak=0; } }); fastest(); H.miss[H.n]=live.filter(p=>p.ans[H.n].ok<1).length; }
    H.phase="reveal"; saveHost();
    if(resume || !hostLay().querySelector(".crq .crqc")) drawQ(H.n);
    H.board.motion("run",(H.n+1)/H.qs.length);
    const box=hostLay().querySelector(".crq"), right=live.filter(p=>p.ans[H.n] && p.ans[H.n].ok===1).length;
    const qc=box.querySelector(".crqc"); box.classList.add("shown"); qc.classList.add("tout"); setTime(qc,0,1);
    if(q.kind==="mc"){ const cnt={}; live.forEach(p=>{ const g=p.ans[H.n]&&p.ans[H.n].given; if(g) cnt[g]=(cnt[g]||0)+1; });
      box.querySelectorAll(".cropt2").forEach((d,k)=>{ const o=q.opts[k]; d.classList.toggle("ok",o===q.correct); d.querySelector("em").textContent=cnt[o]||0; }); }
    else { const t=tiles(q,q.answer); box.querySelector(".crtiles").replaceWith(t);
      const wrong={}; live.forEach(p=>{ const a=p.ans[H.n]; if(a && a.ok<1 && a.given) wrong[a.given.toLowerCase()]=(wrong[a.given.toLowerCase()]||0)+1; });
      const top=Object.entries(wrong).sort((a,b)=>b[1]-a[1])[0]; if(top && top[1]>=2) t.append(el("small",null,"Often typed: “"+top[0]+"”")); }
    const res=box.querySelector(".crres"), bar=el("div","crresbar"), bi=el("i"); bar.append(bi); res.append(el("b",null,right+" of "+live.length+" right"),bar);
    { const f=live.find(p=>p.ans[H.n] && p.ans[H.n].fast===1); if(f){ const c=el("span","crfast"); c.append(el("small",null,"Fastest"),el("b",null,f.name),el("i",null,(f.ans[H.n].ms/1000).toFixed(1)+" s")); res.append(c); } }
    setTimeout(()=>{ bi.style.width=(live.length?right/live.length*100:0)+"%"; },60);
    box.querySelector(".cranswered").textContent="";
    live.forEach(p=>{ if(!p.bot) send(p.id,revealFor(p)); });
    clearTimeout(H.camT); H.lastShown=H.lastRank||{};
    renderCount(); setTimeout(()=>{ if(!H||!H.board) return; renderTrack(true); snd("swish");
      const m=moment(); if(!m) return;
      H.camT=setTimeout(()=>{ if(!H||!H.board||H.phase!=="reveal") return; if(m.id) H.board.cam(m.id,m.z||1.6+Math.random()*.3,1.1); if(m.txt) H.board.call(m.txt,2700,m.k); if(m.k==="lead"||m.k==="fire") snd("whoosh");
        H.camT=setTimeout(()=>{ if(H && H.board && H.phase==="reveal") H.board.cam(null,1,1.4); },3000); },650); },350);
    // next question – or the podium after the last one; "Next by itself" goes on after 6 s
    const last=H.n>=H.qs.length-1, ctl=hostLay().querySelector(".crctl"); ctl.innerHTML="";
    const go=()=>{ clearTimeout(H.autoT); if(last) final(); else pre(H.n+1); }, nx=btn("primary",last?"Show the winners":"Next question",go);
    const au=el("label","crauto"), cb=el("input"); cb.type="checkbox"; cb.checked=!!H.auto; au.append(cb,el("span",null,"Next by itself"));
    const arm=()=>{ clearTimeout(H.autoT); if(H.auto) H.autoT=setTimeout(go,6000); };
    cb.onchange=()=>{ H.auto=cb.checked; saveHost(); arm(); };
    ctl.append(au,nx); arm();
  }
  function finalFor(p){ const r=ranked(), q=H.qs.length, wrongW=H.qs.filter(x=>!p.ans[x.n] || p.ans[x.n].ok<1).map(x=>[x.en,x.de]);
    return {type:"final",rid:H.rid,rank:r.indexOf(p)+1,of:r.length,score:p.score,right:p.right,total:q,wrong:wrongW.slice(0,12)}; }
  // the end: the winners come onto the podium one by one (3rd, 2nd, 1st); then the class's tricky words.
  // The pupils get their own result once the winner stands, so the board keeps the surprise.
  function final(){ if(!H) return; clearInterval(H.timer); clearTimeout(H.autoT); clearTimeout(H.camT); H.phase="final"; saveHost();
    const h=H, r=ranked(); try{ MUSIC.stop(); }catch(e){}
    // the podium stands on the race track (same board, no second Rive start-up)
    const keep=H.board && H.board.el.isConnected && H.board, body=frame("Class race");
    if(keep) body.append(keep.el); else H.board=CRBOARD.create(body,hostMap());
    const after=el("div","crafter"); body.append(after);
    H.board.podium(r.slice(0,3).map(p=>({name:p.name,char:p.char,wear:p.wear,gold:p.gold,score:p.score})),()=>{ if(H!==h) return;
      people().forEach(p=>{ if(!p.bot) send(p.id,finalFor(p)); });
      const tw=H.qs.map((q,k)=>[q,H.miss[k]||0]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).slice(0,5), card=el("div","crcard");
      card.append(el("h3",null,"Tricky words of the class"));
      if(!tw.length) card.append(el("p","crempty","Nobody made a mistake – amazing!"));
      else { const ul=el("ul","crtw"); tw.forEach(([q,m])=>{ const li=el("li"); li.append(el("b",null,q.en),el("span",null,q.de),el("em",null,m+" of "+r.length+" wrong")); ul.appendChild(li); }); card.append(ul); }
      const row=el("div","crbtns"); row.append(btn("ghost","Close room",()=>v3ask("Close the room?","The race ends for everybody.","Keep it open","Close room",hostClose)),
        btn("primary","Play again",()=>{ H.phase="lobby"; H.n=-1; H.qs=[]; people().forEach(p=>{ p.score=0; p.streak=0; p.right=0; p.ans={}; p.onTrack=false; }); saveHost(); renderLobby(); people().forEach(p=>{ if(!p.bot) send(p.id,stateFor(p)); }); }));
      after.append(card,row); after.classList.add("on"); });
    renderCount();
  }

  // ================= PUPIL =================
  let P=null;   // my place in a class race (pupil side)
  const playLay=()=>overlay("crp",false);
  // id = this iPad (kept) + this tab: a reload keeps both; a second tab on the same iPad is a second pupil
  const rid36=n=>Array.from({length:n},()=>"abcdefghijkmnpqrstuvwxyz23456789"[rnd(32)]).join("");
  const myId=()=>{ let d=store("vs6_crid"), t=null; if(!d || !/^[a-z0-9]{8,16}$/.test(d)){ d=rid36(10); store("vs6_crid",d); }
    try{ t=sessionStorage.getItem("vs6_crtab"); if(!t){ t=rid36(4); sessionStorage.setItem("vs6_crtab",t); } }catch(e){ t="t0"; }
    return d+"-"+t; };
  // v1.0.23: the pupil's screen looks like the normal race – a close button, the progress through the questions, my place
  function pScreen(prog){ const s=playLay().querySelector(".crsheet"); s.innerHTML="";
    const top=el("div","top crtop"), x=btn("iconbtn","✕",()=>v3ask("Leave the class race?","You can join again with the code.","Stay","Leave",pLeave));
    x.setAttribute("aria-label","Leave the class race");
    const pr=el("div","prog"), pi=el("i"); pr.setAttribute("aria-hidden","true"); pr.append(pi); if(prog!=null && P) P.prog=prog; pi.style.width=((P&&P.prog)||0)*100+"%";
    const rk=el("span","crrank"); if(P && P.rank){ rk.append(el("b",null,ord(P.rank)),el("small",null," of "+P.of)); rk.setAttribute("aria-label","You are "+ord(P.rank)+" of "+P.of); } else rk.append(el("b",null,P?P.name:""));
    top.append(x,pr,rk); s.append(top); const body=el("div","crbody"); s.append(body); return body; }
  // the question as in the normal race: task chip, the own character with a speech bubble (its colour runs down as the time)
  const budPose=(b,pose)=>{ try{ b.innerHTML='<svg viewBox="'+CHARS[me].vb+'" aria-hidden="true">'+window.bustPose(me,pose)+'</svg>'; }catch(e){} };
  function qCard(q,who){ const card=el("div","word crqc"), dir=el("h3","dir"), de=taskHead(dir,q.dir), tu=dir.querySelector(".tku");
    if(tu) tu.textContent="Question "+(q.n+1)+" of "+q.total;
    const ask=el("div","ask"), bud=who?el("img","crbud"):el("span","crbud"); if(who){ bud.alt=""; bud.src=bust(who); } else budPose(bud,"stand");
    const bub=el("div","bubble"), wd=el("b",null,String(q.q)); if(de){ wd.append(" "); wd.append(el("small","qde","("+de+")")); }
    bub.append(el("span","em",q.em||""),wd); const ck=el("div","crclock"); ck.setAttribute("aria-hidden","true"); ck.append(el("b",null,q.secs?String(q.secs):"")); ask.append(bud,bub,ck); card.append(dir,ask); return card; }
  // v1.0.30: one choice of race for the whole game, the latest one counts (the class race used to keep an older one of its own)
  const myRt=()=>safeRt(theme), setRt=v=>{ theme=safeRt(v); store("vs6_theme",theme); try{ applyTheme(); applyChar(); }catch(e){} };
  const myRide=()=>(typeof rideOn==="function"&&rideOn()&&safeRide(EQ.ride))||"";
  const myWear=()=>{ try{ return safeWear(["neck","hat","face"].map(sl=>EQ[sl]).filter(k=>k&&OWN.has("hat:"+k))); }catch(e){ return []; } };
  const myGold=()=>!!(window.GOLDON&&GOLDON());
  function pJoin(code,name,status){
    code=String(code||"").replace(/\D/g,""); name=cleanName(name);
    if(code.length!==6){ status("Enter the 6-digit code from the board."); return; }
    if(!name){ status("Enter a nickname."); return; }
    if(rude(name)){ status("Please choose a different nickname."); return; }
    if(P && P.net) P.net.close();
    const id=myId(), net=NET.open(code,id,pMsg); if(!net){ status("This device can’t join class races."); return; }
    P={code,name,id,net,wait:0,done:{}}; status("Connecting…");
    const hello=()=>net.send({to:"host",type:"join",name,char:me,ride:myRide(),rt:myRt(),wear:myWear(),gold:myGold()});
    hello(); P.hello=hello; store("vs6_crname",name);
    P.wait=setTimeout(()=>{ if(P && !P.in){ net.close(); P=null; status("No class race found with code "+code+". Check the code and try again."); } },NET===LOCAL?3500:20000);
    P.status=status;
  }
  function pLeave(){ if(!P) return; P.net.send({to:"host",type:"leave"}); P.net.close(); clearInterval(P.timer); P=null; jset("vs6_crjoin",null); closeLay(playLay()); show("pick"); }
  function pMsg(m){ if(!P) return;
    if(m.map){ const k=safeMap(m.map); if(P.map!==k){ P.map=k; if(P.board && P.board.el){ P.board.el.remove(); P.board=null; } } }
    if(m.type==="nohost"){ if(P.in) return; m={type:"reject",why:m.why||"nohost"}; }
    if(m.type==="reject"){ clearTimeout(P.wait); const st=P.status; P.net.close(); P=null;
      st(m.why==="offline"?"No connection. Is this iPad online?":m.why==="nohost"?"No class race found with this code. Check the code and try again.":m.why==="removed"?"You were removed from this race.":m.why==="full"?"This race is full.":m.why==="rude"?"Please choose a different nickname.":"Please enter a nickname."); return; }
    if(m.type==="welcome"){ clearTimeout(P.wait); P.in=true; P.name=m.name; jset("vs6_crjoin",{code:P.code,name:P.name,t:Date.now()});
      const hp=document.getElementById("hp-class"); if(hp) hp.hidden=true; openLay(playLay()); try{ MUSIC.stop(); }catch(e){} pMsg(m.state); return; }
    if(!P.in) return;
    if(m.type==="lobby"){ clearInterval(P.timer); P.lobby=true; if(P.looking) return; pWait(); return; }
    if(m.type==="count"){ clearInterval(P.timer); const b=pScreen(); pTrack(b,"count",0); const w=el("div","crwait"); w.append(el("div","crcd pop","Get ready!"),el("p",null,"The first question is coming.")); b.append(w); snd("beep",false); return; }
    if(m.type!=="lobby" && P.looking && window.RACERLOOK_END){ RACERLOOK_END(); }
    if(m.type!=="lobby") P.lobby=P.looking=false;
    if(Array.isArray(m.near)) P.near=m.near.slice(0,3);
    if(m.type==="pre"){ clearInterval(P.timer); const sh=playLay().querySelector(".crsheet"); if(!sh || !sh.querySelector(".crtrk")){ const b=pScreen(m.n/(m.total||1)); pTrack(b,"run",m.n/(m.total||1)); }
      playLay().querySelectorAll(".crqa,.crwait,.crrev").forEach(x=>x.classList.add("out")); fly(playLay(),m.n,m.total); return; }
    if(m.type==="q") return pQuestion(m.q,m.done);
    if(m.type==="reveal") return pReveal(m);
    if(m.type==="final") return pFinal(m);
    if(m.type==="kicked"||m.type==="closed"){ clearInterval(P.timer); P.net.close(); P=null; jset("vs6_crjoin",null); closeLay(playLay()); show("pick"); toast(m.type==="kicked"?"Your teacher removed you from the race.":"The class race has ended."); }
  }
  // waiting in the lobby: the pupil's figure, and a way to change it without leaving the race
  function pWait(){ const b=pScreen(), w=el("div","crwait");
    // v1.0.25: the racer on its own map, like the picture on the race page
    const sc=el("div","crwscene"), mp=P.map||ownMap(); sc.append(stage(mp),fig(me,myRide(),myRt(),myWear(),myGold()));
    w.classList.add("crwait2");
    w.append(sc,el("h2",null,"You’re in, "+P.name+"!"),el("p",null,"Look at the board. The race starts soon."),
      btn("ghost crlookbtn","Change my racer",()=>{ P.looking=true; if(!window.RACERLOOK) return pLook();
        // v1.0.25: the single race's own page (character, race and map), then back to the class race
        const back=()=>{ if(!P) return; P.looking=false; store("vs6_char",me); openLay(playLay()); if(P.hello) P.hello(); pWait(); };
        if(typeof theme!=="undefined" && theme!==myRt()){ theme=myRt(); try{ applyTheme(); }catch(e){} }
        closeLay(playLay()); RACERLOOK(()=>{ back(); show("class"); },back); }));
    b.append(w); }
  // character, race type, ride and outfit – only what this iPad owns; saved like in the main menu and sent to the board at once
  function pLook(){ const b=pScreen(), card=el("div","crcard crlook");
    const tell=()=>{ store("vs6_char",me); saveShop(); try{ applyChar(); }catch(e){} if(P && P.hello) P.hello(); pLook(); };
    card.append(el("h2","crh2","Change my racer"));
    const prev=el("div","crlookprev"); prev.append(fig(me,myRide(),myRt(),myWear(),myGold())); card.append(prev);
    const row=(label,items)=>{ const r=el("div","crrow"); r.append(el("span","crlab",label)); const g=el("div","crpickrow"); items.forEach(x=>g.append(x)); r.append(g); card.append(r); };
    const opt=(on,img,txt,fn,locked)=>{ const o=btn("crpick"+(on?" on":"")+(locked?" locked":""),null,locked?null:fn); o.setAttribute("aria-pressed",String(on)); o.disabled=!!locked;
      if(img){ const i=el("img"); i.alt=""; i.src=img; o.append(i); } o.append(el("span",null,txt)); return o; };
    row("Character",FIGS.map(c=>opt(c===me,bust(c),CHARS[c].name||c,()=>{ me=c; tell(); },!charOwned(c))));
    row("Race",Object.entries(RACES).map(([v,t])=>opt(v===myRt(),null,t,()=>{ setRt(v); tell(); })));
    const rides=SHOP.ride.filter(([id])=>OWN.has("ride:"+id) && safeRide(id));
    if(myRt()==="horse") card.append(el("p","crsmall","In the horse race everybody rides a horse."));
    else row("Ride",[opt(!myRide(),null,"No ride",()=>{ EQ.ride=""; tell(); })].concat(rides.map(([id,name])=>opt(myRide()===id,"img/ride_"+id+"_"+me+".webp",name,()=>{ EQ.ride=id; tell(); }))));
    if(myRt()!=="horse" && !rides.length) card.append(el("p","crsmall","Buy rides in the shop to race with them."));
    // outfit: one item per slot (hat, face, neck), only items this iPad owns – the picture is the item on the own bust, like in the shop
    const itemPic=id=>{ let v=""; try{ HAT_OVR=id; v=`<svg viewBox="23 -30 64 84" aria-hidden="true">${bustSVG(me)}</svg>`; }catch(e){} try{ HAT_OVR=null; }catch(e){} return v; };
    const wopt=(on,id,txt,fn)=>{ const o=opt(on,null,txt,fn); if(id){ const d=el("span","crpickbust"); d.innerHTML=itemPic(id); o.prepend(d); } return o; };
    [["hat","Hat"],["face","Face"],["neck","Neck"]].forEach(([sl,lab])=>{
      const mine=SHOP.hat.filter(([id])=>OSLOT[id]===sl && OWN.has("hat:"+id)); if(!mine.length) return;
      const cur=OWN.has("hat:"+EQ[sl])?EQ[sl]:"";
      row(lab,[wopt(!cur,"","Nothing",()=>{ EQ[sl]=""; tell(); })].concat(mine.map(([id,name])=>wopt(cur===id,id,name,()=>{ EQ[sl]=id; tell(); })))); });
    if(!SHOP.hat.some(([id])=>OWN.has("hat:"+id))) card.append(el("p","crsmall","Buy outfits in the shop to wear them in the race."));
    card.append(btn("primary crlookdone","Done",()=>{ P.looking=false; if(P.lobby) pWait(); }));
    b.append(card); }
  function pQuestion(q,done){ clearInterval(P.timer); P.q=q; if(window.VK){ VK.hide(); VK.hide(); }
    const b=pScreen(q.n/(q.total||1)); pTrack(b,"q",q.n/(q.total||1)); const card=qCard(q), qa=el("div","crqa");
    const ans=el("div","crans"); qa.append(card,ans); b.append(qa);
    setTime(card,q.left==null?q.secs*1000:q.left,q.secs*1000);
    const lim=q.secs*1000, startAt=performance.now()-(lim-q.left);
    if(done || P.done[q.n]){ P.timer=setInterval(()=>{ const l=Math.max(0,lim-(performance.now()-startAt)); setTime(card,l,lim); if(!l) clearInterval(P.timer); },100); return pSent(ans); }
    let sent=false; const go=(ok,given,el2)=>{ if(sent) return; sent=true; if(window.VK) VK.hide(); const ms=Math.round(performance.now()-startAt);
      P.done[q.n]={ok,given}; P.net.send({to:"host",type:"ans",n:q.n,ok,ms,given:String(given||"").slice(0,40)});
      learn(q,ok); if(el2) el2.classList.add("picked"); snd("tap"); setTimeout(()=>pSent(ans),200); };
    if(q.kind==="mc"){ const g=el("div","opts"+(q.opts.length===2?" two":"")); q.opts.forEach((o,k)=>{ const x=btn("",o); x.dataset.k="ABCD"[k]; x.style.setProperty("--i",k); x.onclick=()=>go(o===q.correct?1:0,o,x); g.appendChild(x); }); ans.append(g); }
    else { const box=el("div","crtypebox"); if(q.pat) box.append(el("div","crpat",q.pat)); const inp=el("input"); inp.setAttribute("autocomplete","off"); inp.setAttribute("autocapitalize","none"); inp.setAttribute("autocorrect","off"); inp.spellcheck=false; inp.enterKeyHint="go"; inp.setAttribute("aria-label","Your answer");
      const ck=btn("primary","Send",()=>{ if(!inp.value.trim()){ inp.classList.remove("v4shake"); void inp.offsetWidth; inp.classList.add("v4shake"); inp.focus(); return; } go(typeCheck(q,inp.value),inp.value.trim()); });
      inp.onkeydown=e=>{ if(e.key==="Enter") ck.click(); }; box.append(inp,ck); ans.append(box); if(window.VK) VK.show(inp,()=>ck.click()); setTimeout(()=>{ try{ inp.focus({preventScroll:true}); }catch(e){} },80); }
    P.timer=setInterval(()=>{ const left=Math.max(0,lim-(performance.now()-startAt)); setTime(card,left,lim);
      if(left<=0){ clearInterval(P.timer); if(!sent){ if(window.VK) VK.hide(); ans.querySelectorAll("button,input").forEach(x=>x.disabled=true); ans.append(el("p","crlate","Time’s up!")); } } },100);
  }
  // the pupil's own track (iteration 33): the class race board with three racers – you and your neighbours in the
  // ranking, with names. The camera keeps you at 42 %: a right answer pushes you ahead and the camera catches up, a
  // mistake throws you back for a moment; the others stand by their points ahead of or behind you. Somebody who drops
  // out of your view runs off to their side, somebody new comes in from theirs.
  const ME_X=.42, GAP=1400;
  function pTrack(body,mode,prog,streak){ if(!P || !window.CRBOARD) return;
    if(!P.board || !P.board.el) P.board=CRBOARD.create(body,P.map||ownMap()); else body.prepend(P.board.el);
    body.prepend(P.board.el); P.board.el.classList.add("crmine");
    P.board.motion(mode==="count"?"slow":"run",prog||0);
    const id=myId(), near=(P.near&&P.near.length?P.near:[{id,name:P.name,char:me,ride:myRide(),rt:myRt(),wear:myWear(),gold:myGold(),score:0,rank:1}]);
    const narrow=P.board.el.clientWidth<600, X0=narrow?.5:ME_X, STEP=narrow?.24:.14;   // a phone: more room between the three
    const mine=near.find(o=>o.id===id)||near[0], mx=mode==="push"?X0+.09:mode==="knock"?X0-.06:X0;
    const xs=o=>o===mine?mx:Math.max(.1,Math.min(.9,X0+(mine.rank-o.rank)*STEP+Math.max(-.22,Math.min(.3,(o.score-mine.score)/GAP))));   // one place = a short step, a gap in points adds distance
    let ln=1; const list=near.map(o=>({id:o.id,name:o.name,tag:(o.score>0?o.rank+". ":"")+o.name,char:o.char,ride:o.ride,rt:o.rt,wear:o.wear,gold:o.gold,
      x:xs(o),from:o.rank<mine.rank?1.2:-0.2,ln:o===mine?0:ln++,me:o===mine,lead:o.rank===1&&o.score>0,fire:(o.streak||0)>=5}));
    P.board.racers(list);
    clearTimeout(P.back); if(mode==="push"||mode==="knock") P.back=setTimeout(()=>{ if(P && P.board) P.board.racers(list.map(r=>r.me?Object.assign({},r,{x:X0}):r)); },700);
    // v1.0.23 camera: a right answer zooms in on me for a moment, a wrong one shakes the picture; 5 in a row gets a banner
    const B=P.board; clearTimeout(P.camT); B.el.classList.remove("shake");
    if(mode==="push"){ B.cam(id,1.4,.7); P.camT=setTimeout(()=>{ if(P && P.board===B) B.cam(null,1,1.2); },1700); }
    else { B.cam(null,1,.8); if(mode==="knock"){ void B.el.offsetWidth; B.el.classList.add("shake"); } }
    if(mode==="push" && streak===5) B.call("You’re on fire – 5 in a row!",2400,"fire");
    else if(mode==="push" && streak>=3) B.call(streak+" in a row!",1800,"up"); }
  function learn(q,ok){ try{ const w=q.wi!=null?WORDS[q.wi]:q.vi!=null&&VERBS[q.vi]?{verb:VERBS[q.vi],f:q.f}:null; if(!w) return;
      boxMark(w,ok>=.5,q.kind==="type"); if(!w.verb) trickyMark(w,ok>=.5); }catch(e){} }
  function pSent(ans){ const mine=P && P.q && P.done[P.q.n];
    if(P && P.q && P.q.kind==="mc" && ans.querySelector(".opts")){ ans.classList.add("sent"); ans.querySelectorAll(".opts button").forEach(b=>{ b.disabled=true; if(mine && b.textContent===mine.given) b.classList.add("picked"); }); }
    else { ans.innerHTML=""; if(mine && mine.given) ans.append(el("div","crmytype",mine.given)); }
    const old=ans.querySelector(".crsent"); if(old) old.remove();
    const s=el("p","crsent"); s.append(el("b",null,"Answer sent!"),el("span",null," Wait for the others…")); ans.append(s); }
  function pReveal(m){ clearInterval(P.timer); P.rank=m.rank; P.of=m.of;
    if(P.q && P.q.n===m.n) return pReveal2(m);
    const b=pScreen((m.n+1)/(m.total||1)); pTrack(b,m.ok===1?"push":m.ok?"run":"knock",(m.n+1)/(m.total||1)); const w=el("div","crrev crrev2 "+(m.ok===1?"ok":m.ok?"half":"bad"));
    w.append(el("div","crbadge",m.ok===1?"✓":m.ok?"½":"✕"), el("h2",null,m.ok===1?(m.streak>=3?m.streak+" in a row!":"Correct!"):m.ok?"Almost! Watch the spelling.":(P.done[m.n]?"Not quite":"Time’s up")));
    if(m.ok<1) w.append(el("p","crcorr","Correct: "+m.correct));
    w.append(el("p","crpts","+"+m.pts+" points"), el("p","crplace","You are "+ord(m.rank)+" of "+m.of+" · "+m.score.toLocaleString("en")+" points"));
    w.append(el("p","crnext",m.last?"Last question! Look at the board.":"Look at the board for the next question."));
    b.append(w); snd(m.ok===1?"ok":"bad"); }
  function pReveal2(m){ const q=P.q, mine=P.done[m.n], b=pScreen((m.n+1)/(m.total||1)), ok=m.ok===1, half=m.ok&&!ok;
    pTrack(b,ok?"push":m.ok?"run":"knock",(m.n+1)/(m.total||1),m.streak);
    const card=qCard(q), qa=el("div","crqa"), ans=el("div","crans shown"); card.classList.add(ok?"fok":"fbad","tout"); TIMEFILL(card,0);
    budPose(card.querySelector(".crbud"),ok?"cheer0":half?"shrug":"sad");
    if(q.kind==="mc"){ const g=el("div","opts"+(q.opts.length===2?" two":""));
      q.opts.forEach((o,k)=>{ const x=btn("",o); x.dataset.k="ABCD"[k]; x.disabled=true; if(o===m.correct||o===q.correct) x.classList.add("ok"); else if(mine && mine.given===o) x.classList.add("bad"); g.appendChild(x); }); ans.append(g); }
    else { const t=el("div","crtyperes"); if(mine && mine.given) t.append(el("span",ok?"ok":half?"half":"bad",mine.given)); if(!ok) t.append(el("b",null,m.correct)); ans.append(t); }
    const res=el("div","crres2 "+(ok?"ok":half?"half":"bad")), head=el("div","crr2h");
    head.append(el("span","crbadge",ok?"✓":half?"½":"✕"),el("b",null,ok?(m.streak>=3?m.streak+" in a row!":"Correct!"):half?"Almost! Watch the spelling.":(mine?"Not quite":"Time’s up")));
    if(m.fast) head.append(el("span","crquick",m.fast===1?"Fastest!":ord(m.fast)+" fastest")); res.append(head,el("span","crr2p","+"+m.pts),el("span","crr2r",m.last?"Last question – look at the board!":ord(m.rank)+" of "+m.of));
    qa.append(card,ans,res); b.append(qa); snd(ok?"ok":"bad"); }
  function pFinal(m){ clearInterval(P.timer); P.board=null; const b=pScreen(), w=el("div","crrev final");
    w.append(pic(me,myRide(),myRt(),"crbigfig",myWear(),myGold()), el("h2",null,m.rank===1?"You won the class race!":m.rank<=3?"You came "+ord(m.rank)+" of "+m.of+"!":"You came "+ord(m.rank)+" of "+m.of+"."));
    w.append(el("p","crplace",m.score.toLocaleString("en")+" points · "+m.right+" of "+m.total+" right"));
    const done=jget("vs6_crdone")||[]; let got=0;
    if(!done.includes(m.rid)){ got=addCoins(Math.round(m.right*10)+(PODIUM[m.rank-1]||0)); jset("vs6_crdone",done.concat(m.rid).slice(-20)); jset("vs6_crgot",{rid:m.rid,got}); snd("coins"); }
    else { const g=jget("vs6_crgot"); if(g && g.rid===m.rid) got=+g.got||0; }   // the result is drawn again (app switched, page reloaded): show the coins, do not pay them twice
    if(got) w.append(el("p","crcoins","+"+got+" coins"+(m.rank<=3?" (with "+PODIUM[m.rank-1]+" for the podium)":"")));
    if(m.wrong && m.wrong.length){ w.append(el("p","crsmall","Words to practise again:")); const ul=el("ul","crtw"); m.wrong.forEach(([a,c])=>{ const li=el("li"); li.append(el("b",null,a),el("span",null,c)); ul.appendChild(li); }); w.append(ul); }
    else w.append(el("p","crsmall","No mistakes – perfect!"));
    w.append(btn("primary","Back to Vocab Sprint",pLeave)); b.append(w); if(m.rank<=3){ try{ confetti(40); }catch(e){} } }
  document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible" && P && P.in && P.hello) P.hello(); });

  // ================= home: tile + pop-up =================
  let pop=null;
  // v1.0.30: the pupil's own racer waits at the start with the nickname as its tag (typed live); the code goes on a school board, one chalk box
  // per digit. v1.0.31: the friend race uses the same page (four digits, blue board).
  function joinForm(o){ const f=el("div","crjoin cj2"+(o.blue?" blue":""));
    const sc=el("div","cjscene"); sc.setAttribute("aria-hidden","true"); sc.append(stage(ownMap()));
    ["hare","panda","frog","penguin"].filter(k=>k!==me).slice(0,o.pals||3).forEach((k,n)=>{ const w=el("div","cjpal p"+n); w.append(pic(k,"",myRt(),null,[])); sc.append(w); });
    const mine=el("div","cjme"), tag=el("span","cjtag"); mine.append(tag,pic(me,myRide(),myRt(),null,myWear(),myGold())); sc.append(mine);
    const side=el("div","cjside"), board=el("div","cjboard"); board.append(el("h2",null,o.title));
    const l1=el("label","cjcode"); l1.append(el("span","cjl","Race code")); const slots=codeSlots("",o.len);
    const ci=el("input"); ci.inputMode="numeric"; ci.maxLength=o.len+1; ci.setAttribute("autocomplete","off"); ci.setAttribute("aria-label","Race code"); ci.value=o.code||""; const wrap=el("span","cjwrap"); wrap.append(slots,ci); l1.append(wrap); board.append(l1);
    const l2=el("label","cjname"); l2.append(el("span","cjl","Nickname")); const ni=el("input"); ni.maxLength=12; ni.placeholder="Speedy Fox"; ni.setAttribute("autocomplete","off"); ni.setAttribute("autocorrect","off"); ni.spellcheck=false; ni.value=store("vs6_crname")||""; l2.append(ni,el("small","crhint","Don’t use your real name."));
    const st=el("p","crstatus"); st.setAttribute("role","status");
    const j=btn("primary","Join the race",()=>o.go(ci.value,ni.value,t=>{ st.textContent=t; }));
    const drawCode=()=>{ [...slots.children].forEach((b,n)=>{ const d=ci.value[n]||""; if(b.textContent!==d){ b.textContent=d; b.classList.toggle("in",!!d); } b.classList.toggle("now",n===Math.min(ci.value.length,o.len-1)); }); };
    const drawTag=()=>{ tag.textContent=ni.value.trim()||"?"; };
    ci.oninput=()=>{ const v=ci.value.replace(/\D/g,"").slice(0,o.len); if(ci.value!==v) ci.value=v; st.textContent=""; drawCode(); if(v.length===o.len && !ni.value.trim()) ni.focus(); };
    const toEnd=()=>{ try{ ci.setSelectionRange(ci.value.length,ci.value.length); }catch(e){} }; ci.addEventListener("focus",toEnd); ci.addEventListener("click",toEnd);
    ni.oninput=()=>{ st.textContent=""; drawTag(); if(o.name) o.name(ni.value); };
    ci.onkeydown=ni.onkeydown=e=>{ if(e.key==="Enter") j.click(); };
    drawCode(); drawTag(); side.append(board,l2,j,st); f.append(sc,side); return {f,side,st}; }
  function renderJoin(){ if(!pop) return; const body=pop.querySelector(".hpbody"); body.innerHTML="";
    const last=jget("vs6_crjoin"), recent=last && Date.now()-last.t<ROOMLIFE;
    body.append(joinForm({title:"Class race",len:6,code:recent?last.code:"",go:(c,n,say)=>pJoin(c,n,say)}).f);
    const t=el("div","crteach");
    if(isTeacher()){ const h=jget("vs6_crhost");
      if(h && Date.now()-h.t<ROOMLIFE && h.phase!=="final") t.append(btn("ghost","Continue your class race ("+h.code+")",()=>{ pop.hidden=true; hostOpen(h); }));
      t.append(btn("primary crhostbtn","Host a class race",()=>{ pop.hidden=true; jset("vs6_crhost",null); H=null; renderSetup(); openLay(hostLay()); })); }
    else { const more=btn("crlink","I’m the teacher",()=>{ more.hidden=true; box.hidden=false; ti.focus(); });
      const box=el("div","crunlock"); box.hidden=true; const ti=el("input"); ti.placeholder="Teacher code"; ti.setAttribute("autocomplete","off"); ti.setAttribute("autocapitalize","characters"); ti.setAttribute("aria-label","Teacher code"); ti.spellcheck=false;
      const msg=el("p","crstatus"); const ub=btn("ghost","Unlock",()=>{ if(teacherCode(ti.value)){ store("vs6_teacher","1"); renderJoin(); toast("Teacher mode unlocked on this iPad"); } else msg.textContent="This is not the teacher code."; });
      ti.onkeydown=e=>{ if(e.key==="Enter") ub.click(); };
      box.append(el("p","crsmall","Enter your teacher code (your save code with all items). Your coins and items stay as they are."),ti,ub,msg); t.append(more,box); }
    body.append(t); }
  function openPop(){ renderJoin(); pop.hidden=false; const c=pop.querySelector(".crjoin input"); if(c && !COARSE) c.focus(); }
  const strip=document.querySelector(".hstrip");
  if(strip && window.makePopup){
    pop=makePopup("hp-class","ic_trophy","Class race");
    const tile=btn("crtile"); tile.dataset.p="class"; tile.innerHTML='<img src="img/ic_trophy.webp" alt=""><span><b>Class race</b><small>Join with a code</small></span>';
    tile.onclick=openPop;
    strip.appendChild(tile);
  }
  window.CLASSRACE={ MAPS, joinForm, stage, codeSlots, host:()=>H, pupil:()=>P, open:openPop, hostOpen, addBots, makeQs, NET, cleanName, rude, safeWear, safeChar, bust, keepAwake };
}catch(e){ console.log("class race",e); } })();

/* ==== js/99-menu-flow.js ==== */
// ===== menu flow: one tap back into the last practice, "Play again" starts at once, practise the missed words,
// the vocab test has its own page, and pages hand over to each other in one movement (View Transitions). =====
(function(){ try{
  const $=id=>document.getElementById(id), root=document.documentElement;
  const calm=()=>document.body.classList.contains("focus")||matchMedia("(prefers-reduced-motion:reduce)").matches;
  const now=()=>(document.querySelector("main > section:not(.hidden)")||{}).id;

  // ---------- 1) page changes: the race picture travels along, the contents slide, the paper stays ----------
  // Browsers without View Transitions (iPadOS before 18) keep the sheet slide from js "v09 transitions".
  let vt=null;
  window.flow=function(fn,back){
    if(!document.startViewTransition || calm() || document.hidden) return fn();
    root.classList.add("vt"); root.classList.toggle("vt-back",!!back); window.VTON=true;
    const t=vt=document.startViewTransition(()=>{ try{ fn(); }catch(e){ console.error("flow",e); } });
    const end=()=>{ if(vt!==t) return; vt=null; window.VTON=false; root.classList.remove("vt","vt-back"); };
    t.ready.catch(()=>{}); t.updateCallbackDone.catch(()=>{}); t.finished.then(end,end); };
  const wrap=(id,back,before)=>{ const b=$(id), f=b&&b.onclick; if(!f) return; b.onclick=function(e){ if(before) before(); window.flow(()=>f.call(b,e),back); }; };
  const voice=()=>{ if(topic==="listen") try{ primeSpeech(); }catch(e){} };   // speech must be unlocked inside the tap itself

  // ---------- 2) start again, practise what went wrong ----------
  let PR=null, again=()=>start(false);
  const tw0=trickyWords; trickyWords=function(){ return PR?PR.slice():tw0.apply(this,arguments); };
  const vs0=verbSel; verbSel=function(){ return PR?PR.slice():vs0.apply(this,arguments); };
  const go=fn=>{ voice(); window.flow(()=>{ renderShelf(); pickFox(); trackMode(null); fn(); if(now()!=="play") show(topic==="test"?"tset":"start"); }); };
  const plain=tr=>{ window.PRACT=false; again=()=>plain(tr && trickyWords().length>0); start(tr); };
  $("go").onclick=()=>plain(false); $("tricky").onclick=()=>plain(true);
  $("again").onclick=()=>go(()=>again());
  $("change").onclick=()=>window.flow(()=>{ renderShelf(); pickFox(); trackMode(null); show(topic==="test"?"tset":"start"); },true);
  const MIN=8;   // a race with two or three words is over before it starts: fill up with other words that need practice
  const fill=(list,more,key)=>{ const seen=new Set(list.map(key)); for(const w of more){ if(list.length>=MIN) break; if(!seen.has(key(w))){ seen.add(key(w)); list.push(w); } } return list; };
  const todo=()=>{ const en=new Set((retried ? still.map(a=>a[0]).concat((window.MISS_REST||[]).map(w=>w.en)) : wrong.map(a=>a[0]))); return missed.concat(window.MISS_REST||[]).filter((w,k,a)=>en.has(w.en) && a.indexOf(w)===k); };
  function practise(ws){ const verbs=!!ws[0].verb; let list;
    if(verbs){ const seen=[]; ws.forEach(w=>{ if(!seen.includes(w.verb)) seen.push(w.verb); }); list=fill(seen,shuffle(vs0()||[]),v=>v.inf); }
    else { const S=selection(); list=fill(ws.slice(),tw0().concat(S?shuffle(S.cur):[]),tkey); }
    PR=list; window.PRACT=true; try{ start(!verbs); }finally{ PR=null; } }
  $("practm").onclick=()=>{ const ws=todo(); if(ws.length) go(()=>{ again=()=>plain(false); practise(ws); }); };
  const se=showEnd; showEnd=function(){ const r=se.apply(this,arguments); try{ const n=todo().length; $("practm").hidden=!n; $("practm").textContent=n===1?"Practise this word":"Practise these words"; $("end").classList.toggle("allok",!todo().length); }catch(e){ $("practm").hidden=true; } return r; };

  // ---------- 3) home: one tap back into the last practice (in the race chosen on the picture) ----------
  const TOPN={vocab:"Vocabulary",verbs:"Irregular verbs",listen:"Listen & spell"}, KEYS=Object.keys(LV);
  const last=()=>{ try{ const o=JSON.parse(store("vs6_last")||"null"); return o && TOPN[o.p] && LV[o.l] && o.pg>=201 && o.pg<=231 ? o : null; }catch(e){ return null; } };
  const unitOf=pg=>Math.max(...WORDS.filter(w=>w.vp<=pg).map(w=>w.b));
  const wrapEl=document.querySelector("#pick .rcwrap"), cb=document.createElement("button");
  cb.type="button"; cb.id="contgo"; cb.hidden=true;
  cb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.3 0-1.7L9.6 4.3C8.9 3.9 8 4.4 8 5.2z" fill="currentColor"/></svg><span><b>Continue</b><small></small></span>';
  if(wrapEl) wrapEl.appendChild(cb);
  const contUpd=()=>{ const o=last(); cb.hidden=!o; if(o) cb.querySelector("small").textContent=TOPN[o.p]+" · "+(o.p==="verbs"?(VFORMS[o.vf]||VFORMS[vform]).name:"Unit "+unitOf(o.pg))+" · "+LV[o.l].name; };
  cb.onclick=()=>{ const o=last(); if(!o) return; if(o.p==="listen") try{ primeSpeech(); }catch(e){}
    window.flow(()=>{ topic=o.p; store("vs6_topic",topic);
      if(o.p==="verbs" && VFORMS[o.vf]){ const b=[...document.querySelectorAll("#vforms button")][Object.keys(VFORMS).indexOf(o.vf)]; if(b) b.click(); }
      const lb=[...document.querySelectorAll("#levels button")][KEYS.indexOf(o.l)]; if(lb) lb.click();
      const pi=$("page"); pi.value=o.pg; pi.dispatchEvent(new Event("input",{bubbles:true})); applyTopic();
      if($("go").disabled) show("start"); else { plain(false); if(now()!=="play") show("start"); } }); };
  const sh=show; show=function(id){ const r=sh.apply(this,arguments); if(id==="pick") contUpd(); return r; };
  contUpd();

  // ---------- 4) the same movement on every way through the menus ----------
  $("tsback").onclick=()=>show("pick");
  const ut=updTestPick; updTestPick=function(){ const r=ut.apply(this,arguments), b=$("tstart"); b.textContent=!b.disabled?"Start the test":(tFrom||tTo)?"Choose other pages":"Choose a unit first"; return r; }; updTestPick();
  $("doquit").addEventListener("click",()=>{ if(topic==="test") show("tset"); });
  ["back","again2","tsback","tback","shback","doquit"].forEach(id=>wrap(id,true));
  ["tstart","tagain"].forEach(id=>wrap(id,false));
  ["go","tricky"].forEach(id=>wrap(id,false,voice));
  wrap("tpract",false);
  document.querySelectorAll(".coinpill").forEach(p=>{ const f=p.onclick; if(f) p.onclick=e=>{ if(now()==="shop") return; window.flow(()=>f.call(p,e)); }; });
}catch(e){ console.log("menu flow",e); } })();

/* ==== js/100-race-ready.js ==== */
// ===== v1.0.33: the countdown waits until the track and the figures are there (normally at once; at most 5 seconds). v1.0.44: 2 of them for how everybody pushes off =====
(function(){ try{
  const $=id=>document.getElementById(id), MAX=5000;
  function ready(done){ const B=document.body, id=runId, t0=performance.now(); if(B.classList.contains("th-horse") || !window.RVREADY || RVREADY(2) || !window.RVLOAD) return done();
    B.classList.add("rvintro"); RVLOAD();
    (function step(){ const left=id!==runId || $("play").classList.contains("hidden"), t=performance.now()-t0, ok=RVREADY(t<2000?2:1); if(!left && !ok && t<MAX) return void setTimeout(step,60);
      B.classList.remove("rvintro"); if(!left) done(); })(); }
  const cd=countdown; countdown=function(done){ const a=arguments; setKb(false); sheetClose(); cancelAnimationFrame(raf); $("card").hidden=true; $("msg").textContent=""; $("ans").innerHTML=""; trackMode("ready");
    ready(()=>cd.apply(this,a)); };
}catch(e){ console.log("race ready",e); } })();

/* ==== js/101-animal-rides.js ==== */
// ===== v0.10.5: animal rides Unicorn, Turtle, Snail – paper pictures with two motion poses, like the horse.
// img/ride_<id>_<figure>.webp = pose A, ..._b.webp = pose B (same frame). In the race both pictures sit in the player's
// slot and swap (css/54); the unicorn gallops, the turtle plods, the snail crawls. Shop preview, unit runner and the
// class race board use the same pictures (js/32, js/90, js/99-class-race-board). v0.10.6: rainbow trail for the unicorn.
// v0.10.8: Baby elephant. =====
window.ANIRIDES={unicorn:1,turtle:1,snail:1,elephant:1};
(function(){ try{
  Object.keys(ANIRIDES).forEach(id=>{ if(!PRIDES.includes(id)) PRIDES.push(id); });
  // v0.10.8: Baby elephant (new ride, 5,000 coins, after the Unicycle); its save-code slot is the old Headphones slot (js/08)
  if(!SHOP.ride.some(r=>r[0]==="elephant")){ const k=SHOP.ride.findIndex(r=>r[0]==="unicycle"); SHOP.ride.splice(k<0?SHOP.ride.length:k+1,0,["elephant","Baby elephant",5000]); }
  function put(){ try{ const el=document.getElementById("runner"); if(!el) return;
      const on=!!(window.prideOn&&prideOn()&&ANIRIDES[EQ.ride]);
      document.body.classList.toggle("pani",on);
      // v0.10.9: seated paper vehicles get bigger pictures (css/54); on these four the figure stands
      // v0.10.10: new Magic broom picture (riding pose, no lever) – for now only the fox has it
      document.body.classList.toggle("pbroom",!!(window.prideOn&&prideOn()&&EQ.ride==="broom"&&me==="fox"));
      document.body.classList.toggle("pseat",!!(window.prideOn&&prideOn()&&!ANIRIDES[EQ.ride]&&!["skate","hover","carpet"].includes(EQ.ride)));
      Object.keys(ANIRIDES).forEach(id=>document.body.classList.toggle("pani-"+id,on&&EQ.ride===id));
      ["skate","hover","carpet","broom"].forEach(id=>document.body.classList.toggle("pr-"+id,!!(window.prideOn&&prideOn()&&EQ.ride===id)));   // v0.10.17: standing rides
      let b=el.querySelector("img.prideb");
      if(!on){ if(b) b.remove(); el.querySelectorAll(".unirb,.unihorn").forEach(x=>x.remove()); return; }
      if(!b){ b=document.createElement("img"); b.className="prideb"; b.alt=""; b.decoding="async"; el.appendChild(b); }
      // the unicorn gets a rainbow trail and a twinkling horn (css/55)
      const uni=EQ.ride==="unicorn"; let rb=el.querySelector(".unirb"), hn=el.querySelector(".unihorn");
      if(uni&&!rb){ rb=document.createElement("span"); rb.className="unirb"; rb.setAttribute("aria-hidden","true"); rb.append(document.createElement("i")); el.appendChild(rb);
        hn=document.createElement("span"); hn.className="unihorn"; hn.setAttribute("aria-hidden","true"); el.appendChild(hn); }
      if(!uni){ if(rb) rb.remove(); if(hn) hn.remove(); }
      const src=NEWFOX.mine("ride_"+EQ.ride+"_"+me+"_b"); if(b.getAttribute("src")!==src && b.getAttribute("data-osrc")!==src){ b.removeAttribute("data-osrc"); b.setAttribute("src",src); }
    }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); put(); return r; };
  new MutationObserver(put).observe(document.body,{attributes:true,attributeFilter:["class"]});
  put();
}catch(e){ console.log("v0.10.5 animal rides",e); } })();

/* ==== js/101-design-pass.js ==== */
// ===== design pass: the test page shows its words and the last marks, the daily bonus sits in the page instead of covering it,
// the shop shows "how far am I" as a bar =====
(function(){ try{
  const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  // ---------- 1) vocab test: the words of the chosen pages, and the last marks on the note ----------
  const HK="vs6_testlog", log=()=>{ try{ const L=JSON.parse(store(HK)||"[]"); return Array.isArray(L)?L:[]; }catch(e){ return []; } };
  const peek=document.createElement("div"); peek.className="tpeek"; peek.id="tpeek"; $("testpick").appendChild(peek);
  const marks=document.createElement("div"); marks.className="tmarks"; marks.hidden=true; document.querySelector("#tset .tnote").appendChild(marks);
  const drawPeek=()=>{ const R=tRange(), P=testPool(), ok=P&&P.length>=10; peek.classList.toggle("empty",!ok);
    if(!ok){ peek.innerHTML='<p>Choose a unit or type your pages. The words for your test show up here, so you can look at them once more.</p>'; return; }
    const pg=R[0]===R[1]?"page "+R[0]:"pages "+R[0]+"–"+R[1];
    peek.innerHTML='<div class="tph"><b>'+P.length+' words on '+pg+'</b><span>10 of them are in your test.</span></div><ul tabindex="0" aria-label="Words on '+pg+'">'+P.map(w=>'<li><b>'+esc(disp(w.en))+'</b><span>'+esc(w.de)+'</span></li>').join("")+'</ul>'; };
  const drawMarks=()=>{ const L=log().slice(-4).reverse(); marks.hidden=!L.length;
    marks.innerHTML=L.length?'<b>Your last tests</b><div>'+L.map(x=>'<span class="g'+(parseInt(x.g)||6)+'"><b>'+esc(x.g)+'</b><small>p. '+(x.a===x.b?x.a:x.a+"–"+x.b)+'</small></span>').join("")+'</div>':""; };
  const up=updTestPick; updTestPick=function(){ const r=up.apply(this,arguments); drawPeek(); return r; }; drawPeek(); drawMarks();
  const hi=handIn; handIn=function(){ const open=T&&!T.done, R=tRange(), r=hi.apply(this,arguments);
    try{ if(open && T.done && R){ const L=log(); L.push({g:$("tgrade").textContent,a:R[0],b:R[1],ts:Date.now()}); store(HK,JSON.stringify(L.slice(-8))); drawMarks(); } }catch(e){} return r; };
  // ---------- 2) first round of the day: the line on the result page is the prize ticket, nothing covers the page ----------
  let gt=0;
  giftPop=function(db,delay){ clearTimeout(gt); const find=()=>[document.querySelector("#coinsgot .daily"),$("tcoins")].find(e=>e&&e.getClientRects().length);
    gt=setTimeout(()=>{ renderDays(); const el=find(); if(!el || document.body.classList.contains("focus")) return;
      el.classList.remove("giftin"); void el.offsetWidth; el.classList.add("giftin"); try{ sfx.medal(); }catch(e){} },Math.min(delay||0,1500)); };
  // ---------- 3) shop: a bar instead of "1,379 more coins needed" under every item ----------
  const rs=renderShop; renderShop=function(){ const r=rs.apply(this,arguments); const g=$("shopgrid"); g.dataset.tab=shopTab;
    g.querySelectorAll(".need").forEach(n=>{ const miss=+n.textContent.replace(/[^0-9]/g,""); if(!miss) return; const pc=Math.floor(COINS/(COINS+miss)*100);
      n.setAttribute("role","img"); n.setAttribute("aria-label",miss.toLocaleString("en")+" more coins needed"); n.innerHTML='<i style="width:'+pc+'%"></i>'; });
    return r; };
}catch(e){ console.log("design pass",e); } })();

/* ==== js/102-ride-fx.js ==== */
// ===== v0.10.11: special streak effects for Magic broom, Flying carpet, UFO and Rocket (css/56).
// They only show while the streak burns (.trk.fire). The effect box .rfx gets the size and place of the ride picture. =====
(function(){ try{
  const FX={broom:{x:6,b:30,parts:["tr"],front:["tw"]}, carpet:{x:9,b:14,parts:["tr"],front:["tw"]},
            ufo:{x:4,b:24,parts:["beam","tr"],front:["tw"]}};   // v0.10.12: UFO without the light row. v1.0.42: the rocket's flame is part of its picture (js/30b)
  function box(){ try{ const el=document.getElementById("runner"), s=el&&el.nfc&&NEWFOX.spot(el.nfc); if(!s) return; const W=el.clientWidth/100, H=el.clientHeight/100;
      el.querySelectorAll(".rfx,.unirb,.unihorn").forEach(fx=>{ const u=!fx.classList.contains("rfx"); fx.style.left=(s.left+(u?s.width/2:0))/W+"%";   /* rainbow and horn are centred with translateX(-50%) */
        fx.style.top=s.top/H+"%"; fx.style.width=s.width/W+"%"; fx.style.height=s.height/H+"%"; if(u) fx.style.bottom="auto"; fx.style.setProperty("--w",s.width+"px"); }); }catch(e){} }
  window.addEventListener("nfride",box);
  function put(){ try{ const el=document.getElementById("runner"); if(!el) return;
      const id=(window.prideOn&&prideOn())?EQ.ride:"", c=FX[id];
      document.body.classList.toggle("pfx",!!c); document.body.classList.toggle("pfx-rocket",id==="rocket"); Object.keys(FX).forEach(k=>document.body.classList.toggle("pfx-"+k,k===id&&!!c));
      const fx=el.querySelector(".rfx");
      if(!c){ el.querySelectorAll(".rfx").forEach(x=>x.remove()); box(); return; }
      if(!fx||fx.dataset.id!==id){ el.querySelectorAll(".rfx").forEach(x=>x.remove());
        [[c.parts,"rfx"],[c.front||[],"rfx front"]].forEach(([parts,cls])=>{ if(!parts.length) return;
          const f=document.createElement("span"); f.className=cls; f.dataset.id=id; f.setAttribute("aria-hidden","true");
          parts.forEach(p=>{ const i=document.createElement("i"); i.className=p; f.appendChild(i); });
          f.style.setProperty("--fx-x",c.x+"%"); f.style.setProperty("--fx-b",c.b+"%"); el.appendChild(f); });
      }
      box(); }catch(e){} }
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); put(); return r; };
  new MutationObserver(put).observe(document.body,{attributes:true,attributeFilter:["class"]});
  window.addEventListener("resize",box);
  const t=document.getElementById("trk"); if(t) new MutationObserver(box).observe(t,{attributes:true,attributeFilter:["class"]});
  put();
}catch(e){ console.log("v0.10.11 ride fx",e); } })();

/* ==== js/102-tab-bar.js ==== */
// ===== iteration 13: a bar at the bottom of the main pages (Race, Practice, Me, Shop, Class; Me since iteration 18).
// Race = the home page with the race kinds, Practice = a new page with My words, the vocab test, the daily bonus and
// the quests (the tiles are moved there from the home page and keep their own handlers), Shop = the shop,
// Class = the class race pop-up. The bar only shows on these pages; setup, race, test and result have none. =====
(function(){ try{
  const $=id=>document.getElementById(id), main=document.querySelector("main"), pick=$("pick");
  const strip=document.querySelector("#pick .hstrip"), topics=$("topics");
  if(!main||!pick||!strip||!topics) return;
  const vis=()=>(document.querySelector("main > section:not(.hidden)")||{}).id;
  const go=(fn,back)=>window.flow?window.flow(fn,back):fn();

  // ---- the Practice page ----
  const sec=document.createElement("section"); sec.id="prac"; sec.className="hidden"; sec.setAttribute("aria-labelledby","prach");
  const head=document.createElement("div"); head.className="headrow prhead";
  const h=document.createElement("h1"); h.id="prach"; h.textContent="Practice"; head.appendChild(h);
  const coin=document.querySelector("#pick .coinpill"), gear=$("gearbtn");
  if(coin){ const c=coin.cloneNode(true); c.onclick=()=>openShop(); head.appendChild(c); }
  if(gear){ const g=gear.cloneNode(true); g.removeAttribute("id"); g.onclick=()=>gear.click(); head.appendChild(g); }
  const sub=document.createElement("p"); sub.className="prsub"; sub.textContent="Words that still need work, your vocab test, the daily bonus and this week’s quests.";
  const grid=document.createElement("div"); grid.className="hstrip prgrid";
  sec.append(head,sub,grid);
  const end=$("end"); main.insertBefore(sec,end);
  const test=topics.querySelector('[data-p="test"]');
  const mw=strip.querySelector(".mwtile"), day=strip.querySelector('[data-p="day"]'), quest=strip.querySelector('[data-p="quest"]');
  [mw,test,day,quest].forEach(b=>{ if(!b) return; b.removeAttribute("role"); b.removeAttribute("aria-checked"); b.classList.add("prcard"); grid.appendChild(b); });
  if(test){ const ic=test.querySelector("img, span[aria-hidden]"); if(ic && ic.tagName!=="IMG"){ const im=document.createElement("img"); im.src="img/ic_test.webp"; im.alt=""; ic.replaceWith(im); }
    const tb=test.querySelector("b"), ts=test.querySelector("small"); if(tb&&ts&&tb.parentNode===test){ const w=document.createElement("span"); tb.before(w); w.append(tb,ts); }
    // outside #topics the tile no longer gets that group's "open the page" step, so it opens the test page itself
    test.addEventListener("click",()=>setTimeout(()=>go(()=>show("tset")),0)); }
  const cls=strip.querySelector(".crtile"); if(cls) cls.hidden=true;   // the Class tab opens the same pop-up
  strip.classList.add("emptied");
  topics.classList.add("three");

  // ---- the bar ----
  // v1.0.7: one line-icon set for the bar: same size, same stroke, the colour follows the button (green when chosen)
  const tbi=p=>'<svg class="tbi" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
  const ICO={
    race:tbi('<path d="M6 21V4"/><path d="M6 4.5h11.5l-2.6 4.2 2.6 4.3H6"/>'),
    prac:tbi('<rect x="3.5" y="6.5" width="12" height="15" rx="2.2"/><path d="M8.5 3.5h9.8a2.2 2.2 0 0 1 2.2 2.2v12.3"/><path d="M7 11.5h5M7 15h5"/>'),
    me:tbi('<circle cx="12" cy="8.2" r="4"/><path d="M4.5 20.5c.8-4 3.8-6.3 7.5-6.3s6.7 2.3 7.5 6.3"/>'),
    shop:tbi('<path d="M5 8h14l-1.1 12.1a1.6 1.6 0 0 1-1.6 1.4H7.7a1.6 1.6 0 0 1-1.6-1.4z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>'),
    cls:tbi('<path d="M7.5 3.5h9v6a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5.5H4.5v1.3A3.2 3.2 0 0 0 7.7 10M16.5 5.5h3v1.3a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 14v3.5M8.5 20.5h7M9.5 20.5l.5-3h4l.5 3"/>')};
  const bar=document.createElement("nav"); bar.id="tabbar"; bar.setAttribute("aria-label","Main menu");
  const T=[["race",ICO.race,"Race"],["prac",ICO.prac,"Practice"],["me",ICO.me,"Me"],["shop",ICO.shop,"Shop"]];
  if(window.CLASSRACE && CLASSRACE.open) T.push(["class",ICO.cls,"Class"]);
  T.forEach(([k,ic,l])=>{ const b=document.createElement("button"); b.type="button"; b.dataset.tab=k; b.innerHTML=ic+'<span class="tbl">'+l+'</span>'; bar.appendChild(b); });
  document.body.appendChild(bar);
  const btn=k=>bar.querySelector(`[data-tab="${k}"]`);
  // a tab change slides the whole page; the race picture does not fly on its own layer (it covered other things, iteration 18)
  const order=["race","prac","me","shop"], cur=()=>({pick:"race",start:"race",end:"race",prac:"prac",locker:"me",shop:"shop"})[vis()];
  const tgo=(k,fn)=>{ const root=document.documentElement; root.classList.add("vt-tab"); go(fn,order.indexOf(k)<order.indexOf(cur()));
    clearTimeout(tgo.t); tgo.t=setTimeout(()=>root.classList.remove("vt-tab"),900); };
  btn("race").onclick=()=>{ if(vis()==="pick"){ window.scrollTo({top:0,behavior:"smooth"}); return; } tgo("race",()=>show("pick")); };
  btn("prac").onclick=()=>{ if(vis()==="prac") return; tgo("prac",()=>show("prac")); };
  btn("shop").onclick=()=>{ if(vis()==="shop") return; tgo("shop",()=>openShop()); };
  btn("me").onclick=()=>{ if(vis()==="locker") return; tgo("me",()=>show("locker")); };   // the page itself is js/107
  if(btn("class")) btn("class").onclick=()=>CLASSRACE.open();

  function sync(){ const id=vis(), on=["pick","start","end","prac","locker","shop"].includes(id);   // the race setup (iteration 18) and the result page (iteration 21) show the bar too
    document.body.classList.toggle("tabs",on);
    bar.querySelectorAll("button").forEach(b=>{ const cur=(b.dataset.tab==="race"&&(id==="pick"||id==="start"||id==="end"))||(b.dataset.tab==="me"&&id==="locker")||b.dataset.tab===id; if(cur) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); });
  }
  // the vocab test now lives on Practice: its back buttons lead there instead of the home page
  const sh=show; show=function(id){ if(id==="pick" && ["tset","test"].includes(vis()) && topic==="test") id="prac";
    const r=sh.call(this,id); sec.classList.toggle("hidden",id!=="prac"); if(id==="prac"){ try{ renderQuests(); }catch(e){} window.scrollTo(0,0); } sync(); return r; };
  const os=openShop; openShop=function(){ const from=vis(); const r=os.apply(this,arguments); if(from==="prac") shopFrom="prac"; sync(); return r; };
  sync();
}catch(e){ console.log("tab bar",e); } })();

/* ==== js/105-result-quests.js ==== */
// UI point 6: the result page shows this week's quests under the race numbers: what this race moved forward,
// and a finished quest with its coins. The coin line then counts the quest coins too
// (before, they only came in later as a toast, so the shop showed more coins than the result page).
(function(){
  const col=document.querySelector("#end .ecol-b"); if(!col || typeof showEnd!=="function") return;
  const box=document.createElement("div"); box.className="endq"; box.hidden=true; col.appendChild(box);
  const se=showEnd;
  showEnd=function(){
    let before=null; try{ const Q=quests(); before={prog:{...Q.prog}, done:[...Q.done]}; }catch(e){}
    const r=se.apply(this,arguments);
    try{
      const Q=quests(); if(!before){ box.hidden=true; return r; }
      let gotQ=0; box.innerHTML='<h3><img src="img/ic_map.webp" alt=""> This week’s quests</h3>';
      Q.ids.forEach(id=>{ const q=QUESTS[id]; if(!q) return;
        const p=Math.min(q.n,Q.prog[id]||0), was=Math.min(q.n,before.prog[id]||0), done=Q.done.includes(id), now=done && !before.done.includes(id);
        if(now) gotQ+=q.r;
        const row=document.createElement("div"); row.className="eq"+(done?" done":"")+(p>was?" up":"")+(now?" now":"");
        const t=document.createElement("span"); t.className="eqt"; t.textContent=q.t;
        const bar=document.createElement("i"); const fill=document.createElement("b"); fill.style.width=Math.round(p/q.n*100)+"%"; fill.dataset.was=Math.round(was/q.n*100); bar.appendChild(fill);   // was: for the fill in the ceremony (js/111)
        const n=document.createElement("span"); n.className="eqn"; n.textContent= now ? "Done! +"+q.r : done ? "✓ done" : p+"/"+q.n+(p>was?"  ▲":"");
        row.append(t,bar,n); box.appendChild(row); });
      box.hidden=false;
      if(gotQ){ const cg=document.getElementById("coinsgot"); const s=[...cg.querySelectorAll("span")].find(x=>/you have/.test(x.textContent));
        if(s) s.textContent=" for this race · quest +"+gotQ+" · you have "+COINS.toLocaleString("en")+" coins"; }
    }catch(e){ box.hidden=true; }
    return r;
  };
})();

/* ==== js/106-quest-pop.js ==== */
// UI point 9: a finished quest says what it gave ("Done! +240"), like the open ones show what they will give.
(function(){
  if(typeof renderQuests!=="function") return;
  const rq=renderQuests;
  renderQuests=function(){
    const r=rq.apply(this,arguments);
    try{ const Q=quests(); const rows=document.querySelectorAll("#qlist .qrow");
      Q.ids.forEach((id,k)=>{ const q=QUESTS[id], row=rows[k]; if(!q||!row||!Q.done.includes(id)) return;
        const s=row.querySelector(".qr"); if(s) s.textContent="Done! +"+q.r; }); }catch(e){}
    return r;
  };
  try{ renderQuests(); }catch(e){}
})();

/* ==== js/107-locker.js ==== */
// ===== iteration 18: "Me" – a page to dress up your own runner. The shop is now for buying; here you choose
// the character and put on what you own: ride, outfit (hat, face, neck), track and the golden look.
// It uses the same equipment store as before (EQ, OWN, me), so races, podium and pictures need no change. =====
(function(){ try{
  const $=id=>document.getElementById(id), main=document.querySelector("main"); if(!main||typeof SHOP==="undefined") return;
  const vis=()=>(document.querySelector("main > section:not(.hidden)")||{}).id;
  const TABS=[["char","Character"],["ride","Rides"],["hat","Outfits"],["track","Tracks"]];
  let tab="char";

  // ---- the page ----
  const sec=document.createElement("section"); sec.id="locker"; sec.className="hidden"; sec.setAttribute("aria-labelledby","lkh");
  sec.innerHTML=`<div class="headrow prhead"><h1 id="lkh">My runner</h1></div>
    <div class="lkcols"><div class="lkprev"><div class="lkfig"></div><b class="lkname"></b><p class="lkwear"></p></div>
    <div class="lkside"><div class="shoptabs lktabs" role="tablist" aria-label="What to change"></div><p class="hint lknote"></p><div class="shopgrid lkgrid"></div></div></div>`;
  main.insertBefore(sec,$("end"));
  const head=sec.querySelector(".headrow"), coin=document.querySelector("#pick .coinpill"), gear=$("gearbtn");
  if(coin){ const c=coin.cloneNode(true); c.onclick=()=>openShop(tab==="char"?"char":tab); head.appendChild(c); }
  if(gear){ const g=gear.cloneNode(true); g.removeAttribute("id"); g.onclick=()=>gear.click(); head.appendChild(g); }
  const tabs=sec.querySelector(".lktabs"), grid=sec.querySelector(".lkgrid");
  TABS.forEach(([k,l])=>{ const b=document.createElement("button"); b.type="button"; b.setAttribute("role","tab"); b.dataset.tab=k; b.textContent=l;
    b.onclick=()=>{ tab=k; render(); }; tabs.appendChild(b); });

  const nameOf=(t,id)=>{ const r=(SHOP[t]||[]).find(x=>x[0]===id); return r?r[1]:""; };
  const owns=(t,id,price)=>t==="char" ? (id==="gold" ? OWN.has("char:gold") : charOwned(id)) : (price===0 || OWN.has(t+":"+id));
  const worn=()=>["neck","hat","face"].map(sl=>EQ[sl]).filter(k=>k&&OWN.has("hat:"+k));
  function rideWithOutfit(ride){
    const key="ride_"+ride+"_"+me;
    if(typeof PRIDES==="undefined" || !PRIDES.includes(ride)) return `<svg viewBox="-8 -26 136 128" class="ride still" aria-hidden="true">${rideSVG(ride,me)}</svg>`;
    return `<svg viewBox="${NEWFOX.box(key)}" aria-hidden="true">${NEWFOX.tag(key,worn(),window.GOLDON&&GOLDON())}</svg>`; }
  function figure(){   // the runner as it races, in front of its track: on the ride when one is on, else the character with its outfit
    let tp=trackPreview(trackOn()?EQ.track:"classic"); if(!/preserveAspectRatio="xMidYMid slice"/.test(tp.slice(0,200))) tp=tp.replace("<svg ",'<svg preserveAspectRatio="xMidYMid slice" ');
    const bg=`<div class="lkbg">${tp}</div>`;
    return bg+(rideOn() ? rideWithOutfit(EQ.ride) : `<svg viewBox="22 -34 66 90" aria-hidden="true">${bustSVG(me)}</svg>`); }
  function preview(t,id){
    if(t==="ride") return id ? rideWithOutfit(id) : `<svg viewBox="22 -16 66 72">${bustSVG(me)}</svg>`;
    if(t==="hat"){ HAT_OVR=id||""; const v=`<svg viewBox="22 -34 66 90">${bustSVG(me)}</svg>`; HAT_OVR=null; return v; }
    if(t==="track") return trackPreview(id);
    if(id==="gold") return `<svg viewBox="22 -16 66 72" class="goldpv">${bustSVG(me)}</svg>`;
    return `<svg viewBox="22 -16 66 72">${bustSVG(id)}</svg>`; }
  function isOn(t,id){
    if(t==="char") return id==="gold" ? !!EQ.gold : me===id;
    if(t==="track") return id==="classic" ? !trackOn() : EQ.track===id;
    if(t==="hat") return EQ[OSLOT[id]]===id;
    return EQ[t]===id; }
  function put(t,id){
    if(t==="char"){ if(id==="gold") EQ.gold=!EQ.gold; else { me=id; store("vs6_char",me); } }
    else if(t==="track") EQ.track = id==="classic" ? "" : id;
    else if(t==="hat"){ const sl=OSLOT[id]; EQ[sl] = EQ[sl]===id ? "" : id; }
    else EQ[t] = id||"";
    saveShop(); try{ applyChar(); }catch(e){} try{ updRules(); }catch(e){} try{ sfx.tap(); }catch(e){} render(); }

  function card(t,id,label,on,extra){
    const c=document.createElement("button"); c.type="button"; c.className="sitem lkitem"+(on?" on":"")+(extra||"");
    c.setAttribute("aria-pressed",on); c.innerHTML=(id===null?"":"")+preview(t,id)+"<b></b><span class=\"lkstate\"></span>";
    c.querySelector("b").textContent=label; c.querySelector(".lkstate").textContent=on?"✓ On":(t==="hat"&&id?"Put on":"Choose");
    c.onclick=()=>put(t,id); return c; }

  function render(){
    tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
    grid.innerHTML=""; grid.dataset.tab=tab;
    let n=0;
    if(tab==="char"){
      Object.keys(CHARS).filter(k=>charOwned(k)).forEach(k=>{ grid.appendChild(card("char",k,CHARS[k].name,me===k)); n++; });
      if(OWN.has("char:gold")) grid.appendChild(card("char","gold","Golden look",!!EQ.gold," lkgold"));
    } else {
      if(tab!=="track") grid.appendChild(card(tab,null, tab==="ride"?"Run on foot":"No outfit",
        tab==="hat" ? !EQ.hat&&!EQ.face&&!EQ.neck : !EQ[tab], " lkoff"));
      let lastSec="";   /* v1.0.1: outfits in the shop's groups, with the same headings */
      SHOP[tab].forEach(([id,name,price,season])=>{ if(!owns(tab,id,price)) return;
        if(tab==="hat"){ const sec=season?"Seasonal":{hat:"Hats",face:"Faces & glasses",neck:"Neck"}[OSLOT[id]];
          if(sec&&sec!==lastSec){ lastSec=sec; const hd=document.createElement("h3"); hd.className="shsec"; hd.textContent=sec; grid.appendChild(hd); } }
        grid.appendChild(card(tab,id,name,isOn(tab,id))); n++; });
    }
    // "No outfit" takes off all three outfit parts
    const off=grid.querySelector(".lkoff"); if(off && tab==="hat") off.onclick=()=>{ EQ.hat=EQ.face=EQ.neck=""; put("ride",EQ.ride||""); };
    const more=document.createElement("button"); more.type="button"; more.className="sitem lkmore";
    more.innerHTML='<img src="img/ic_shop.webp" alt=""><b>'+(n?"Get more in the shop":"Nothing here yet – visit the shop")+'</b>';
    more.onclick=()=>openShop(tab); grid.appendChild(more);
    sec.querySelector(".lknote").textContent = tab==="hat" ? "One hat, one face item and one neck item at the same time. Tap again to take it off." :
      tab==="ride" ? "You ride it in every race." : tab==="track" ? "The track for every race." : "Your runner in every race.";
    // the big picture on the left
    sec.querySelector(".lkfig").innerHTML=figure();
    sec.querySelector(".lkname").textContent=CHARS[me].name+(EQ.gold&&OWN.has("char:gold")?" · golden":"");
    const w=[]; if(rideOn()) w.push(nameOf("ride",EQ.ride)); ["hat","face","neck"].forEach(s=>{ if(EQ[s]&&OWN.has("hat:"+EQ[s])) w.push(nameOf("hat",EQ[s])); });
    if(trackOn()) w.push(nameOf("track",EQ.track));
    sec.querySelector(".lkwear").textContent = w.length ? w.join(" · ") : "Nothing on yet";
    tabIcon(); }

  // the "Me" tab in the bar shows your own character
  function tabIcon(){ const s=document.querySelector("#tabbar .tbme"); if(s) s.innerHTML=`<svg viewBox="22 -16 66 72">${bustSVG(me)}</svg>`; }

  const sh=show; show=function(id){ sec.classList.toggle("hidden",id!=="locker"); if(id==="locker"){ render(); window.scrollTo(0,0); } return sh.apply(this,arguments); };
  const os=openShop; openShop=function(){ const from=vis(); const r=os.apply(this,arguments); if(from==="locker") shopFrom="locker"; return r; };
  const ac=applyChar; applyChar=function(){ const r=ac.apply(this,arguments); try{ tabIcon(); }catch(e){} return r; };
  window.openLocker=function(t){ if(t) tab=t==="char"?"char":t; const go=window.flow?window.flow:f=>f(); go(()=>show("locker")); };

  // ---- the shop only sells now: what you own says so and leads to "Me" ----
  const rs=renderShop; renderShop=function(){ const r=rs.apply(this,arguments); try{
      const g=$("shopgrid"); g.querySelectorAll(".sitem").forEach(c=>{ const b=c.querySelector("button.use"); if(!b) return;
        b.textContent="✓ Yours"; b.className="use own"; b.setAttribute("aria-label","Yours – put it on under Me");
        b.onclick=e=>{ e.stopPropagation(); openLocker(shopTab); }; });
      $("shopnote").textContent="Buy new things here. Put them on under Me.";
    }catch(e){} return r; };
  tabIcon();
}catch(e){ console.log("locker",e); } })();

/* ==== js/108-coins-only.js ==== */
// iteration 18: the Shop is in the bottom bar, so the coin pill at the top is no longer a shop button – it only shows the coins
(function(){ document.querySelectorAll(".coinpill").forEach(p=>{ p.tabIndex=-1; p.setAttribute("aria-label","Your coins"); p.querySelectorAll(".shoplab").forEach(x=>x.remove()); }); })();

/* ==== js/109-calm-pages.js ==== */
// iteration 21: calmer pages, as little text as possible.
// - race setup: "How to play" moves into the "?" pop-up; the word list button moves to Practice as "All words"
// - result page: one "Play again" and one "Change"; "Back to menu" is the Race tab; no "Nothing left to practise" line
// - the Start / Play again footer stays just above the bottom bar (--tbh = the bar's height from the bottom edge)
(function(){ try{
  const q=s=>document.querySelector(s);
  const how=q("#start details.howto"), card=q(".v3dlg.learntinfo .card");
  if(how && card){ card.insertBefore(how, card.querySelector(".primary")); }
  const wl=q("#start .pagebox .wlbtn"), grid=q("#prac .prgrid");
  if(wl && grid){ const b=document.createElement("button"); b.type="button"; b.className="prcard wlcard";
    b.innerHTML='<span class="wlic" aria-hidden="true">'+wl.innerHTML+'</span><b>All words</b>'; b.onclick=()=>wl.click();
    const t=grid.children[1]; if(t) t.after(b); else grid.appendChild(b); }
  const ch=q("#change"); if(ch){ ch.textContent="Change"; ch.setAttribute("aria-label","Change unit or level"); }
  const m=q("#miss"); if(m){ const chk=()=>m.classList.toggle("none",/Every word was right/.test(m.textContent)); new MutationObserver(chk).observe(m,{childList:true,subtree:true}); chk(); }
  // iteration 31: measured only while the bar is shown – a resize during a race (iPad turned, keyboard) measured the
  // hidden bar as the whole screen height and pushed the Start button to the top of the page
  const bar=q("#tabbar"); const fit=()=>{ if(!bar || document.body.classList.contains("racing") || !document.body.classList.contains("tabs")) return; const r=bar.getBoundingClientRect(); if(!r.height) return;
    const h=Math.max(0,Math.min(innerHeight*.4,innerHeight-r.top)); document.documentElement.style.setProperty("--tbh",Math.round(h)+"px"); };
  fit(); addEventListener("resize",fit); setTimeout(fit,600);
  new MutationObserver(()=>requestAnimationFrame(fit)).observe(document.body,{attributes:true,attributeFilter:["class"]});
}catch(e){ console.log("calm pages",e); } })();

/* ==== js/110-level-medals.js ==== */
// iteration 22: the best medal of each level sits as a small picture in the corner of its level button
// (the medal line on the setup is gone, iteration 21). No medal yet: nothing. Bests are kept per practice kind and level.
(function(){ try{
  const keys=Object.keys(LV), btns=[...document.querySelectorAll("#levels button")];
  function paint(){ try{ const B=bests();
    btns.forEach((b,k)=>{ const r=B[keys[k]]; let m=b.querySelector(".lvmedal");
      if(!(r && r.t>=0)){ if(m) m.remove(); return; }
      if(!m){ m=document.createElement("img"); m.className="lvmedal"; m.alt=""; b.appendChild(m); }
      m.src="img/ic_m"+Math.min(5,r.t)+".webp"; b.setAttribute("aria-description","Best: "+TIER_N[r.t]+" medal"); }); }catch(e){} }
  const rs=renderShelf; renderShelf=function(){ const r=rs.apply(this,arguments); paint(); return r; };
  const sh=show; show=function(id){ const r=sh.apply(this,arguments); if(id==="start") paint(); return r; };
  paint();
}catch(e){ console.log("level medals",e); } })();

/* ==== js/111-ceremony.js ==== */
// iteration 25: the result page as a ceremony, step by step, every step with its own sound:
// podium (3rd, 2nd, 1st, as css builds it) -> the three numbers count up -> medal + the bar to the next medal fills ->
// coins count up -> each quest bar fills by what this race added -> Play again / Change.
// A tap on the page skips to the end. Focus mode, "reduce motion" or a hidden tab: everything at once, as before.
(function(){ try{
  const end=document.getElementById("end"); if(!end || typeof showEnd!=="function") return;
  const q=s=>end.querySelector(s);
  // --- sounds (all through the game's sound switch) ---
  const S={
    // v1.0.15: lighter than v1.0.14, so the result screen does not sound crowded: one soft voice each, the fanfare stays the star
    pop:p=>{ try{ tone(330*p,.1,"pulse12",.03,0,660*p); tone(165*p,.1,"triangle",.06,0,330*p); }catch(e){} },
    tick:()=>{ try{ tone(jit(1760,.02),.025,"pulse12",.011); }catch(e){} },
    ding:(p=1)=>{ try{ etone(1047*p,.45,"pulse12",.03); tone(523*p,.35,"triangle",.07); }catch(e){} },
    rise:d=>{ try{ tone(330,d,"pulse12",.014,0,990); }catch(e){} },
    clink:k=>{ try{ const p=Math.pow(2,(k%8)/24); tone(1976*p,.05,"pulse12",.016); tone(2637*p,.09,"pulse12",.012,.04); }catch(e){} },
    done:()=>{ try{ [784,988,1175].forEach((f,k)=>tone(f,.09,"pulse25",.035,k*.07)); etone(1568,.5,"pulse12",.035,.21); tone(392,.45,"triangle",.09,.21); }catch(e){} }
  };
  // --- while the page is built, the old all-at-once effects wait for their step ---
  let hold=false, held={};
  const tw=tween; tween=function(el,to){ if(hold && el && el.id==="total"){ held.total=to; el.dataset.v=0; el.textContent="0"; return; } return tw.apply(this,arguments); };
  const cf=confetti; confetti=function(n){ if(hold){ held.conf=n; return; } return cf.apply(this,arguments); };
  const gp=giftPop; giftPop=function(db){ if(hold){ held.gift=db; return; } return gp.apply(this,arguments); };
  const sm=sfx.medal, sc=sfx.cheer;
  sfx.medal=function(){ if(hold||held.wait) return; return sm.apply(this,arguments); };
  sfx.cheer=function(){ if(hold){ held.cheer=1; return; } return sc.apply(this,arguments); };
  let T=[], live=false;
  // pace: the podium keeps its css timing (first second); everything after it runs at 70 % of the first plan (iteration 26)
  const PACE=.7, at=(ms,fn)=>T.push(setTimeout(()=>{ try{ fn(); }catch(e){} },ms<=1000?ms:1000+(ms-1000)*PACE));
  const calm=()=>document.body.classList.contains("focus") || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count=(el,to,ms,fmt,each)=>{ if(!el) return; ms*=.8; const t0=performance.now(); let last=-1;
    (function f(n){ if(!live) return; const k=Math.min(1,(n-t0)/ms), v=Math.round(to*(1-Math.pow(1-k,3)));
      if(v!==last){ el.textContent=fmt?fmt(v):String(v); if(each) each(v); last=v; } if(k<1) requestAnimationFrame(f); })(t0); };
  const STEPS=()=>[q(".tiles .t-pts"),q(".tiles .t-acc"),q(".tiles .t-race"),q(".endhead"),q("#next"),q("#coinsgot"),q(".endq"),q("#miss"),q("#practm"),end.querySelector(".foot")].filter(Boolean);
  function finishAll(){ live=false; T.forEach(clearTimeout); T=[]; held.wait=false;
    STEPS().forEach(e=>e.classList.add("cer-in")); end.classList.remove("cer");
    const tot=q("#total"); if(tot && held.total!=null){ tot.dataset.v=held.total; tot.textContent=held.total.toLocaleString("en"); }
    if(held.acc) q("#acc").textContent=held.acc; if(held.coins) held.coins.el.textContent=held.coins.txt;
    const nb=q("#nb"); if(nb && held.nb){ nb.style.transition="none"; nb.style.width=held.nb; }
    end.querySelectorAll(".endq .eq b").forEach(b=>{ if(b.dataset.to){ b.style.transition="none"; b.style.width=b.dataset.to; } });
    if(held.gift){ gp(held.gift,300); held.gift=null; } }
  end.addEventListener("pointerdown",e=>{ if(!live || e.target.closest("button,a,input")) return; finishAll(); });
  const se=showEnd;
  showEnd=function(){
    T.forEach(clearTimeout); T=[]; held={}; hold=true; let r;
    try{ r=se.apply(this,arguments); } finally{ hold=false; }
    if(calm()){ if(held.total!=null) tw(q("#total"),held.total,600); if(held.conf) cf(held.conf); if(held.cheer) sc(); if(held.gift) gp(held.gift,1200); held={}; return r; }
    live=true; held.wait=true; end.classList.add("cer"); STEPS().forEach(e=>e.classList.remove("cer-in"));
    // podium: css grows the blocks (0.1 / 0.35 / 0.6 s) and pops the figures (0.4 / 0.65 / 0.95 s)
    at(400,()=>S.pop(.8)); at(650,()=>S.pop(1)); at(950,()=>S.pop(1.3));
    const won=placeOf()===1;   // v1.0.15: no second crowd cheer here (the crowd already cheered at the finish and the fanfare plays)
    // the numbers
    const acc=q("#acc"), accTxt=acc?acc.textContent:"", [ra,da]=accTxt.split("/").map(Number); held.acc=accTxt;
    if(acc) acc.textContent="0/"+(da||0);
    at(1500,()=>{ q(".t-pts").classList.add("cer-in"); let n=0; count(q("#total"),held.total||0,900,v=>v.toLocaleString("en"),()=>{ if(++n%5===0) S.tick(); }); q("#total").dataset.v=held.total||0; });
    at(2450,()=>{ S.ding(1); q(".t-acc").classList.add("cer-in"); count(acc,ra||0,500,v=>v+"/"+(da||0),()=>S.tick()); });
    at(3050,()=>{ S.ding(won?1.26:1.12); q(".t-race").classList.add("cer-in"); });
    // the medal and the bar to the next one
    const nb=q("#nb"); held.nb=nb?nb.style.width:null; const nbGoal=()=>held.nb||(nb&&nb.style.width)||"0%";
    at(3500,()=>{ const h=q(".endhead"); if(h) h.classList.add("cer-in"); held.wait=false;
      if(tierOf(score)>=0) T.push(setTimeout(()=>sm(),650)); });
    at(4100,()=>{ const nx=q("#next"); if(!nx) return; const b=q("#nb"); const goal=nbGoal(); nx.classList.add("cer-in");
      if(b){ b.style.transition="none"; b.style.width="0%"; void b.offsetWidth; b.style.transition="width .85s cubic-bezier(.3,.7,.3,1)"; b.style.width=goal; S.rise(.85); } });
    // coins
    const cg=q("#coinsgot"), cb=cg&&cg.querySelector("b"); if(cb){ const txt=cb.textContent, m=txt.match(/\d[\d,]*/), n=m?+m[0].replace(/,/g,""):0; held.coins={el:cb,txt};
      cb.textContent=txt.replace(m?m[0]:"",0);
      at(5400,()=>{ cg.classList.add("cer-in"); if(n&&window.COINFLY) COINFLY(); let k=0; count(cb,n,700,v=>txt.replace(m?m[0]:"",v.toLocaleString("en")),()=>{ if(k++%2===0) S.clink(k); }); }); }
    else at(5400,()=>cg&&cg.classList.add("cer-in"));
    // quests: every bar fills from where it was before this race
    const rows=[...end.querySelectorAll(".endq .eq")];
    rows.forEach(row=>{ const b=row.querySelector("b"); if(!b) return; b.dataset.to=b.style.width; b.style.transition="none"; b.style.width=(b.dataset.was||parseFloat(b.style.width)||0)+"%"; });
    at(6300,()=>{ const box=q(".endq"); if(box) box.classList.add("cer-in"); });
    let tq=6700; rows.forEach(row=>{ if(!row.classList.contains("up")) return; const b=row.querySelector("b");
      at(tq,()=>{ b.style.transition="width .7s cubic-bezier(.3,.7,.3,1)"; b.style.width=b.dataset.to; S.rise(.7); });
      if(row.classList.contains("now")) at(tq+700,()=>{ row.classList.add("cer-done"); S.done(); });
      tq+=row.classList.contains("now")?1300:850; });
    // the rest, then the buttons
    at(tq+100,()=>{ ["#miss","#practm"].forEach(s=>{ const e=q(s); if(e) e.classList.add("cer-in"); });
      if(held.conf) cf(held.conf); });
    at(tq+400,()=>{ const f=end.querySelector(".foot"); if(f) f.classList.add("cer-in"); live=false; end.classList.remove("cer"); if(held.gift){ gp(held.gift,500); held.gift=null; } });
    return r; };
  // leaving the page ends the ceremony
  const sh=show; show=function(id){ if(id!=="end" && live) finishAll(); return sh.apply(this,arguments); };
}catch(e){ console.log("ceremony",e); } })();

/* ==== js/112-headings-class-page.js ==== */
// iteration 27: one heading style on every page (css/71), each named like its tab ("Race" instead of "Vocab Sprint",
// no "Year 6"), and Class is a page of its own instead of a pop-up over the page you were on.
// The join form (js/99-class-race, renderJoin) keeps its code: its pop-up box is moved into the page.
(function(){ try{
  const $=id=>document.getElementById(id), main=document.querySelector("main"), bar=$("tabbar");
  // the home page keeps the game name as its heading (iteration 28)
  if(!main || !window.CLASSRACE || !CLASSRACE.open) return;
  const pop=$("hp-class");
  const sec=document.createElement("section"); sec.id="class"; sec.className="hidden"; sec.setAttribute("aria-labelledby","clh");
  const head=document.createElement("div"); head.className="headrow prhead";
  const h=document.createElement("h1"); h.id="clh"; h.textContent="Class race"; head.appendChild(h);
  const coin=document.querySelector("#pick .coinpill"), gear=$("gearbtn");
  if(coin){ const c=coin.cloneNode(true); c.onclick=()=>openShop(); head.appendChild(c); }
  if(gear){ const g=gear.cloneNode(true); g.removeAttribute("id"); g.onclick=()=>gear.click(); head.appendChild(g); }
  const body=document.createElement("div"); body.className="clbody";
  const art=document.createElement("img"); art.className="clart"; art.src="img/ic_trophy.webp"; art.alt="";
  body.appendChild(art); if(pop){ pop.removeAttribute("role"); pop.removeAttribute("aria-modal"); body.appendChild(pop); }
  sec.append(head,body); main.insertBefore(sec,$("end"));
  const vis=()=>(document.querySelector("main > section:not(.hidden)")||{}).id;
  const mark=()=>{ if(!bar) return; document.body.classList.add("tabs");
    bar.querySelectorAll("button").forEach(b=>{ if(b.dataset.tab==="class") b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); }); };
  const sh=show; show=function(id){ sec.classList.toggle("hidden",id!=="class"); const r=sh.apply(this,arguments); if(id==="class"){ mark(); window.scrollTo(0,0); } return r; };
  const open=()=>{ show("class"); CLASSRACE.open(); };
  const cb=bar&&bar.querySelector('[data-tab="class"]');
  if(cb) cb.onclick=()=>{ if(vis()==="class") return; document.documentElement.classList.add("vt-tab"); (window.flow?window.flow(open):open());
    setTimeout(()=>document.documentElement.classList.remove("vt-tab"),900); };
}catch(e){ console.log("headings / class page",e); } })();

/* ==== js/113-race-camera.js ==== */
// iteration 29 (race package 1, running race): everybody runs all the time and the camera follows you.
// - The logical race is unchanged: dist goes up by one for a right answer, the rivals' oppD grow with time (js/35),
//   places, points and medals are counted as before. Only the picture changes.
// - Your runner's picture position pv follows dist with a spring (a push forward instead of a jump); the camera follows
//   pv a little late, so a push carries your runner forward on the screen before the camera catches up.
// - The track shows about VIEW steps; you stay at X0 of its width, the rivals are drawn at their distance to you.
//   A rival outside the picture shows as a small head at the edge.
// - Rivals: a rubber band (behind you they speed up, ahead of you they slow down, both a little), a slow wobble, and
//   their sudden extra steps (after your mistakes) are paid out smoothly instead of a jump.
// - The ground speed (js/37 scroll) follows your speed: a right answer speeds up, a streak keeps it high,
//   hesitating slows down slowly, a mistake brakes. Fast = paper speed lines. Passing = short slow motion + "ooh".
// Calm mode / reduced motion: continuous running only (no camera lag, slow motion, dust or speed lines).
(function(){ try{
  const $=id=>document.getElementById(id), trk=$("trk"); if(!trk) return;
  const B=document.body.classList;
  const CFG={zoom:1.2, view:5.2, x0:.36, band:.26, bandMin:.7, bandMax:1.75, payout:1.4, knock:.75,
    spring:30, damp:9.5, wind:90, windBack:.12, camLate:.7, camCatch:1.1, camLateMs:350, streakFx:3, air:.85, airH:1.6, hold:90, holdHit:70, apart:.74, apartT:1.3, hop:.72}, JT=.55;   // tuning knobs (iteration 34: timing, spacing, impact)
  // rivals' rhythm: mostly steady, now and then a short surge (no two at the same time)
  const rhythm=(now,k)=>.92+.5*Math.pow(Math.max(0,Math.sin(now/1900+k*2.4)),4)+.06*Math.sin(now/700+k);
  // v1.0.42: what js/37 paints into the picture: strips (k = how fast it is), a few behind who darts forward (dash: 0 you, 1 and 2 the rivals), clouds of dust
  const FX=window.CAMFX={k:0,dash:[],puffs:PFX.trail()};
  window.CAMHOLD=()=>!!(st && performance.now()<st.freeze);
  const onCam=()=>B.contains("racing")&&B.contains("rv")&&B.contains("pp")&&!B.contains("th-horse")&&!trk.classList.contains("hidden");
  const calm=()=>B.contains("focus")||matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the two edge heads live in the track
  const heads=[0,1].map(k=>{ const h=document.createElement("span"); h.className="edgeh e"+(k+1); h.setAttribute("aria-hidden","true"); h.hidden=true; h.appendChild(document.createElement("img")); trk.appendChild(h); return h; });
  let st=null, out={spd:null};
  window.CAMSPD=()=>out.spd; 
  const els=()=>[$("runner"),$("o1"),$("o2")];
  // v1.0.33: all sizes are measured once and only again when one of them changes (before, every picture asked for them about 20 times,
  // and each question made the browser lay out the track again). Figures move with "translate", which the graphics chip does alone.
  const Q={W:0,H:0,b:[],hd:null}, TRS=!!(window.CSS&&CSS.supports&&CSS.supports("translate","1px 1px")); let dirty=true, sizedAt=0, RO=null;
  try{ if(window.ResizeObserver){ RO=new ResizeObserver(()=>{ dirty=true; }); [trk,...els(),$("hurdle")].forEach(e=>e&&RO.observe(e)); } }catch(e){ RO=null; }
  window.TRKDIRTY=()=>{ dirty=true; };
  function sizes(now){ if(!dirty && RO && now-sizedAt<1500) return; dirty=false; sizedAt=now; Q.W=trk.clientWidth; Q.H=trk.clientHeight;
    const m=e=>e?{w:e.offsetWidth,h:e.offsetHeight,t:e.offsetTop}:null; Q.b=els().map(m); Q.hd=m($("hurdle")); }
  const put=(e,x,y)=>{ x=x.toFixed(1); y=y.toFixed(1); const k=x+"|"+y; if(e._xy===k) return; e._xy=k; if(TRS){ if(e.style.left!=="0px") e.style.left="0px"; e.style.translate=x+"px "+y+"px"; } else { e.style.left=x+"px"; e.style.translate="0 "+y+"px"; } };
  const unput=e=>{ e._xy=""; e.style.left=""; e.style.translate=""; };
  // for the painter (js/37): where the three figures are, in points of the track; null outside the camera race
  let BOX=null; window.CAMBOX=()=>B.contains("cam")?BOX:null;
  function clear(){ BOX=null; dirty=true; els().forEach(e=>{ if(e){ unput(e); e.style.transition=""; } }); const h=$("hurdle"); if(h){ h.style.removeProperty("--hx"); unput(h); h.style.opacity=""; h.style.rotate=""; } const t0=$("trk"); if(t0) t0.classList.remove("hjump");
    heads.forEach(h=>h.hidden=true); window.CAMY=0; trk.style.removeProperty("--camY"); FX.k=0; FX.dash.length=0; FX.puffs=PFX.trail(); out={spd:null}; }
  function snd(kind){ try{ if(kind==="push") noise(.22,.04,0,1200,5200);
      else if(kind==="pass"){ noise(.35,.05,0,700,4200); noise(.7,.045,.12,350,1300); tone(262,.5,"triangle",.025,.12,392); }
      else if(kind==="bump"){ noise(.2,.09,0,140,1400); tone(150,.18,"square",.03,0,80); noise(.12,.05,.05,900,3000); }
      else if(kind==="land"){ noise(.12,.05,0,200,1100); }
      else if(kind==="passed"){ noise(.35,.05,0,400,2400); tone(330,.35,"triangle",.02,0,220); } }catch(e){} }
  // the cloud of dust: four puffs one after the other (x, y = from the left lower corner of the track)
  function dust(x,y,big){ if(calm()) return; const n=big?17:12, Y=Q.H-y-n*.6; PFX.blow(FX.puffs,x,Y,n,4); }
  const flash=(cls,ms)=>{ trk.classList.remove(cls); void trk.offsetWidth; trk.classList.add(cls); setTimeout(()=>trk.classList.remove(cls),ms); };
  function frame(now){ requestAnimationFrame(frame);
    const on=onCam();
    if(on!==B.contains("cam")){ B.toggle("cam",on); window.TKZ=on?CFG.zoom:1; if(!on){ clear(); st=null; } }
    if(!on) return;
    try{ sizes(now); const W=Q.W, H=Q.H, bm=Q.b[0]||{w:0,h:0,t:0};
      if(!st || st.run!==runId){ FX.puffs=PFX.trail(); st={run:runId,hop:[null,null],sep:0,side:0,trip:0,freeze:0,push:-1e9,dprev:dist,pv:dist,vv:0,cam:dist,spd:0,q:-1,qT:now,last:now,o:[oppD[0],oppD[1]],pend:[0,0],sign:[0,0],slow:0,hq:-1,hw:0,d:dist,ovt:0};
        const R=(typeof rivals==="function")?rivals():["hare","panda"]; heads.forEach((h,k)=>{ h.firstChild.src=FRONT.src(R[k]); }); }
      const dt0=Math.min(.05,Math.max(0,(now-st.last)/1000)); st.last=now;
      const hold=now<st.freeze, dt=hold?0:dt0;   // a freeze frame: nothing moves for a moment (overtaking, a knocked hurdle)
      const live=!paused && !locked && !!cur && !document.hidden && !finishing;
      // rivals: rubber band + wobble on what js/35 moved them this frame; extra steps paid out smoothly
      for(let k=0;k<2;k++){ let d=oppD[k]-st.o[k];
        if(d>.15){ st.pend[k]+=d; oppD[k]=st.o[k]; d=0; }
        if(d>0){ const gap=oppD[k]-dist, f=Math.max(CFG.bandMin,Math.min(CFG.bandMax,1-gap*CFG.band))*rhythm(now,k); oppD[k]=st.o[k]+d*f; }
        if(st.pend[k]>0 && !finishing){ const p=Math.min(st.pend[k],CFG.payout*dt); st.pend[k]-=p; oppD[k]+=p; }
        oppD[k]=Math.min(goalN,oppD[k]); st.o[k]=oppD[k]; }
      // your runner: a spring towards dist; the camera follows a little late
      // a right answer: a short wind-up (a small step back), then the push with a snappy spring that overshoots a little;
      // the camera stays behind for a moment and then catches up quickly (iteration 34)
      if(dist>st.d){ st.dprev=st.d; st.d=dist; st.push=now; snd("push"); if(window.NEWFOX&&NEWFOX.live&&!$("hurdle").classList.contains("on")) NEWFOX.streak(streak); const r=$("runner");
        if(r && streak>=CFG.streakFx){ const y=H-bm.t-bm.h+4, x=st.mx||0; dust(x+bm.w*.15,y,true); } if(!calm()) FX.dash.push(0); }
      else if(dist<st.d) st.d=st.dprev=dist;
      const wind=!calm() && now-st.push<CFG.wind;
      let tgt=Math.min(dist,goalN); if(Math.abs(tgt-st.pv)>3){ st.pv=st.cam=tgt; st.vv=0; }   // a resumed race: no long run to catch up
      if(wind) tgt=Math.min(st.dprev,goalN)-CFG.windBack;
      const a=(calm()?22:CFG.spring)*(tgt-st.pv)-(calm()?8.5:CFG.damp)*st.vv; st.vv+=a*dt; st.pv+=st.vv*dt;
      st.cam+=(st.pv-st.cam)*Math.min(1,dt*(calm()?30:now-st.push<CFG.camLateMs?CFG.camLate:CFG.camCatch));
      // a mistake throws your runner back for a moment (0.15 s back, 0.6 s to catch up again); the camera and the track
      // keep going. The stumble pose is shortened to 0.6 s. (iteration 30)
      if(trk.classList.contains("trip")){ if(!st.trip){ st.trip=now; if(!calm() && !$("hurdle").classList.contains("hit")) flash("shk2",260); } else if(now-st.trip>600) trk.classList.remove("trip"); } else if(st.trip && now-st.trip>800) st.trip=0;
      let kb=0; if(st.trip){ const t=(now-st.trip)/1000; kb=t<.15?Math.sin(t/.15*Math.PI/2):Math.max(0,1-(t-.15)/.6); kb=CFG.knock*kb*kb*(3-2*kb); }
      // speed of the ground: standing at the start/finish, otherwise base pace (slower while you think) + push + streak
      const c=trk.classList; let base;
      if(c.contains("ready")||c.contains("rest")||c.contains("cheer")) base=0;
      else { if(i!==st.q){ st.q=i; st.qT=now; } const idle=live?(now-st.qT)/1000:0; base=Math.max(.55,1-idle*.03)+Math.min(streak,6)*.1; if(c.contains("trip")) base*=.85; }   // a mistake: the track keeps running (iteration 30)
      const goal=base===0?0:base+Math.max(0,st.vv)*.9; st.spd+=(goal-st.spd)*Math.min(1,dt*3.5);
      const sp=hold?0:st.spd*(now<st.slow?.5:1);
      out.spd=sp;
      // where everybody is on the screen
      const S=W/CFG.view, x0=W*CFG.x0, sx=w=>x0+(w-st.cam)*S, [me,o1,o2]=els(), mx=st.mx=sx(st.pv-kb)-bm.w, ox=[0,1].map(k=>sx(oppD[k])-(Q.b[k+1]?Q.b[k+1].w:0)), hy=[0,0];
      // v1.0.42: everybody starts side by side; then the two rivals gently drift apart, so that both faces can be seen when they are level. Only in the picture: places and points know nothing of it
      { const w=Q.b[1]&&Q.b[2]?Math.min(Q.b[1].w,Q.b[2].w):0, gap=(oppD[0]-oppD[1])*S; if(!st.side||Math.abs(gap)>S*.15) st.side=gap<0?-1:1;
        const on=w&&!c.contains("ready")&&!B.contains("norivals")&&!B.contains("mp1"), to=on?(st.side*Math.max(Math.abs(gap),w*CFG.apart)-gap)/2:0; st.sep+=(to-st.sep)*(1-Math.exp(-dt*CFG.apartT)); ox[0]+=st.sep; ox[1]-=st.sep; }
      heads.forEach((h,k)=>{ const b=Q.b[k+1]; if(!b) return; const x=ox[k]+b.w, off=x<-b.w*.1?-1:x>W+b.w*.6?1:0, hid=!off||B.contains("norivals")||(k===1&&B.contains("mp1"));   /* v1.0.28: no head for a lane without a player (friend race of two) */
        if(h.hidden!==hid) h.hidden=hid; if(!hid){ if(h.classList.contains("r")!==(off>0)) h.classList.toggle("r",off>0); const y=(H-b.t-b.h*.75).toFixed(0)+"px"; if(h.style.bottom!==y) h.style.bottom=y; } });
      // hurdle (review questions, iteration 32): it rolls in with the ground from the right edge once you answer, so it
      // is quick and stands still on the track; you leap when it reaches you (peak right above it), or it is knocked over
      // and you stumble at that moment
      const hr=$("hurdle"), hq=Q.hd; let hx=null; if(hr && me && hq){ const on=hr.classList.contains("on"), ok=hr.classList.contains("pass"), bad=hr.classList.contains("hit");
        if(!on||(!ok&&!bad)){ if(st.hz||st.hon!==on){ st.hz=null; st.hon=on; unput(hr); hr.style.opacity=on?"0":""; hr.style.rotate=""; } }
        else { const v=Math.min(W*1.1,Math.max(W*.45,window.GROUNDV||0)), hw=hq.w, mc=mx+bm.w*.5;
          if(!st.hz){ st.hz={x:W+hw*.3,bad,jump:0,hit:0,rot:0}; st.hon=null; if(bad){ trk.classList.remove("trip"); st.trip=0; } }
          const z=st.hz; z.x-=v*dt; const hc=z.x+hw*.5;
          if(bad){ if(z.hit===0){ trk.classList.remove("trip"); st.trip=0; } if(!z.hit && z.x<=mx+bm.w*.78){ z.hit=now; trk.classList.add("trip"); st.trip=now; snd("bump");
              if(!calm()){ st.freeze=now+CFG.holdHit; flash("shk",340); dust(z.x+hw*.2,H-hq.t-hq.h+2,true); } }
            if(z.hit) z.rot=Math.min(78,z.rot+dt*420); }
          else { const d=hc-mc; if(!z.jump && d<=v*CFG.air/2){ z.jump=now; st.leap={t0:now,h:hq.h}; trk.classList.add("hjump"); if(window.NEWFOX) NEWFOX.hurdle(); } }   // longer in the air, highest point over the hurdle
          hr.style.opacity="1"; hx=z.x; hr.style.rotate=z.rot?z.rot+"deg":"";
          // v1.0.42: the rivals leap over it as well, each when it reaches him
          if(!calm()) [0,1].forEach(k=>{ const b=Q.b[k+1]; if(!b||!b.w||st.hop[k]) return; const d=hc-ox[k]-b.w*.5; if(d>-hw*.2&&d<=v*CFG.hop/2) st.hop[k]={t:now,h:hq.h}; }); } }
      [0,1].forEach(k=>{ const h=st.hop[k]; if(!h) return; const t=(now-h.t)/1000/CFG.hop; if(t>=1){ st.hop[k]=null; return; } hy[k]=Math.sin(t*Math.PI)*(h.h*1.02+10); });
      // the game's own jump class (set at the answer) is not used in the camera race: horse and ride poses follow hjump
      if(trk.classList.contains("jump")) trk.classList.remove("jump");
      // the leap: an arc a bit higher than the hurdle
      // the leap follows the hurdle: highest right above it, at any speed; a puff of dust when you land
      let up=0, tilt=0, ys=0;
      // the leap runs to its end even when the next question comes (the hurdle is then gone)
      if(me){ let y=0; const z=st.leap; if(z){ const t=Math.min(1,(now-z.t0)/1000/CFG.air); if(t<1){ y=Math.sin(t*Math.PI)*(z.h*CFG.airH+14); up=t<.5?1-t*2:0; }
          else { trk.classList.remove("hjump"); st.leap=null; if(!z.landed){ z.landed=1; snd("land"); dust(mx+bm.w*.5,H-bm.t-bm.h+4); } } }
        else { if(trk.classList.contains("hjump")) trk.classList.remove("hjump");
          // a number in a streak (js/30b) lifts Felix the same way
          y=window.NEWFOX&&NEWFOX.live&&!c.contains("trip")&&!c.contains("cheer")&&!c.contains("rest")?NEWFOX.air(now)*Math.min(bm.w/80,bm.h/92)*.172:0; if(st.num&&!y){ snd("land"); dust(mx+bm.w*.5,H-bm.t-bm.h+4); } st.num=y>0; }
        { const rd=c.contains("ready"); if(st.rdy&&!rd) dust(mx+bm.w*.2,H-bm.t-bm.h+4,true); st.rdy=rd; }
        // the camera tilts up with a high leap (the diorama has spare sky above), so the head stays in the picture
        tilt=Math.min((CFG.zoom-1)*H,y*(window.NEWFOX&&NEWFOX.live?st.leap?.4:.12:.65)); ys=Math.min(y-tilt,bm.t*.85);
        // Felix leaps in a round arc: the height eases off below the upper edge, lower under a tall hat
        if(st.leap&&window.NEWFOX&&NEWFOX.live&&bm.t>0){ const lim=bm.t*(/^(wizard|witch|party|santa)$/.test(EQ.hat)?.8:1); ys=lim*Math.tanh((y-tilt)/lim); }
        const ty=tilt.toFixed(1)+"px"; if(st.ty!==ty){ st.ty=ty; trk.style.setProperty("--camY",ty); }
        if(!st.still){ st.still=1; els().forEach(e=>{ if(e) e.style.transition="none"; }); } put(me,mx,-ys); }
      [o1,o2].forEach((o,k)=>{ if(o) put(o,ox[k],tilt-hy[k]); }); if(hx!=null) put(hr,hx,tilt);
      BOX={W,H,b:[bm,Q.b[1],Q.b[2]].map((b,k)=>b&&b.w?{left:k?ox[k-1]:mx,top:b.t-(k?hy[k-1]:ys+tilt),lift:k?hy[k-1]:ys+tilt,width:b.w,height:b.h}:null)};
      // speed strips from a fast pace (a push or a streak)
      FX.k=calm()?0:Math.max(0,Math.min(1,(sp-1.25)/.8));
      // passing: you pass a rival, or a rival passes you
      for(let k=0;k<2;k++){ const g=st.pv-oppD[k], s=g>.12?1:g<-.12?-1:st.sign[k];
        if(st.sign[k] && s!==st.sign[k] && live && st.pv>.5 && st.pv<goalN-.2 && now-st.ovt>1500 && !B.contains("norivals")){ st.ovt=now;
          if(s>0){ snd("pass"); if(!calm()){ st.freeze=now+CFG.hold; st.slow=now+CFG.hold+300; flash("ovt",800); } }
          else { snd("passed"); if(!calm()){ flash("ovb",800); FX.dash.push(k+1); } } }
        st.sign[k]=s; }
    }catch(e){ console.log("race camera",e); }
    if(window.RVDRAW && BOX) RVDRAW(now);   // now the canvas: it uses the same numbers in the same picture
  }
  requestAnimationFrame(frame);
}catch(e){ console.log("race camera",e); } })();

/* ==== js/114-practice-page.js ==== */
// iteration 37: big pictures on the Practice tiles instead of small icons, the vocab test as the one big tile, and a small
// number on My words (how many words still need practice). The daily bonus and the quests sit around the test (iteration 39).
(function(){ try{
  const sec=document.getElementById("prac"), grid=sec&&sec.querySelector(".prgrid"); if(!grid) return;
  const test=grid.querySelector('[data-p="test"]'), mw=grid.querySelector(".mwtile"), wl=grid.querySelector(".wlcard"),
        day=grid.querySelector('[data-p="day"]'), quest=grid.querySelector('[data-p="quest"]');
  const pic=(b,src)=>{ if(!b) return; let im=b.querySelector("img"); const old=b.querySelector(".wlic");
    if(!im){ im=document.createElement("img"); im.alt=""; (old||b.firstChild)?b.insertBefore(im,old||b.firstChild):b.appendChild(im); }
    if(old) old.remove(); im.removeAttribute("src"); im.decoding="async"; im.dataset.src=src; im.className="prpic"; };
  /* v1.0: the tile pictures load the first time Practice is shown, not with the start page */
  const loadPics=()=>{ if(sec.classList.contains("hidden")) return false; sec.querySelectorAll("img.prpic[data-src]").forEach(im=>{ im.src=im.dataset.src; im.removeAttribute("data-src"); }); return true; };
  { const mo=new MutationObserver(()=>{ if(loadPics()) mo.disconnect(); }); mo.observe(sec,{attributes:true,attributeFilter:["class"]}); }
  pic(test,"img/prac_test.png"); pic(mw,"img/prac_mywords.png"); pic(wl,"img/prac_allwords.png"); loadPics();
  if(test) test.classList.add("prbig"); [mw,wl].forEach(b=>b&&b.classList.add("prside")); [day,quest].forEach(b=>b&&b.classList.add("prsmall"));
  // the number on My words follows the line the My words tile already keeps up to date ("5 to practise")
  if(mw){ const badge=document.createElement("span"); badge.className="prbadge"; badge.setAttribute("aria-hidden","true"); mw.appendChild(badge);
    const l2=mw.querySelector(".l2"), upd=()=>{ const n=parseInt((l2&&l2.textContent)||"",10)||0; badge.textContent=n>99?"99+":n; badge.hidden=!n;
      mw.setAttribute("aria-label", n ? "My words, "+n+" to practise" : "My words"); };
    if(l2) new MutationObserver(upd).observe(l2,{childList:true,characterData:true,subtree:true}); upd(); }
}catch(e){ console.log("practice page",e); } })();


/* ==== js/115-friend-race.js ==== */
// v1.0.24: "Race your friends" – 2 or 3 players, each on their own iPad, run the normal race against each other.
// The player who creates the race is the HOST: a 4-digit code, the words (vocabulary or irregular verbs, up to a page)
// and the level. Friends join with the code and a nickname. Everybody gets the same questions in the same order and
// answers at their own pace; the other players run in the rivals' lanes (with their outfits), the race picture is the
// normal one. With only two players a computer runner (run by the host) takes the third lane.
// Place: how far you got (right answers), then who reached the end first. The host decides the final order and
// sends it, so every iPad shows the same podium. Nothing is stored about the others; nicknames live only in memory.
// Connection: the class race's (CLASSRACE.NET): over the internet on the class website, tabs of one browser elsewhere.
// Coins: full coins for the first 5 races with friends a day, a quarter after that (two tabs could farm coins).
(function(){ try{
  const C=window.CLASSRACE; if(!C || !C.NET) return;
  const NET=C.NET, MAXP=3, GONE_MS=20000, END_WAIT=150000, DAYFULL=5;
  const BUILD=(((document.querySelector('script[src*="game.js"]')||{}).src||"").split("v=")[1]||"");
  const BOTT={easy:7,normal:5.5,hard:4.5}, BOTP={easy:.72,normal:.78,hard:.84};
  const el=(t,cls,txt)=>{ const e=document.createElement(t); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; };
  const btn=(cls,txt,fn)=>{ const b=el("button",cls,txt); b.type="button"; if(fn) b.onclick=fn; return b; };
  const $=id=>document.getElementById(id);
  const MPIN=Math.min(...WORDS.map(w=>w.vp)), MPAX=Math.max(...WORDS.map(w=>w.vp));
  const myId=()=>{ let v=null; try{ v=sessionStorage.getItem("vs6_mpid"); if(!v){ v="m"+Math.random().toString(36).slice(2,9); sessionStorage.setItem("vs6_mpid",v); } }catch(e){ v=v||"m"+Math.random().toString(36).slice(2,9); } return v; };   // one id per tab
  const myWear=()=>{ try{ return C.safeWear(["neck","hat","face"].map(sl=>EQ[sl]).filter(k=>k&&OWN.has("hat:"+k))); }catch(e){ return []; } };
  const myRide=()=>{ try{ return rideOn()?(EQ.ride||""):""; }catch(e){ return ""; } };
  // v1.0.30: everything the others need to draw me exactly as I look: figure, outfit, golden look, race (run, car, horse) and ride
  const RTS={run:1,car:1,horse:1}, safeRt=r=>RTS[r]?r:"run", safeRide=r=>(window.PRIDES||[]).includes(r)?r:"";
  const myLook=()=>({char:me,wear:myWear(),ride:theme==="horse"?"":safeRide(myRide()),rt:safeRt(theme),gold:!!(window.GOLDON&&GOLDON())});
  const lookOf=m=>({char:C.safeChar(m.char),wear:C.safeWear(m.wear),rt:safeRt(m.rt),ride:safeRt(m.rt)==="horse"?"":safeRide(m.ride),gold:m.gold===true});
  const VFN={past:"Simple past",pp:"3rd form",both:"Simple past + 3rd form"};
  const cfgLabel=c=>(c.topic==="verbs"?"Irregular verbs · "+VFN[c.vform]:"Vocabulary")+" · up to p. "+c.page+" · "+LV[c.lvl].name;
  const wref=w=>{ if(w&&w.verb){ const v=VERBS.indexOf(w.verb); return v<0?null:{v,f:w.f}; } const k=WORDS.indexOf(w); return k<0?null:{w:k}; };
  const wget=r=>{ if(!r) return null; if(r.v!==undefined){ const v=VERBS[r.v]; if(!v) return null; return {verb:v, f:r.f, en:v.inf+" – "+v.past+(v.pp?" – "+v.pp:""), de:v.de, em:r.f==="past"?"⏮️":"✅", b:0, ex:"", x:""}; } return WORDS[r.w]||null; };

  let F=null;   // the room on this iPad
  // ---------- what the race core asks (js/18, js/28, js/37) ----------
  const MPR=window.MPR={ on:false,
    opps(){ return F ? F.players.filter(p=>p.id!==F.id).slice(0,2) : []; },
    rv(){ const o=MPR.opps(); return [0,1].map(k=>o[k]?o[k].char:"hare"); },
    nm(){ return MPR.opps().map(p=>p.name); },
    // Is a player more than a plain runner (ride, kart, horse, golden look)? Then all three are drawn as pictures, each in its lane:
    // a picture always lies above Rive's track, so a Rive runner could never stand in front of it. (v1.0.28 cut the runner's shape
    // out of the picture instead, which showed as an "invisible silhouette".)
    pic(k){ return !!MPR.opps()[k] && MPR.anyPic(); },
    isPic(k){ const p=MPR.opps()[k]; if(!p || !document.body.classList.contains("pp")) return false; const B=document.body.classList;
      return p.rt!=="run" || !!p.ride || !!p.gold || B.contains("th-car") || B.contains("th-phorse") || (p.char===me && !!(window.GOLDON&&GOLDON())); },
    anyPic(){ return MPR.isPic(0)||MPR.isPic(1)||(MPR.opps().length>0 && document.body.classList.contains("pp") && !!(window.prideOn&&prideOn())); },   // v1.0.31: also when I am the one on a ride (a plain rival was missing then)
    mePic(){ const B=document.body.classList; return MPR.on && MPR.anyPic() && !(window.prideOn&&prideOn()) && !B.contains("th-car") && !B.contains("th-phorse"); },
    fire(k){ const p=MPR.opps()[k], q=p&&F&&F.prog[p.id]; return !!q && (q.st||0)>=5 && !q.done && !document.body.classList.contains("focus"); },
    road(){ return !!(F && F.players[0] && F.players[0].rt==="car"); },
    wear(){ const o=MPR.opps(); return [0,1].map(k=>o[k]&&o[k].wear||[]); },
    place(){ return F && F.final ? F.final.indexOf(F.id)+1 : 0; },
    podium(){ if(!F || !F.final) return null; return F.final.map(id=>{ const p=F.players.find(x=>x.id===id)||{}; return {k:p.char||"fox", n:p.name||"?", me:id===F.id, wear:p.wear||[], gold:!!p.gold}; }); } };

  // ---------- connection ----------
  const send=(to,m)=>{ if(F && F.net) F.net.send(Object.assign({to},m)); };
  const pub=()=>F.players.map(({id,name,char,wear,ride,rt,gold,bot})=>({id,name,char,wear,ride,rt:rt||"run",gold:!!gold,bot:!!bot}));
  function openRoom(cfg){
    leaveRoom(true);
    const code=String(1000+Math.floor(Math.random()*9000));
    F={host:true, id:"host", code, cfg, phase:"lobby", players:[Object.assign({id:"host",name:nick()},myLook())], prog:{}, seen:{}};
    F.sent=null; F.net=NET.open("f"+code,"host",hostMsg); if(!F.net){ F=null; return toast("This device can’t open a race."); }
    F.hb=setInterval(()=>{ if(!F) return; send("all",{type:"hb"}); watch(); },4000);
    C.keepAwake(true); render();
  }
  function joinRoom(code,status){
    code=String(code||"").replace(/\D/g,"");
    if(code.length!==4) return status("Enter the 4-digit code.");
    const n=nick(); if(!n) return status("Enter a nickname.");
    if(C.rude(n)) return status("Please choose a different nickname.");
    leaveRoom(true);
    const id=myId(); F={host:false, id, code, phase:"join", players:[], prog:{}, seen:{}, last:Date.now()};
    F.net=NET.open("f"+code,id,guestMsg); if(!F.net){ F=null; return status("This device can’t join races."); }
    F.status=status; status("Connecting…");
    F.hello=()=>send("host",Object.assign({type:"hello",name:n,build:BUILD},F.sent=myLook()));
    F.hello();
    F.wait=setTimeout(()=>{ if(F && F.phase==="join"){ const st=F.status; leaveRoom(true); st("No race found with code "+code+". Check the code and try again."); } },/github\.io$/i.test(location.hostname)?20000:3500);
    F.hb=setInterval(()=>{ if(!F) return; send("host",{type:"ping"}); watch(); },4000);
  }
  function leaveRoom(quiet){
    if(!F) return; const f=F;
    if(f.host) send("all",{type:"closed"}); else send("host",{type:"leave"});
    clearInterval(f.hb); clearTimeout(f.wait); clearTimeout(f.endT); clearTimeout(f.botT); try{ f.net.close(); }catch(e){}
    F=null; C.keepAwake(false);
    if(MPR.on) endRace(); if(!quiet) render();
  }
  // the host passes every player's progress on; guests and host both draw it on the track
  function hostMsg(m){ if(!F) return; const from=m.from; F.seen[from]=Date.now();
    let p=F.players.find(x=>x.id===from);
    if(m.type==="hello" && !p && F.phase==="race"){ const nm=C.cleanName(m.name).toLowerCase(), now=Date.now();
      const q=F.players.find(x=>!x.bot && x.id!=="host" && String(x.name).toLowerCase()===nm && (x.gone || now-(F.seen[x.id]||0)>8000));
      if(q){ const old=q.id; rename(old,from); send("all",{type:"rename",from:old,to:from}); p=q; } }
    if(m.type==="hello"){
      if(m.build && BUILD && m.build!==BUILD) return send(from,{type:"reject",why:"version"});
      const name=C.cleanName(m.name); if(!name || C.rude(name)) return send(from,{type:"reject",why:"name"});
      if(p){ Object.assign(p,{name},lookOf(m)); p.gone=false; }
      else { if(F.phase!=="lobby") return send(from,{type:"reject",why:"started"});
        if(F.players.filter(x=>!x.bot).length>=MAXP) return send(from,{type:"reject",why:"full"});
        F.players.push(Object.assign({id:from,name},lookOf(m))); try{ sfx.coin(); }catch(e){} }
      send(from,{type:"welcome",name});
      if(F.phase==="lobby"){ lobbyAll(); render(); }
      else if(F.phase==="race"){ send(from,{type:"start",cfg:F.cfg,players:pub(),Q:F.Q,revAt:F.revAt,resume:true}); Object.keys(F.prog).forEach(id=>send(from,Object.assign({type:"prog",id},F.prog[id]))); }
      else if(F.phase==="done") send(from,{type:"final",order:F.final});
      return; }
    if(!p) return;
    if(m.type==="leave"){ if(F.phase==="lobby"){ F.players=F.players.filter(x=>x.id!==from); lobbyAll(); render(); } else { p.gone=true; progIn(from,{gone:true}); } return; }
    if(m.type==="ping"){ if(p.gone){ p.gone=false; } return; }
    if(m.type==="prog" && F.phase==="race") progIn(from,{d:+m.d||0,s:+m.s||0,st:+m.st||0,n:+m.n||0,done:!!m.done,ft:m.done?(F.prog[from]&&F.prog[from].ft)||Date.now():0,gone:false});
  }
  function guestMsg(m){ if(!F) return; F.last=Date.now();
    if(m.type==="reject"){ const st=F.status; leaveRoom(true);
      return st&&st(m.why==="full"?"This race is full (3 players).":m.why==="started"?"This race has already started. To come back, use the same nickname as before.":m.why==="version"?"Different game versions: please reload the page on both iPads.":"Please choose a different nickname."); }
    if(m.type==="welcome"){ clearTimeout(F.wait); if(F.phase==="join") F.phase="lobby"; store("vs6_crname",m.name); return; }
    if(m.type==="lobby"){ F.players=m.players; F.cfg=m.cfg; if(F.phase!=="race"||F.final){ if(MPR.on) endRace(); F.phase="lobby"; F.final=null; F.prog={}; if(vis()==="end"||vis()==="play") goPage(); render(); } else render(); syncLook(); return; }
    if(m.type==="start"){ F.players=m.players; F.cfg=m.cfg; F.Q=m.Q; F.revAt=m.revAt; if(m.resume && MPR.on) return; F.resume=!!m.resume; begin(); return; }
    if(m.type==="rename"){ if(m.to!==F.id) rename(m.from,m.to); render(); return; }
    if(m.type==="prog"){ if(m.id!==F.id) progIn(m.id,m,true); else if(F.resume){ F.resume=false; resumeAt(m); } return; }
    if(m.type==="final"){ applyFinal(m.order); return; }
    if(m.type==="closed"){ if(F.phase==="race") return hostLost(); const v=vis(); leaveRoom(true); toast("The race was closed."); if(v!=="end") goPage(); else render(); }
  }
  // v1.0.28: a player who comes back gets a new id: the progress moves with them
  function rename(a,b){ if(!F) return; const q=F.players.find(x=>x.id===a); if(q) q.id=b;
    if(F.prog[a]){ F.prog[b]=F.prog[a]; delete F.prog[a]; F.prog[b].gone=false; } if(F.applied && F.applied[a]!=null){ F.applied[b]=F.applied[a]; delete F.applied[a]; }
    if(F.seen) F.seen[b]=Date.now(); if(F.final) F.final=F.final.map(x=>x===a?b:x); }
  let synT=0; function syncLook(){ clearTimeout(synT); synT=setTimeout(()=>{ if(!F || F.phase!=="lobby" || PM) return; const l=myLook(), p=F.players.find(x=>x.id===F.id); if(!p) return;
      const k=x=>JSON.stringify([x.char,x.wear,x.ride,x.rt||"run",!!x.gold]); if(k(p)===k(l)) return; Object.assign(p,l); if(F.host) lobbyAll(); else if(F.hello) F.hello(); render(); },250); }
  { const a0=applyChar; applyChar=function(){ const r=a0.apply(this,arguments); if(F) syncLook(); return r; }; const s0=saveShop; saveShop=function(){ const r=s0.apply(this,arguments); if(F) syncLook(); return r; }; }
  function lobbyAll(){ send("all",{type:"lobby",players:pub(),cfg:F.cfg}); }
  // someone left or the iPad went to sleep: in the lobby they are taken out, in a race their runner stops
  function watch(){ if(!F) return; const now=Date.now();
    if(F.host){ F.players.forEach(p=>{ if(p.bot || p.id==="host") return; const t=F.seen[p.id]||now; if(now-t>GONE_MS && !p.gone){ p.gone=true;
        if(F.phase==="lobby"){ F.players=F.players.filter(x=>x!==p); lobbyAll(); render(); } else progIn(p.id,{gone:true}); } }); }
    else if(F.phase!=="join" && !F.hostGone && now-F.last>GONE_MS*1.5){ if(F.phase==="race") return hostLost(); const v=vis(); leaveRoom(true); toast("Lost the connection."); if(v!=="end") render(); } }
  // a race goes on without the host: this iPad decides the order itself when it is through
  function hostLost(){ if(!F || F.hostGone) return; F.hostGone=true; clearInterval(F.hb); const h=F.prog.host; if(h && !h.done) h.gone=true;
    toast("Lost the connection to "+((F.players[0]||{}).name||"the host")+" – keep racing!"); if(F.waiting) decide(true); }

  // ---------- the race ----------
  function startRace(){ if(!F || !F.host) return;
    const humans=F.players.filter(p=>!p.bot);
    if(humans.length<2) return;
    F.players=humans.slice(0,MAXP);
    if(F.players.length===2 && F.cfg.cpu){ const c=botChar(F.players); F.players.push({id:"bot",name:CHARS[c].name,char:c,wear:[],ride:"",rt:F.players[0].rt||"run",bot:true}); }
    begin(); }
  const botChar=P=>{ const used=P.map(p=>p.char); return ["hare","panda","fox","cat","frog","penguin"].find(k=>!used.includes(k))||"hare"; };
  // v1.0.27: the race runs on the host's map. A map this iPad doesn't own is lent for the race only and never saved.
  let MAPK=null;
  function mapSwap(m){ EQ.track=m; if(m && !MAPK.had) OWN.add("track:"+m); }
  function mapBack(){ const m=EQ.track; if(m && !MAPK.had) OWN.delete("track:"+m); EQ.track=MAPK.t; }
  function mapOn(m){ mapOff(true); if(m==null) return; if(m===(trackOn()?EQ.track:"")) return; MAPK={t:EQ.track,had:!m||OWN.has("track:"+m),m}; mapSwap(m); }
  function mapOff(quiet){ if(!MAPK) return; mapBack(); MAPK=null; if(!quiet) try{ applyChar(); }catch(e){} }
  { const ss=saveShop; saveShop=function(){ if(!MAPK) return ss.apply(this,arguments); mapBack(); try{ return ss.apply(this,arguments); } finally{ mapSwap(MAPK.m); } }; }
  // v1.0.30: the class race's figures (js/99: runner, ride, kart, horse, golden look, with outfit and streak effect) in the lanes
  function laneFig(o,p,fi){ if(!o) return; const sig=p?[p.char,p.ride,p.rt,p.gold,(p.wear||[]).join()].join("|"):"";
      if((o.dataset.rr||"")!==sig){ o.dataset.rr=sig; o.querySelectorAll(".rvfig").forEach(x=>x.remove()); o.classList.toggle("rvride",!!p);
        if(p){ const w=el("div","rvfig crrun"), f=window.CRBOARD.fig(p.char,p.ride,p.rt,p.wear,p.gold); w.classList.toggle("crfx",!!f.dataset.fx); w.append(f); o.append(w); } }
      const w=p&&o.querySelector(".rvfig"); if(w){ if(w.classList.contains("fire")!==fi) w.classList.toggle("fire",fi);
        const f=w.firstChild, h=f.offsetHeight; if(f.dataset.fx && h && w.dataset.h!==String(h)+fi){ w.dataset.h=String(h)+fi; window.CRBOARD.fxBox(f); } } }
  function rideLanes(){ [0,1].forEach(k=>laneFig($("o"+(k+1)),MPR.on&&MPR.pic(k)?MPR.opps()[k]:null,MPR.fire(k)));
    const t=$("trk"); laneFig($("runner"),MPR.mePic()?myLook():null,!!t&&t.classList.contains("fire")); }
  // lanes whose Rive rival is hidden (no player, or a picture); .me: my own Rive runner too
  window.RVOFF=()=>{ if(!MPR.on) return []; const o=MPR.opps(), r=[]; [0,1].forEach(k=>{ if(!o[k] || MPR.pic(k)) r.push(k+1); }); try{ rideLanes(); }catch(e){} r.me=MPR.mePic(); return r; };
  function begin(){
    const c=F.cfg; F.phase="race"; F.final=null; F.prog={}; F.applied={}; F.waiting=false; F.hostGone=false; F.players.forEach(p=>{ F.prog[p.id]={d:0,s:0,st:0,done:false,ft:0,gone:!!p.gone}; });
    if(!F.keep) F.keep={topic,vform,lvl,L,page};
    if(!F.host) mapOn(c.map==null?null:c.map);
    document.body.classList.remove("norivals");   // "Race without rivals" is a setting for the single race
    { const q=F.players.find(p=>p.id===F.id); if(q && F.phase==="race") Object.assign(q,myLook()); }
    document.body.classList.toggle("mp1",F.players.filter(p=>p.id!==F.id).length<2);
    topic=c.topic; vform=c.vform; lvl=c.lvl; L=LV[c.lvl]; page=c.page;
    const last=store("vs6_last"); MPR.on=true; applyTheme(); F.coinF=dayCount()>DAYFULL?.25:1;
    hidePanels();
    try{ applyChar(); }catch(e){}
    start(false);
    try{ if(last!=null) store("vs6_last",last); }catch(e){}
    if(F.host){ F.Q=qs.map(q=>({r:wref(q.w),t:q.t})); F.revAt=revAt; send("all",{type:"start",cfg:c,players:pub(),Q:F.Q,revAt}); botRun(); }
    else { const list=(F.Q||[]).map(x=>({w:wget(x.r),t:x.t})).filter(x=>x.w); if(list.length){ qs=list; goalN=qs.length; setTiers(goalN); revAt=F.revAt==null?99:F.revAt; renderTop(); moveFox(); moveHare(); } }
    if($("tkname")){ $("tkname").innerHTML="<b>You</b> vs "; $("tkname").append(MPR.nm().join(" & ")); }
    { let cd=$("mpcode"); if(!cd){ cd=el("span","mpcodechip"); cd.id="mpcode"; const pt=$("pts"); if(pt) pt.before(cd); } cd.innerHTML=""; cd.append(el("small",null,"Code"),el("b",null,F.code)); cd.title="Lost the connection? Join again with this code and the same nickname."; }
  }
  // back in the race after a lost connection: where the host saw you last (right answers, points, questions done)
  function resumeAt(m){ try{ if(!MPR.on || !(+m.d||+m.n)) return; dist=Math.min(goalN,+m.d||0); score=+m.s||0; i=Math.max(0,Math.min(qs.length-1,+m.n||dist));
      const pt=$("pts"); if(pt){ pt.dataset.v=score; pt.textContent=score; } moveFox(); moveHare(); renderTop(); if(!locked && !$("card").hidden) next();
      toast("Welcome back – you’re racing again!"); }catch(e){} }
  function dayCount(){ const d=new Date().toDateString(); let o={}; try{ o=JSON.parse(store("vs6_mpday")||"{}"); }catch(e){} if(o.d!==d) o={d,n:0}; o.n++; store("vs6_mpday",JSON.stringify(o)); return o.n; }
  // the computer runner (two players): the host lets it answer at a level-like pace and passes it on like a player
  function botRun(){ const b=F.players.find(p=>p.bot); if(!b) return; let n=0; const N=F.Q.length;
    const step=()=>{ if(!F || F.phase!=="race") return; n++; const pr=F.prog.bot; const d=pr.d+(Math.random()<BOTP[F.cfg.lvl]?1:0);
      progIn("bot",{d,s:pr.s+(d>pr.d?100:0),st:0,done:n>=N,ft:n>=N?Date.now():0});
      if(n<N) F.botT=setTimeout(step,(BOTT[F.cfg.lvl]||5.5)*1000*(.75+Math.random()*.6)); };
    F.botT=setTimeout(step,1500+(BOTT[F.cfg.lvl]||5.5)*1000*(.75+Math.random()*.5)); }
  function progIn(id,m,relayed){ if(!F || F.phase!=="race") return; const pr=F.prog[id]||(F.prog[id]={d:0,s:0,st:0,done:false,ft:0});
    ["d","s","st","n","done","ft","gone"].forEach(k=>{ if(m[k]!==undefined) pr[k]=m[k]; });
    if(F.host && !relayed) send("all",Object.assign({type:"prog",id},pr));
    // only the step is added: the race camera (js/113) eases a jump in, as it does for the computer rivals
    const k=MPR.opps().findIndex(p=>p.id===id); if(k>=0 && MPR.on){ const ap=F.applied||(F.applied={}), dd=(pr.d||0)-(ap[id]||0); ap[id]=pr.d||0; if(dd) oppD[k]=Math.max(0,Math.min(goalN,oppD[k]+dd)); moveHare(); }
    waitText(); check(); }
  function myProg(done){ if(!F || F.phase!=="race") return; const m={d:dist,s:score,st:streak,n:i,done:!!done};
    if(F.host){ progIn("host",Object.assign(m,{ft:done?(F.prog.host.ft||Date.now()):0})); } else { F.prog[F.id]=Object.assign(F.prog[F.id]||{},m); send("host",Object.assign({type:"prog"},m)); } }
  // the host ends the race when every player is through (or gone), at the latest 2½ minutes after the first one
  function check(){ if(!F || !F.host || F.phase!=="race") return; const P=F.players.filter(p=>!p.bot), pr=F.prog;
    const allIn=P.every(p=>pr[p.id] && (pr[p.id].done || pr[p.id].gone));
    if(P.some(p=>pr[p.id]&&pr[p.id].done) && !F.endT) F.endT=setTimeout(()=>{ if(F && F.phase==="race") decide(); },END_WAIT);
    if(allIn) decide(); }
  function decide(local){ if(!F || F.phase!=="race") return; const pr=F.prog;
    const order=F.players.map(p=>p.id).sort((a,b)=>{ const A=pr[a]||{}, B=pr[b]||{}; return (B.d||0)-(A.d||0) || (A.ft||9e15)-(B.ft||9e15) || (B.s||0)-(A.s||0); });
    if(!local) send("all",{type:"final",order}); applyFinal(order); }
  function applyFinal(order){ if(!F || !Array.isArray(order)) return; clearTimeout(F.endT); clearTimeout(F.botT);
    F.final=order.filter(id=>F.players.some(p=>p.id===id)); F.phase="done";
    if(!MPR.on) return;
    MPR.opps().forEach((p,k)=>{ const pr=F.prog[p.id]; if(pr) oppD[k]=Math.min(goalN,pr.d); });
    if(F.waiting){ F.waiting=false; fin0(); } else if(vis()==="play"){ toast("The race is over!"); fin0(); } }
  // own answers go out at once
  const an0=answer; answer=function(){ const r=an0.apply(this,arguments); try{ if(MPR.on) myProg(false); }catch(e){} return r; };
  // at the end of the questions you wait at the finish until the others are through
  const fin0=finish; finish=function(){ if(!MPR.on || !F) return fin0.apply(this,arguments);
    if(F.final) return fin0.apply(this,arguments);
    if(F.waiting) return; F.waiting=true;
    try{ cancelAnimationFrame(raf); setKb(false); sheetClose(); $("card").hidden=true; goalPose(dist>=goalN); }catch(e){}
    $("ans").innerHTML='<div class="cd mpwait"><b>Finished!</b><p></p></div>'; waitText();
    myProg(true); if(F.hostGone) decide(true); else check(); };
  function waitText(){ const p=document.querySelector("#ans .mpwait p"); if(!p || !F) return;
    const left=F.players.filter(x=>x.id!==F.id && !x.bot && F.prog[x.id] && !F.prog[x.id].done && !F.prog[x.id].gone).map(x=>x.name);
    p.textContent=left.length?"Waiting for "+left.join(" and ")+"…":"Everybody is through!"; }
  // coins: a quarter after the first 5 races with friends of the day
  const ac0=addCoins; addCoins=function(n){ if(MPR.on && F && F.coinF<1) n=n*F.coinF; return ac0.call(this,n); };
  function endRace(){ MPR.on=false; { const cd=$("mpcode"); if(cd) cd.remove(); } mapOff(true); document.body.classList.remove("mp1"); try{ document.body.classList.toggle("norivals",store("vs6_norivals")==="1"); }catch(e){} try{ rideLanes(); }catch(e){} if(F && F.keep){ ({topic,vform,lvl,L,page}=F.keep); F.keep=null; } else if(MPR.keep){ ({topic,vform,lvl,L,page}=MPR.keep); }
    try{ applyChar(); updRules(); }catch(e){} document.body.classList.remove("mpend");
    const a=$("again"), a2=$("again2"), ch=$("change"); if(a){ a.textContent=TXT.again; a.disabled=false; } if(a2) a2.textContent=TXT.again2; if(ch) ch.textContent=TXT.change; }
  const TXT={}; ["again","again2","change"].forEach(k=>{ const b=$(k); TXT[k]=b?b.textContent:""; });
  // the result page: "Race again" (host) or waiting for the host, and "Leave"
  const se0=showEnd; showEnd=function(){ const r=se0.apply(this,arguments); try{ if(MPR.on && F){ document.body.classList.add("mpend");
      endButtons(); if(F.hostGone) toast("The connection broke – other devices may show a different order."); else if(F.coinF<1) toast("Races with friends give full coins "+DAYFULL+" times a day"); } }catch(e){} return r; };
  function endButtons(){ const a=$("again"), a2=$("again2"); if(!a||!a2) return;
    a.textContent=F&&F.host?"Race again":F&&F.hostGone?"Race over":"Waiting for "+((F&&F.players[0]||{}).name||"the host")+"…"; a.disabled=!(F&&F.host);
    a2.textContent="Leave"; const ch=$("change"); if(ch) ch.textContent="Leave"; }
  document.addEventListener("click",e=>{ if(!MPR.on) return; const b=e.target.closest&&e.target.closest("#again,#again2,#change,#doquit"); if(!b) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if(b.id==="again"){ if(F && F.host){ rematch(); } return; }
    if(b.id==="doquit"){ $("quitm").classList.add("hidden"); runId++; paused=false; cancelAnimationFrame(raf); locked=true; trackMode(null); document.body.classList.remove("onfire"); }
    MPR.keep=F&&F.keep; leaveRoom(true); MPR.keep=null; endRace(); goPage(); render(); },true);
  function rematch(){ if(!F) return; F.phase="lobby"; F.final=null; F.prog={}; F.players=F.players.filter(p=>!p.bot && !p.gone); endRace(); lobbyAll(); goPage(); render(); syncLook(); }
  function goPage(){ document.body.classList.remove("mpend"); trackMode(null); show("class"); view="friends"; draw(); }

  // ---------- the Together page (js/112's Class page) ----------
  const sec=$("class"); if(!sec) return;
  const body=sec.querySelector(".clbody"), pop=$("hp-class"), bar=$("tabbar"), cb=bar&&bar.querySelector('[data-tab="class"]');
  const h1=$("clh"); if(h1) h1.textContent="Together";
  if(cb){ cb.innerHTML='<svg class="tbi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.5" cy="8.5" r="3.3"/><path d="M2.8 19.5c.6-3.4 2.9-5.3 5.7-5.3s5.1 1.9 5.7 5.3"/><circle cx="16.6" cy="7.2" r="2.7"/><path d="M15.4 12.6c.4-.1.8-.1 1.2-.1 2.4 0 4.3 1.6 4.8 4.6"/></svg><span class="tbl">Together</span>'; }
  const vis=()=>(document.querySelector("main > section:not(.hidden)")||{}).id;
  let view="hub";
  const hub=el("div","mphub"), clsP=el("div","mppanel mpcls"), frP=el("div","mppanel mpfr");
  const card=(img,t,v)=>{ const b=btn("mpcard",null,()=>{ view=v; draw(); if(v==="class") C.open(); });
    const i=el("img"); i.src=img; i.alt=""; i.loading="lazy"; b.append(i,el("b",null,t)); return b; };
  hub.append(card("img/mp_friends.jpg","Race your friends","friends"),card("img/mp_class.jpg","Class race","class"));
  const back=()=>btn("iconbtn mpback","←",()=>{ view="hub"; draw(); });
  { const b=back(); b.setAttribute("aria-label","Back"); clsP.append(b); }
  const art=body.querySelector(".clart"); if(art) art.remove();
  if(pop) clsP.append(pop);
  body.append(hub,clsP,frP);
  function hidePanels(){ /* the race takes the screen; the page is drawn again when it comes back */ }
  function draw(){ hub.hidden=view!=="hub"; clsP.hidden=view!=="class"; frP.hidden=view!=="friends"; if(view==="friends") render();
 }
  // the tab opens the two big pictures (or the room you are in)
  if(cb) cb.onclick=()=>{ const open=()=>{ show("class"); view=F?"friends":"hub"; draw(); };
    if(vis()==="class"){ view=F?"friends":"hub"; draw(); return; }
    document.documentElement.classList.add("vt-tab"); (window.flow?window.flow(open):open()); setTimeout(()=>document.documentElement.classList.remove("vt-tab"),900); };
  const nick=()=>C.cleanName(store("vs6_crname")||"");
  // v1.0.25: creating a race and changing your racer use the single race's own pages (#pick, #start) instead of a form
  const pickS=$("pick"), startS=$("start"), goB=$("go"), ph1=pickS&&pickS.querySelector(".headrow h1"), PH1=ph1?ph1.textContent:"";
  const MAPIMG={classic:"pp",desert:"museum",beach:"london",autumn:"autumn",winter:"winter",night:"night",candy:"candy",space:"space"};
  const mapNow=()=>{ const m=(window.PAPERMAP&&PAPERMAP())||"meadow"; return m==="meadow"?"pp":m; };
  const flowGo=(fn,back)=>window.flow?window.flow(fn,back):fn();
  let PM=null, PMcb=null, PMab=null;   // "host": create a race · "look": change character, race and map
  const pbk=btn("iconbtn mppback","←",()=>pmDone(false)); pbk.setAttribute("aria-label","Back"); if(ph1) ph1.before(pbk);
  const look=el("div","mplook"), sft=startS&&startS.querySelector(".foot"); if(sft) sft.before(look);
  const opt=(on,src,txt,fn)=>{ const b=btn("mplopt"+(on?" on":""),null,()=>{ fn(); try{ sfx.tap(); }catch(e){} drawLook(); }); b.setAttribute("aria-pressed",String(on));
    const i=el("img"); i.alt=""; i.src=src; i.loading="lazy"; b.append(i,el("span",null,txt)); return b; };
  function drawLook(){ look.innerHTML=""; if(!PM) return;
    const row=(t,items,hint)=>{ const r=el("div","mplrow"); r.append(el("h2",null,t)); const g=el("div","mplopts"); items.forEach(x=>g.append(x)); r.append(g); if(hint) r.append(el("p","mplhint",hint)); look.append(r); };
    if(PM==="look"){ const runImg=(document.querySelector('#pick .rc-s[data-t="run"] img')||{}).src||"img/card_run.webp";
      row("Race",[["run","Running"],["car","Car race"],["horse","Horse race"]].map(([t,n])=>opt(theme===t,t==="run"?runImg:"img/card_"+t+".webp",n,()=>{
        const pc=document.querySelector(`.pickc[data-t="${t}"]`); if(pc) pc.click(); else { theme=t; store("vs6_theme",t); applyTheme(); } }))); }
    if(PM==="look" && OWN.has("char:gold")) row("Look",[false,true].map(g=>{ const b=opt(!!EQ.gold===g,"",g?"Golden":"Normal",()=>{ EQ.gold=g; saveShop(); try{ applyChar(); }catch(e){} }); b.classList.add("mpgold"); const i=b.querySelector("img"); i.src="img/run_"+me+".webp"; if(g) NEWFOX.make("run_"+me,["gold"]).then(u=>{ i.src=u.url; }).catch(()=>{}); return b; }));
    { const cp=C.pupil&&C.pupil(); if(PM==="look" && cp && cp.map){ row("Map",[opt(true,"img/"+(cp.map==="meadow"?"pp":cp.map)+"_scene.webp",C.MAPS[cp.map]||"",()=>{})],"Your teacher chooses the map."); return; } }
    if(F && !F.host){ const m=(F.cfg&&F.cfg.map)||"classic", n=(SHOP.track.find(([id])=>id===m)||[0,"Meadow"])[1]; row("Map",[opt(true,"img/"+MAPIMG[m]+"_scene.webp",n,()=>{})],((F.players[0]||{}).name||"The host")+" chooses the map."); return; }
    const own=SHOP.track.filter(([id])=>id==="classic"||OWN.has("track:"+id));
    row("Map",own.map(([id,n])=>opt(id==="classic"?!trackOn():EQ.track===id,"img/"+MAPIMG[id]+"_scene.webp",n,()=>{
      EQ.track=id==="classic"?"":id; saveShop(); try{ applyChar(); }catch(e){} try{ updRules(); }catch(e){} try{ pickFox(); }catch(e){} })),own.length<2?"More maps in the shop.":""); }
  const TTL=()=>({vocab:"Vocabulary",verbs:"Irregular verbs",listen:"Listen & spell"}[topic]||"Vocabulary")+" · "+({run:"Running",car:"Car race",horse:"Horse race"}[theme]||"Running");
  function goFix(){ if(!PM||!goB) return; const t=$("thname");
    if(PM==="look"){ const ok=charOwned(me); goB.disabled=!ok; goB.textContent=ok?"Done":"Choose another character"; if(t) t.textContent="My racer"; }
    else { if(!goB.disabled) goB.textContent="Open the race"; if(t) t.textContent="Friend race"; } }
  const urF=updRules; updRules=function(){ const r=urF.apply(this,arguments); try{ goFix(); }catch(e){} return r; };
  const acF=applyChar; applyChar=function(){ const r=acF.apply(this,arguments); try{ goFix(); }catch(e){} return r; };
  const atF=applyTheme; applyTheme=function(){ const r=atF.apply(this,arguments); try{ goFix(); }catch(e){} return r; };
  const apF=applyTopic; applyTopic=function(){ const r=apF.apply(this,arguments); try{ goFix(); }catch(e){} return r; };
  const pgIn=$("page"), PGPH=pgIn?pgIn.placeholder:"";
  function pmEnter(mode,cb,abort){ if(pgIn) pgIn.placeholder="Page";
    PM=mode; PMcb=cb||null; PMab=abort||null; document.body.classList.add("mpp","mpp-"+mode); if(ph1) ph1.textContent="Friend race";
    if(mode==="host" && topic!=="vocab" && topic!=="verbs"){ topic="vocab"; store("vs6_topic",topic); try{ applyTopic(); }catch(e){} }
    const lv=$("levels"), col=lv&&lv.parentNode; if(mode==="host" && col) col.append(look); else if(sft) sft.before(look);
    drawLook(); flowGo(()=>{ show(mode==="look"?"start":"pick"); goFix(); window.scrollTo(0,0); }); }
  function pmClear(){ if(!PM) return null; if(pgIn) pgIn.placeholder=PGPH; const r=[PMcb,PMab]; PM=null; PMcb=PMab=null; document.body.classList.remove("mpp","mpp-host","mpp-look"); if(ph1) ph1.textContent=PH1;
    look.innerHTML=""; try{ updRules(); }catch(e){} { const t=$("thname"); if(t) t.textContent=TTL(); } return r; }
  function pmDone(ok,after){ if(!PM) return; flowGo(()=>{ const r=pmClear()||[]; if(r[0]) r[0](ok); else { show("class"); view="friends"; draw(); } if(after) after(); },true); }
  window.RACERLOOK=(cb,abort)=>pmEnter("look",cb,abort);
  window.RACERLOOK_END=()=>{ const r=pmClear(); if(r && r[1]) r[1](); };
  if(goB) goB.addEventListener("click",e=>{ if(!PM) return; e.stopImmediatePropagation(); e.preventDefault();
    if(PM==="host"){ if(goB.disabled) return; const c={topic:topic==="verbs"?"verbs":"vocab",vform,lvl,page,map:trackOn()?EQ.track:"",cpu:false}; pmDone(true,()=>openRoom(c)); }
    else pmDone(true); },true);
  { const bk=$("back"); if(bk) bk.addEventListener("click",e=>{ if(PM!=="look") return; e.stopImmediatePropagation(); e.preventDefault(); pmDone(false); },true); }
  if(bar) bar.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("button[data-tab]"); if(!b||!PM) return; const r=pmClear(); if(r && r[1]) r[1](); },true);
  function changeRacer(){ pmEnter("look",()=>{ show("class"); view="friends";
      if(F){ const p=F.players.find(x=>x.id===F.id); if(p) Object.assign(p,myLook()); if(F.host){ if(F.cfg) F.cfg.map=trackOn()?EQ.track:""; lobbyAll(); } else if(F.hello) F.hello(); }
      draw(); }); }

  const unitOf=pg=>Math.max(...WORDS.filter(w=>w.vp<=pg).map(w=>w.b));
  function banner(src){ const f=el("div","mpban"), i=el("img"); i.src=src; i.alt=""; f.append(i); return f; }
  function render(){ if(view!=="friends") return; frP.innerHTML=""; const b=back(); b.setAttribute("aria-label","Back"); frP.append(b);
    const box=el("div","mpbox mpwide"); frP.append(box);
    if(F && F.phase!=="join") return lobby(box);
    home(box); }
  function home(box){ const J=C.joinForm({title:"Friend race",len:4,blue:true,pals:2,name:v=>store("vs6_crname",v),go:(c,n,say)=>{ store("vs6_crname",n); joinRoom(c,say); }});
    const mk=btn("ghost mpmake","Create a race",()=>{ if(!nick()){ J.st.textContent="Enter a nickname."; return; } if(C.rude(nick())){ J.st.textContent="Please choose a different nickname."; return; } pmEnter("host"); });
    J.side.append(el("div","mpor","or"),mk); box.append(J.f); }
  function chips(c){ const w=el("div","mpchips"), chip=(ic,t)=>{ const s=el("span","mpchip"); if(ic){ const i=el("img"); i.src=ic; i.alt=""; s.append(i); } s.append(el("b",null,t)); w.append(s); };
    if(c.topic==="verbs"){ chip("img/ic_verbs.webp","Irregular verbs"); chip(null,VFN[c.vform]+" · up to p. "+c.page); }
    else { chip("img/ic_book.webp","Vocabulary"); chip(null,"Unit "+unitOf(c.page)+" · up to p. "+c.page); }
    chip(null,LV[c.lvl].name); return w; }
  function lobby(box){ const w=el("div","mplobby"), P=F.players.filter(p=>!p.bot);
    const sc=el("div","mpscene"); { const m=F.cfg?MAPIMG[F.cfg.map||"classic"]||"pp":mapNow(); sc.append(C.stage(m==="pp"?"meadow":m)); }
    const cpu=!!(F.cfg&&F.cfg.cpu) && P.length<MAXP; let plus=false;
    for(let k=0;k<MAXP;k++){ const p=P[k];
      if(p){ const s=el("div","mpr"+(p.id===F.id?" me":"")); const i=window.CRBOARD.pic(p.char,p.ride,p.rt,"mpfig",p.wear,p.gold); s.append(i,el("span","tag",p.name+(p.id===F.id?" (you)":""))); sc.append(s); continue; }
      if(cpu && k===P.length){ const c=botChar(P), s=F.host?btn("mpr cpu"):el("div","mpr cpu"); const i=window.CRBOARD.pic(c,"",(P[0]||{}).rt,"mpfig",[]); s.append(i,el("span","tag","Computer"));
        if(F.host){ s.append(el("b","mpx","×")); s.setAttribute("aria-label","Remove the computer runner"); s.onclick=()=>{ F.cfg.cpu=false; try{ sfx.tap(); }catch(e){} lobbyAll(); render(); }; }
        sc.append(s); continue; }
      if(F.host && !cpu && !plus){ plus=true; const s=btn("mpr free add"); s.append(el("i",null,"+"),el("span","tag","Add CPU")); s.setAttribute("aria-label","Add a computer runner");
        s.onclick=()=>{ F.cfg.cpu=true; try{ sfx.tap(); }catch(e){} lobbyAll(); render(); }; sc.append(s); continue; }
      const s=el("div","mpr free"); s.append(el("i",null,"?"),el("span","tag","Free")); sc.append(s); }
    const ch=btn("mpchange",null,changeRacer); ch.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg><span>My racer</span>'; ch.setAttribute("aria-label","Change my racer"); sc.append(ch);
    w.append(sc);
    const low=el("div","mplow"), board=el("div","cjboard blue mpboard"), side=el("div","mpside");
    if(F.host){ board.append(el("span","cjl","Race code"),C.codeSlots(F.code,4)); board.setAttribute("role","img"); board.setAttribute("aria-label","Race code "+F.code.split("").join(" ")); }
    else board.append(el("b","mpwaitt","Waiting for "+((P[0]||{}).name||"the host")+" to start…"));
    if(F.cfg) side.append(chips(F.cfg));
    const row=el("div","mpbtns"); row.append(btn("mpclose",F.host?"Close the race":"Leave the race",()=>{ leaveRoom(); }));
    if(F.host){ const go=btn("primary","Start the race",startRace); go.disabled=P.length<2; row.append(go); }
    side.append(row); low.append(board,side); w.append(low);
    box.append(w); }
  // back from a race on the page: the room again
  const sh=show; show=function(id){ if(PM && id!=="pick" && id!=="start"){ const q=pmClear(); if(q && q[1]) setTimeout(q[1],0); }
    const r=sh.apply(this,arguments); if(id==="class") draw();
    if(PM && id==="start"){ try{ goFix(); }catch(e){} setTimeout(()=>{ try{ goFix(); }catch(e){} },0); }
    if(PM && bar){ bar.querySelectorAll("button[data-tab]").forEach(b=>{ if(b.dataset.tab==="class") b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); }); } if(MPR.on && id!=="play" && id!=="end" && F && F.phase!=="race"){ endRace(); } return r; };
  draw();
}catch(e){ console.log("friend race",e); } })();

/* ==== js/120-graphics-level.js ==== */
// v1.0.32: smooth races on older iPads. Three levels: 0 = full, 1 = lower resolution and fewer effects, 2 = lower still and an even
// 30 pictures a second. The level is measured during a race and kept for a week; ?gfx=0..2 in the address sets it by hand.
(function(){ try{
  const oR=window.requestAnimationFrame.bind(window), oC=window.cancelAnimationFrame.bind(window), KEY="vs6_gfx2", WEEK=6048e5, DPR=[2,1.5,1.1];
  let forced=null, saved=0;
  try{ const m=/[?&]gfx=([012])/.exec(location.search); if(m) forced=+m[1]; const v=JSON.parse(localStorage.getItem(KEY)||"null"); if(v && Date.now()-v.t<WEEK) saved=Math.max(0,Math.min(2,v.l|0)); }catch(e){}
  const G=window.GFX={ level:0,
    dpr:()=>Math.min(window.devicePixelRatio||1,DPR[G.level]),
    set(l){ G.level=l; document.body.classList.toggle("lite",l>0); document.body.classList.toggle("lite2",l>1); } };
  // even 30 pictures a second on level 2: all frame work of the game runs together on every second screen refresh
  let q=new Map(), cur=null, id=1e9, armed=false, last=-1e9;
  const arm=()=>{ if(!armed){ armed=true; oR(pump); } };
  function pump(t){ armed=false; if(t-last<24){ arm(); return; } last=t; cur=q; q=new Map(); cur.forEach((f,k)=>{ try{ f(t); }catch(e){ setTimeout(()=>{ throw e; }); } }); cur=null; }
  window.requestAnimationFrame=f=>{ if(G.level<2) return oR(f); q.set(++id,f); arm(); return id; };
  window.cancelAnimationFrame=k=>{ if(k>=1e9){ q.delete(k); if(cur) cur.delete(k); } else oC(k); };
  G.set(forced!=null?forced:saved);
  // measuring: 90 pictures in a running race; when most of them come late, one level down
  let n=[], prev=0, wait=0;
  const racing=()=>{ if(document.hidden) return false; const t=document.getElementById("trk"); if(document.body.classList.contains("racing") && t && t.classList.contains("hidden")===false && !document.body.classList.contains("rvintro")) return true; const c=document.querySelector(".crtrk.rvon"); return !!(c && c.offsetWidth); };
  function meter(t){ if(G.level<2) oR(meter); else return;
    if(!racing()){ n=[]; prev=0; wait=t+2500; return; } if(t<wait){ prev=t; return; }
    const d=t-prev; prev=t; if(d>400) return; n.push(d); if(n.length<90) return;
    const s=n.sort((a,b)=>a-b), mid=s[45], hi=s[72]; n=[]; if(mid>21 || hi>30){ G.set(G.level+1); wait=t+2500; try{ localStorage.setItem(KEY,JSON.stringify({l:G.level,t:Date.now()})); }catch(e){} } }
  if(forced==null) oR(meter);
}catch(e){ console.log("graphics level",e); } })();

/* ==== js/121-keyboard.js ==== */
// v1.0.32: the game's own keyboard for typed answers on touch screens. The iPad's keyboard takes more than half of the screen in
// landscape and covered the question; this one is three low rows, and the track gives up just as much height as is missing.
// A real keyboard connected to the iPad still works.
(function(){ try{
  const KEYS=[["q","w","e","r","t","z","u","i","o","p","back"],["a","s","d","f","g","h","j","k","l","'","-"],["y","x","c","v","b","n","m","space","ok"]];
  const IC={back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h12v14H8l-6-7z"/><path d="M11 9.5l5 5M16 9.5l-5 5"/></svg>', ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>', space:""}, NAME={back:"Delete",ok:"Check",space:"Space","'":"Apostrophe","-":"Hyphen"};
  let box=null, inp=null, go=null, rep=0, chk=0;
  const V=window.VK={ on:false, use:()=>!!window.VKTEST||(typeof COARSE!=="undefined"&&COARSE), show, hide };
  function build(){ box=document.createElement("div"); box.id="vk"; box.setAttribute("role","group"); box.setAttribute("aria-label","Keyboard");
    KEYS.forEach(r=>{ const d=document.createElement("div"); d.className="vkr"; r.forEach(k=>{ const b=document.createElement("button"); b.type="button"; b.tabIndex=-1; b.className="vkk"+(k.length>1?" vk-"+k:""); b.dataset.k=k; if(k in NAME) b.setAttribute("aria-label",NAME[k]); if(k in IC) b.innerHTML=IC[k]; else b.textContent=k; d.append(b); }); box.append(d); });
    // the key counts when it is touched, so fast typing with several fingers works; the field keeps its cursor
    box.addEventListener("pointerdown",e=>{ e.preventDefault(); const b=e.target.closest(".vkk"); if(!b) return; b.classList.add("dn"); press(b.dataset.k); if(b.dataset.k==="back"){ clearTimeout(rep); rep=setTimeout(function f(){ press("back"); rep=setTimeout(f,90); },420); } });
    ["mousedown","touchstart"].forEach(t=>box.addEventListener(t,e=>{ if(e.cancelable) e.preventDefault(); },{passive:false}));
    const up=()=>{ clearTimeout(rep); box.querySelectorAll(".dn").forEach(b=>b.classList.remove("dn")); }; ["pointerup","pointercancel"].forEach(t=>window.addEventListener(t,up));
    box.addEventListener("click",e=>{ if(e.detail===0){ const b=e.target.closest(".vkk"); if(b) press(b.dataset.k); } });   // screen readers
    document.body.append(box); }
  function press(k){ if(!V.on || !inp || inp.disabled) return; if(k==="ok"){ const g=go; if(g) g(); return; }
    const L=inp.value.length, act=document.activeElement===inp; let a=act&&inp.selectionStart!=null?inp.selectionStart:L, b=act&&inp.selectionEnd!=null?inp.selectionEnd:L;
    if(k==="back"){ if(a===b){ if(!a) return; a--; } inp.setRangeText("",a,b,"end"); } else { if(L>=40) return; inp.setRangeText(k==="space"?" ":k,a,b,"end"); }
    inp.dispatchEvent(new Event("input",{bubbles:true})); if(!act) try{ inp.focus({preventScroll:true}); }catch(e){} }
  const strip=()=>document.querySelector("#crp .crtrk.crmine")&&inp&&inp.closest("#crp")?document.querySelector("#crp .crtrk.crmine"):document.getElementById("trk");
  // ---- v1.0.33: the track gives way in one short glide (GLIDE ms), together with the keyboard. Where it ends is worked out once before it
  // starts; during the glide only the height of the track changes, the question below is a finished picture that is moved along.
  const GLIDE=200, ease=u=>1-Math.pow(1-u,3), still=()=>document.body.classList.contains("focus")||matchMedia("(prefers-reduced-motion: reduce)").matches;
  let low=null, gl=0, was=null;   // low: the strip that is lowered at the moment
  const cr=t=>t.classList.contains("crtrk");
  function set(t,v){ if(cr(t)){ t.style.height=v+"px"; t.style.setProperty("--fh",Math.round(v*.44)+"px"); } else t.style.setProperty("--tkh",v+"px"); if(window.TRKDIRTY) TRKDIRTY(); }
  function free(t){ t.style.removeProperty("--tkh"); if(cr(t)){ t.style.removeProperty("height"); t.style.removeProperty("--fh"); } if(window.TRKDIRTY) TRKDIRTY(); }
  const natural=t=>{ const v=t.offsetHeight; free(t); const n=t.offsetHeight; set(t,v); return n; };
  function glide(t,a,b,end){ cancelAnimationFrame(gl); const C=document.body.classList, fin=()=>{ C.remove("vkgl"); if(end) end(); else set(t,b); }; if(still() || Math.abs(a-b)<3) return fin();
    C.add("vkgl"); set(t,a); let t0=0; gl=requestAnimationFrame(function f(now){ if(!t.isConnected) return fin(); t0=t0||now-16; const u=Math.min(1,(now-t0)/GLIDE); if(u>=1) return fin(); set(t,Math.round((a+(b-a)*ease(u))*2)/2); gl=requestAnimationFrame(f); }); }
  function fit(){ if(!V.on || !inp || !inp.isConnected) return; const t=strip(); if(!t || !t.offsetHeight) return; cancelAnimationFrame(gl); const C=document.body.classList, from=t.offsetHeight, bud=[...document.querySelectorAll("#buddy,#crp .crbud")].find(e=>e.getBoundingClientRect().width), b0=bud?bud.getBoundingClientRect().height:0;
    if(low && low!==t) free(low); free(t); C.remove("vktight"); if(window.scrollY) window.scrollTo(0,0);
    const lim=innerHeight-box.offsetHeight-10, over=()=>Math.ceil(inp.getBoundingClientRect().bottom-lim); let h=t.offsetHeight, o=over(), to=h;
    if(o>0){ if(h-o<110){ C.add("vktight"); o=over(); } to=Math.max(84,h-Math.max(0,o)); set(t,to); o=over(); if(o>0){ to=Math.max(64,to-o); } }
    low=to<h?t:null; glide(t,from,to,low?null:()=>free(t));
    if(bud && b0 && bud.animate && !still()){ const b1=bud.getBoundingClientRect().height; if(b1 && Math.abs(b0-b1)>4) bud.animate([{transform:"scale("+(b0/b1).toFixed(3)+")",transformOrigin:"50% 100%"},{transform:"none",transformOrigin:"50% 100%"}],{duration:GLIDE,easing:"cubic-bezier(.2,.8,.3,1)"}); } }
  function grow(){ const t=low; low=null; if(!t) return; if(!t.isConnected || !t.offsetHeight){ cancelAnimationFrame(gl); document.body.classList.remove("vkgl"); return free(t); } const a=t.offsetHeight; glide(t,a,natural(t),()=>free(t)); }
  function show(i,f){ if(!V.use()) return; if(!box) build(); inp=i; go=f; inp.setAttribute("inputmode","none"); V.on=true; fit(); document.body.classList.add("vkon");
    setTimeout(()=>{ if(V.on && inp===i && i.isConnected && i.getBoundingClientRect().bottom>innerHeight-box.offsetHeight-4) fit(); },350);   // a hint that needed a second line
    clearInterval(chk); chk=setInterval(()=>{ if(V.on){ if(!inp||!inp.isConnected||!inp.offsetWidth) hide(); } else if(!low){ clearInterval(chk); } else { let q=null; try{ q=!locked&&cur; }catch(e){} if((q&&q!==was)||!low.isConnected||!low.offsetHeight) hide(); } },120); }   // gone with its question, whichever way the race was left
  // first call: the keyboard goes; in a race of your own the track stays low until the next question is there, so that it does not go up and
  // down between two words that are typed. Second call (next question without typing, end of the race): the track gets its height back.
  function hide(){ if(V.on){ V.on=false; clearTimeout(rep); document.body.classList.remove("vkon"); const own=low&&!cr(low); inp=go=null; try{ was=cur; }catch(e){} let last=false; try{ last=i>=qs.length-1; }catch(e){} if(!own || last || !low.offsetHeight) grow(); return; }
    document.body.classList.remove("vktight"); grow(); }
  setTimeout(()=>{ if(V.use() && !box) build(); },2500);   // ready before it is needed
  window.addEventListener("resize",()=>requestAnimationFrame(fit));
}catch(e){ console.log("keyboard",e); } })();
