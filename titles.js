// Eine Zeile pro Titel, innerhalb eines Universums in chronologischer Reihenfolge:
// Titel | Art | Jahr der Handlung (zum Sortieren) | Anzeige des Jahres | erschienen | Rotten Tomatoes % | Figuren | Beschreibung
// Art: F Film, S Serie, K Kurzfilm, P Special
// Quellen: README.md. Wertungen: Stand 28.12.2026.
export const RT_DATE = '28.12.2026';

export const UNIVERSES = { mcu: 'MCU', xmen: 'X-Men', spider: 'Spider-Man', sony: 'Venom & Co.', other: 'Weitere' };

const LISTS = {
mcu: `
Eyes of Wakanda: Season 1|S|-1260|1260 v. Chr. bis 1896|2025|92|Black Panther|Vier Geschichten aus Wakandas Vergangenheit: Kriegerinnen und Krieger holen gestohlene Vibranium-Schätze zurück.
Captain America: The First Avenger|F|1943|1943–1945|2011|80|Captain America, Bucky, Peggy Carter|Der schmächtige Steve Rogers wird im Zweiten Weltkrieg zum Supersoldaten und stellt sich Red Skull.
Agent Carter (One-Shot)|K|1946|1946|2013||Peggy Carter|Peggy Carter sitzt nach dem Krieg am Schreibtisch fest und übernimmt trotzdem allein einen Einsatz.
Agent Carter|S|1946|1946–1947|2015|87|Peggy Carter|Zwei Staffeln Spionage im New York und Los Angeles der Nachkriegszeit.
The Fantastic Four: First Steps|F|1964|1964, andere Erde|2025|86|Fantastic Four|Auf einer Retro-Erde muss das berühmteste Team der Welt seine Familie gegen Galactus verteidigen.
Captain Marvel|F|1995|1995|2019|79|Captain Marvel, Nick Fury, Agent Coulson|Eine Kree-Kriegerin landet auf der Erde und entdeckt mit Nick Fury ihre eigene Vergangenheit.
Iron Man|F|2010|2010|2008|94|Iron Man, Nick Fury, Agent Coulson|Waffenbauer Tony Stark wird entführt, baut sich eine Rüstung und ändert sein Leben.
Iron Man 2|F|2011|2011|2010|72|Iron Man, Black Widow, Nick Fury, Agent Coulson|Die ganze Welt kennt Tonys Geheimnis, und ein alter Feind seiner Familie will Rache.
The Incredible Hulk|F|2011|2011|2008|68|Hulk|Bruce Banner sucht auf der Flucht vor dem Militär nach einem Heilmittel.
A Funny Thing Happened on the Way to Thor's Hammer|K|2011|2011|2011||Agent Coulson|Agent Coulson will nur kurz einkaufen und gerät in einen Überfall.
Thor|F|2011|2011|2011|77|Thor, Loki, Hawkeye, Agent Coulson|Der hitzköpfige Donnergott wird ohne seine Kräfte auf die Erde verbannt.
The Consultant|K|2011|2011|2011||Agent Coulson, Iron Man|Coulson und Sitwell brauchen einen Störenfried für ein Gespräch, das scheitern soll.
The Avengers|F|2012|2012|2012|91|Iron Man, Captain America, Thor, Hulk, Black Widow, Hawkeye, Loki, Nick Fury, Agent Coulson|Loki öffnet das Tor für eine Invasion, und sechs Helden müssen zum ersten Mal zusammenarbeiten.
Item 47|K|2012|2012|2012||Agent Sitwell|Ein Paar findet nach der Schlacht um New York eine Alienwaffe und raubt damit Banken aus.
Thor: The Dark World|F|2013|2013|2013|67|Thor, Loki|Dunkelelfen wollen das Universum auslöschen, und Thor braucht ausgerechnet Lokis Hilfe.
Iron Man 3|F|2013|2013|2013|79|Iron Man|Nach New York kämpft Tony mit Panikattacken, als ein Terrorist sein Zuhause zerstört.
Agents of S.H.I.E.L.D.: Season 1|S|2013|2013–2014|2013|88|Agent Coulson, Nick Fury|Coulson stellt ein kleines Team für die seltsamen Fälle zusammen.
All Hail the King|K|2014|2014|2014||Trevor Slattery|Ein Dokumentarfilmer besucht Trevor Slattery im Gefängnis.
Captain America: The Winter Soldier|F|2014|2014|2014|90|Captain America, Black Widow, Falcon, Bucky, Nick Fury|Steve deckt eine Verschwörung bei S.H.I.E.L.D. auf und trifft auf einen maskierten Attentäter.
Guardians of the Galaxy|F|2014|2014|2014|91|Guardians of the Galaxy|Fünf Außenseiter stehlen eine Kugel und müssen plötzlich die Galaxie retten.
I Am Groot|S|2014|2014|2022|89|Guardians of the Galaxy|Sehr kurze Trickfolgen mit Baby Groot, der ständig Unsinn anstellt.
Guardians of the Galaxy Vol. 2|F|2014|2014|2017|85|Guardians of the Galaxy|Peter Quill lernt seinen Vater kennen, und das Team merkt, was Familie bedeutet.
Agents of S.H.I.E.L.D.: Season 2|S|2014|2014–2015|2014|91|Agent Coulson|S.H.I.E.L.D. arbeitet im Verborgenen weiter und stößt auf die Inhumans.
Daredevil: Season 1|S|2015|2015|2015|99|Daredevil, Kingpin|Der blinde Anwalt Matt Murdock kämpft nachts gegen das Verbrechen in Hell's Kitchen.
Jessica Jones: Season 1|S|2015|2015|2015|94|Jessica Jones, Luke Cage|Eine Privatdetektivin mit Superkraft muss sich dem Mann stellen, der sie kontrolliert hat.
Avengers: Age of Ultron|F|2015|2015|2015|75|Iron Man, Captain America, Thor, Hulk, Black Widow, Hawkeye, Scarlet Witch, Vision, Nick Fury|Tonys künstliche Intelligenz soll Frieden bringen und beschließt, die Menschheit auszulöschen.
Ant-Man|F|2015|2015|2015|83|Ant-Man|Dieb Scott Lang bekommt einen Schrumpfanzug und den Auftrag für einen großen Einbruch.
Agents of S.H.I.E.L.D.: Season 3|S|2015|2015–2016|2015|100|Agent Coulson|Immer mehr Inhumans tauchen auf, und Hydra plant etwas Uraltes.
Daredevil: Season 2|S|2015|2015|2016|81|Daredevil, Punisher, Elektra, Kingpin|Frank Castle tötet Verbrecher, und Matts Ex-Freundin Elektra kehrt zurück.
Luke Cage: Season 1|S|2015|2015|2016|90|Luke Cage|Ein unverwundbarer Mann will in Harlem nur in Ruhe leben. Daraus wird nichts.
Iron Fist: Season 1|S|2016|2016|2017|20|Iron Fist|Danny Rand kehrt nach 15 Jahren mit einer glühenden Faust nach New York zurück.
The Defenders: Season 1|S|2016|2016|2017|78|Daredevil, Jessica Jones, Luke Cage, Iron Fist, Elektra|Vier Einzelgänger tun sich gegen die Hand zusammen.
Captain America: Civil War|F|2016|2016|2016|90|Captain America, Iron Man, Black Widow, Bucky, Falcon, Spider-Man, Black Panther, Ant-Man, Hawkeye, Scarlet Witch, Vision|Ein Gesetz spaltet die Avengers in zwei Lager.
Your Friendly Neighborhood Spider-Man: Season 1|S|2016|2016, andere Zeitlinie|2025|97|Spider-Man|Trickserie über einen Peter Parker, dessen Mentor nicht Tony Stark heißt.
Black Widow|F|2016|2016|2021|79|Black Widow, Yelena Belova|Natasha trifft auf der Flucht ihre falsche Familie von früher wieder.
Agents of S.H.I.E.L.D.: Season 4|S|2016|2016–2017|2016|96|Agent Coulson, Ghost Rider|Ghost Rider, künstliche Doppelgänger und eine falsche Welt.
Black Panther|F|2016|2016|2018|96|Black Panther|T'Challa wird König von Wakanda, und ein Fremder fordert seinen Thron.
Spider-Man: Homecoming|F|2016|2016|2017|92|Spider-Man, Iron Man|Peter will unbedingt ein Avenger werden und stolpert über einen Waffenhändler mit Flügeln.
The Punisher: Season 1|S|2016|2016|2017|68|Punisher|Frank Castle deckt auf, wer wirklich hinter dem Tod seiner Familie steckt.
Doctor Strange|F|2016|2016–2017|2016|89|Doctor Strange|Ein Chirurg verliert nach einem Unfall seine ruhigen Hände und lernt Magie.
Inhumans: Season 1|S|2017|ca. 2017|2017|10|Inhumans|Die Königsfamilie der Inhumans flieht nach einem Putsch vom Mond nach Hawaii.
Runaways: Season 1|S|2017|ca. 2017|2017|85|Runaways|Sechs Jugendliche finden heraus, dass ihre Eltern Schurken sind.
Cloak & Dagger: Season 1|S|2017|ca. 2017|2018|89|Cloak & Dagger|Zwei Teenager entdecken, dass ihre Kräfte aus Licht und Dunkelheit zusammengehören.
Agents of S.H.I.E.L.D.: Season 5|S|2017|2017–2018|2017|100|Agent Coulson|Das Team landet in einer zerstörten Zukunft und will sie verhindern.
Jessica Jones: Season 2|S|2017|2017|2018|82|Jessica Jones|Jessica sucht nach dem Ursprung ihrer Kräfte und findet Familie.
Luke Cage: Season 2|S|2017|2017|2018|86|Luke Cage, Iron Fist|Luke ist ein Star, da fordert ihn ein Gegner aus Jamaika heraus.
Iron Fist: Season 2|S|2017|2017|2018|56|Iron Fist|Danny will Chinatown schützen, aber sein alter Freund will seine Kraft.
Daredevil: Season 3|S|2017|2017|2018|97|Daredevil, Kingpin|Wilson Fisk kommt frei, und Matt steht am Tiefpunkt.
Thor: Ragnarok|F|2017|2017|2017|93|Thor, Loki, Hulk, Doctor Strange|Ohne Hammer muss Thor in der Arena kämpfen, während Hela Asgard erobert.
Cloak & Dagger: Season 2|S|2018|ca. 2018|2019|86|Cloak & Dagger|Tandy und Tyrone jagen in New Orleans Menschenhändler.
Runaways: Season 2|S|2018|ca. 2018|2018|84|Runaways|Die Ausreißer leben im Versteck und wollen ihre Eltern stoppen.
Runaways: Season 3|S|2018|ca. 2018|2019|83|Runaways, Cloak & Dagger|Eine Zauberin aus einer dunklen Dimension bedroht die Gruppe.
The Punisher: Season 2|S|2018|2018|2019|61|Punisher|Frank beschützt ein Mädchen auf der Flucht, und ein alter Feind erwacht.
Jessica Jones: Season 3|S|2018|2018|2019|73|Jessica Jones|Ein Serienmörder stellt Jessica und ihre Schwester vor die Frage, was Helden dürfen.
Ant-Man and the Wasp|F|2018|2018|2018|87|Ant-Man|Scott steht unter Hausarrest und soll trotzdem in die Quantenwelt helfen.
Avengers: Infinity War|F|2018|2018|2018|85|Iron Man, Captain America, Thor, Hulk, Black Widow, Spider-Man, Doctor Strange, Black Panther, Guardians of the Galaxy, Loki, Scarlet Witch, Vision, Bucky, Falcon, Thanos|Thanos sammelt die sechs Infinity-Steine, und fast alle Helden stellen sich ihm.
Agents of S.H.I.E.L.D.: Season 6|S|2019|2019|2019|93|Agent Coulson|Ein Fremder mit einem sehr vertrauten Gesicht jagt eine Gefahr aus dem All.
Agents of S.H.I.E.L.D.: Season 7|S|2019|Zeitreise 1931 bis 2019|2020|100|Agent Coulson|Das Team reist durch die Jahrzehnte, um die Geschichte zu retten.
Avengers: Endgame|F|2023|2018 und 2023|2019|94|Iron Man, Captain America, Thor, Hulk, Black Widow, Hawkeye, Ant-Man, Captain Marvel, Guardians of the Galaxy, Thanos|Die übrig gebliebenen Avengers wagen einen letzten Plan.
Marvel Zombies: Season 1|S|2023|2023, andere Realität|2025|66|Ms. Marvel, Yelena Belova, Shang-Chi, Scarlet Witch|Trickserie: Eine kleine Gruppe sucht nach der Zombie-Plage eine Rettung.
WandaVision: Season 1|S|2023|2023|2021|92|Scarlet Witch, Vision|Wanda und Vision leben in einer Sitcom-Welt, in der etwas nicht stimmt.
Loki: Season 1|S|2023|außerhalb der Zeit|2021|92|Loki|Loki wird von der TVA verhaftet, die über die Zeitlinie wacht.
Deadpool & Wolverine|F|2024|2024, andere Erde|2024|77|Deadpool, Wolverine|Deadpool holt sich den falschen Wolverine, um seine Welt zu retten.
Shang-Chi and the Legend of the Ten Rings|F|2024|2024|2021|92|Shang-Chi|Ein Hotelangestellter muss zu seinem Vater zurück, dem Herrn der zehn Ringe.
The Falcon and the Winter Soldier: Season 1|S|2024|2024|2021|85|Falcon, Bucky|Sam und Bucky streiten und fragen sich, wer den Schild tragen soll.
Spider-Man: Far From Home|F|2024|2024|2019|91|Spider-Man, Nick Fury|Auf der Klassenfahrt durch Europa tauchen Elementarmonster und ein neuer Held auf.
Eternals|F|2024|2024|2021|48|Eternals|Unsterbliche leben seit 7.000 Jahren auf der Erde und müssen sich wieder vereinen.
Spider-Man: No Way Home|F|2024|2024|2021|93|Spider-Man, Doctor Strange, Daredevil|Peter bittet um einen Zauber, der schiefgeht und Gegner aus anderen Welten holt.
Doctor Strange in the Multiverse of Madness|F|2024|2024|2022|73|Doctor Strange, Scarlet Witch, Professor X|Strange beschützt ein Mädchen, das zwischen Universen reisen kann.
Hawkeye: Season 1|S|2024|2024|2021|92|Hawkeye, Yelena Belova, Kingpin, Echo|Clint will zu Weihnachten nach Hause, aber Fan Kate Bishop bringt ihn in Schwierigkeiten.
What If...?: Season 1|S|2024|außerhalb der Zeit|2021|89|Peggy Carter, Doctor Strange, Black Panther|Trickserie: Was wäre, wenn ein einziger Moment anders verlaufen wäre?
Moon Knight: Season 1|S|2025|2025|2022|86|Moon Knight|Ein Museumsangestellter teilt sich seinen Körper mit einem Söldner und einem Mondgott.
Black Panther: Wakanda Forever|F|2025|2025|2022|84|Black Panther, Ironheart|Wakanda trauert und bekommt es mit einem Reich unter Wasser zu tun.
Echo: Season 1|S|2025|2025|2024|71|Echo, Kingpin, Daredevil|Maya Lopez flieht vor Kingpin in ihre alte Heimat.
She-Hulk: Attorney at Law: Season 1|S|2025|2025|2022|77|She-Hulk, Hulk, Daredevil|Anwältin Jennifer Walters wird zum Hulk und soll Superhelden vertreten.
Ms. Marvel: Season 1|S|2025|2025|2022|98|Ms. Marvel|Captain-Marvel-Fan Kamala Khan bekommt durch einen Armreif selbst Kräfte.
Thor: Love and Thunder|F|2025|2025|2022|64|Thor, Guardians of the Galaxy|Ein Götterschlächter geht um, und Jane Foster trägt plötzlich Thors Hammer.
Werewolf by Night|P|2025|ohne Jahr|2022|90|Werewolf by Night|Schwarz-weißer Gruselabend: Monsterjäger kämpfen um ein magisches Erbe.
Ironheart: Season 1|S|2025|2025|2025|77|Ironheart|Riri Williams baut in Chicago ihren eigenen Anzug und gerät an die falschen Leute.
The Guardians of the Galaxy Holiday Special|P|2025|2025|2022|95|Guardians of the Galaxy|Drax und Mantis entführen Kevin Bacon als Weihnachtsgeschenk.
Wonder Man: Season 1|S|2025|2025–2027|2026|91|Wonder Man, Trevor Slattery|Ein Schauspieler mit geheimen Kräften kämpft um die Rolle seines Lebens.
Ant-Man and the Wasp: Quantumania|F|2026|2026|2023|46|Ant-Man, Kang|Familie Lang wird in die Quantenwelt gezogen und trifft auf Kang.
Guardians of the Galaxy Vol. 3|F|2026|2026|2023|82|Guardians of the Galaxy|Um Rocket zu retten, muss das Team in seine Vergangenheit.
Secret Invasion: Season 1|S|2026|2026|2023|53|Nick Fury|Skrulls leben getarnt unter den Menschen, und Fury weiß nicht, wem er trauen kann.
The Marvels|F|2026|2026|2023|63|Captain Marvel, Ms. Marvel|Drei Heldinnen tauschen bei jedem Einsatz ihrer Kräfte die Plätze.
Loki: Season 2|S|2026|außerhalb der Zeit|2023|81|Loki, Kang|Die TVA zerfällt, und Loki springt unkontrolliert durch die Zeit.
What If...?: Season 2|S|2026|außerhalb der Zeit|2023|88|Peggy Carter|Neue Abzweigungen, darunter eine mit der Mohawk-Heldin Kahhori.
Agatha All Along: Season 1|S|2026|2026|2024|84|Agatha Harkness|Ohne Kräfte sucht Agatha einen Hexenzirkel für die gefährliche Hexenstraße.
What If...?: Season 3|S|2026|außerhalb der Zeit|2024|80|Peggy Carter|Die letzten Was-wäre-wenn-Geschichten.
Daredevil: Born Again: Season 1|S|2027|2026–2027|2025|87|Daredevil, Kingpin, Punisher|Matt will nur noch Anwalt sein, doch Wilson Fisk wird Bürgermeister.
Captain America: Brave New World|F|2027|2027|2025|47|Captain America, Falcon, Hulk|Sam Wilson trägt den Schild und gerät in eine Verschwörung um den Präsidenten.
Thunderbolts*|F|2027|2027|2025|88|Yelena Belova, Bucky|Ausgemusterte Antihelden sitzen in einer Falle und müssen ein Team werden.
Daredevil: Born Again: Season 2|S|2027|2027|2026|87|Daredevil, Kingpin|Matt führt den Widerstand gegen Bürgermeister Fisk an.
The Punisher: One Last Kill|P|2027|2027|2026|74|Punisher|Frank Castle sucht nach einem Sinn jenseits der Rache und wird zurück in den Kampf gezogen.
VisionQuest: Season 1|S|2028|2028|2026|86|Vision|Der weiße Vision sucht nach seinen Erinnerungen und seiner Menschlichkeit.
Spider-Man: Brand New Day|F|2028|2028|2026|90|Spider-Man, Punisher, Hulk|Niemand erinnert sich an Peter Parker. Er ist jetzt nur noch Spider-Man.
Avengers: Doomsday|F|2028|2028|2026|39|Doctor Doom, Fantastic Four, Thor, Captain America, Falcon, Bucky, Yelena Belova, Shang-Chi, Ant-Man, Loki, Professor X, Magneto|Universen prallen aufeinander, und Doctor Doom zwingt Helden aus mehreren Welten zusammen.`,

xmen: `
X-Men: First Class|F|1962|1962|2011|86|Professor X, Magneto, Mystique|Charles und Erik gründen während der Kubakrise das erste Team und werden Gegner.
X-Men: Days of Future Past|F|1973|1973 und 2023|2014|90|Wolverine, Professor X, Magneto, Mystique|Wolverines Bewusstsein reist zurück, um einen Krieg gegen die Mutanten zu verhindern.
X-Men Origins: Wolverine|F|1979|1845 bis ca. 1979|2009|37|Wolverine, Deadpool|Wie Logan zu seinen Krallen aus Adamantium kam.
X-Men: Apocalypse|F|1983|1983|2016|47|Professor X, Magneto, Mystique, Wolverine|Der erste Mutant erwacht nach Jahrtausenden und will die Welt neu ordnen.
Dark Phoenix|F|1992|1992|2019|22|Professor X, Magneto, Mystique|Jean Grey nimmt bei einer Rettung im All eine Kraft auf, die sie nicht beherrscht.
X-Men|F|2000|ca. 2000|2000|82|Wolverine, Professor X, Magneto, Mystique|Wolverine und Rogue finden Schutz bei Professor X, während Magneto einen Anschlag plant.
X2|F|2003|ca. 2003|2003|85|Wolverine, Professor X, Magneto, Mystique|Ein Militär will alle Mutanten töten, und die X-Men verbünden sich mit Magneto.
X-Men: The Last Stand|F|2006|ca. 2006|2006|56|Wolverine, Professor X, Magneto, Mystique|Ein Heilmittel gegen Mutationen spaltet die Mutanten, und Jean kehrt zurück.
The Wolverine|F|2013|ca. 2013|2013|71|Wolverine|Ein alter Bekannter ruft Logan nach Japan und bietet ihm die Sterblichkeit an.
Deadpool|F|2016|ca. 2016|2016|85|Deadpool|Söldner Wade Wilson wird entstellt, unsterblich und sehr gesprächig.
The Gifted: Season 1|S|2017|ca. 2017, andere Zeitlinie|2017|76|X-Men|Eine Familie flieht vor der Regierung, weil ihre Kinder Mutanten sind.
Legion: Season 1|S|2017|ohne Jahr|2017|90|Legion|David gilt als schizophren, bis klar wird, dass seine Stimmen echt sein könnten.
The New Mutants|F|2017|ca. 2017|2020|36|New Mutants|Fünf junge Mutanten sitzen in einer Klinik fest, in der ihre Ängste lebendig werden.
Deadpool 2|F|2018|ca. 2018|2018|83|Deadpool|Deadpool gründet ein Team, um einen Jungen vor dem Zeitreisenden Cable zu schützen.
The Gifted: Season 2|S|2018|ca. 2018, andere Zeitlinie|2018|83|X-Men|Der Untergrund zerbricht, und Geschwister stehen auf verschiedenen Seiten.
Legion: Season 2|S|2018|ohne Jahr|2018|91|Legion|David war ein Jahr verschwunden und jagt mit alten Gegnern den Shadow King.
Legion: Season 3|S|2019|ohne Jahr|2019|93|Legion, Professor X|David will mit einer Zeitreisenden seine Vergangenheit ändern.
Logan|F|2029|2029|2017|93|Wolverine, Professor X|Der alte, müde Logan bringt ein Mädchen mit seinen Krallen in Sicherheit.`,

spider: `
Spider-Man|F|2002|ca. 2002|2002|90|Spider-Man|Peter Parker wird von einer Spinne gebissen und lernt, was Verantwortung heißt.
Spider-Man 2|F|2004|ca. 2004|2004|93|Spider-Man|Peter will aufhören, da bekommt Dr. Octavius vier Metallarme.
Spider-Man 3|F|2007|ca. 2007|2007|62|Spider-Man, Venom|Ein schwarzer Anzug macht Peter stärker und rücksichtsloser.
The Amazing Spider-Man|F|2012|ca. 2012|2012|71|Spider-Man|Neustart mit Andrew Garfield: Peter sucht nach dem Geheimnis seiner Eltern.
The Amazing Spider-Man 2|F|2014|ca. 2014|2014|50|Spider-Man|Peter und Gwen geraten zwischen Electro und Peters alten Freund Harry.`,

sony: `
Spider-Noir: Season 1|S|1933|1930er|2026|92|Spider-Man|Nicolas Cage als abgekämpfter Privatdetektiv, der früher New Yorks einziger Held war.
Madame Web|F|2003|2003|2024|10|Madame Web|Sanitäterin Cassie sieht die Zukunft und muss drei junge Frauen retten.
Venom|F|2018|ca. 2018|2018|31|Venom|Reporter Eddie Brock teilt sich den Körper plötzlich mit einem hungrigen Alien.
Venom: Let There Be Carnage|F|2021|ca. 2021|2021|58|Venom|Ein Serienmörder bekommt seinen eigenen Symbionten.
Morbius|F|2022|ca. 2022|2022|15|Morbius|Ein kranker Arzt heilt sich mit Fledermausblut und wird zum Vampir.
Venom: The Last Dance|F|2024|2024|2024|40|Venom|Eddie und Venom sind auf der Flucht vor beiden Welten.
Kraven the Hunter|F|2024|ca. 2024|2024|15|Kraven|Der Sohn eines Gangsters wird zum besten Jäger der Welt.`,

other: `
Howard the Duck|F|1986|ca. 1986|1986|14|Howard the Duck|Eine sprechende Ente wird aus ihrer Welt nach Cleveland geschleudert.
The Punisher|F|1989|ca. 1989|1989|19|Punisher|Dolph Lundgren als Frank Castle im Krieg zwischen Mafia und Yakuza.
Blade|F|1998|ca. 1998|1998|59|Blade|Halb Mensch, halb Vampir: Blade jagt die, die nachts die Stadt beherrschen.
Blade II|F|2002|ca. 2002|2002|57|Blade|Blade verbündet sich mit Vampiren gegen etwas noch Schlimmeres.
Daredevil|F|2003|ca. 2003|2003|42|Daredevil, Elektra, Kingpin|Ben Affleck als blinder Anwalt, der sich in Elektra verliebt.
Hulk|F|2003|ca. 2003|2003|63|Hulk|Ang Lees Version: Bruce Banners Wut hat mit seinem Vater zu tun.
The Punisher|F|2004|ca. 2004|2004|30|Punisher|Thomas Jane rächt sich in Florida an dem Mann, der seine Familie töten ließ.
Blade: Trinity|F|2004|ca. 2004|2004|24|Blade|Die Vampire wecken Dracula, und Blade bekommt unerwünschte Helfer.
Elektra|F|2005|ca. 2005|2005|11|Elektra|Die Auftragskillerin soll einen Vater und seine Tochter töten und beschützt sie.
Fantastic Four|F|2005|ca. 2005|2005|28|Fantastic Four, Doctor Doom|Vier Freunde kommen mit Superkräften aus dem All zurück, ihr Geldgeber auch.
Blade: The Series: Season 1|S|2006|ca. 2006|2006|50|Blade|Eine Soldatin wird nach dem Tod ihres Bruders Blades Spionin unter Vampiren.
Ghost Rider|F|2007|ca. 2007|2007|28|Ghost Rider|Stuntfahrer Johnny Blaze hat seine Seele verkauft und muss jetzt dafür arbeiten.
Fantastic Four: Rise of the Silver Surfer|F|2007|ca. 2007|2007|38|Fantastic Four, Silver Surfer, Doctor Doom|Ein silberner Bote kündigt das Ende der Erde an.
Punisher: War Zone|F|2008|ca. 2008|2008|29|Punisher|Frank Castle entstellt einen Mafiaboss, der sich als Jigsaw rächt.
Ghost Rider: Spirit of Vengeance|F|2012|ca. 2012|2012|18|Ghost Rider|Johnny versteckt sich in Osteuropa und soll einen Jungen vor dem Teufel retten.
Fantastic Four|F|2015|ca. 2015|2015|9|Fantastic Four, Doctor Doom|Junge Fassung: Ein Experiment mit einer anderen Dimension geht schief.
Helstrom: Season 1|S|2020|ca. 2020|2020|27|Helstrom|Die Kinder eines Serienmörders jagen Dämonen und haben selbst einen in der Familie.`,
};

// Titel, die früher spielen, aber etwas aus einem später spielenden Titel verraten: id: [Stelle, betroffene id]
// Hinleitungen und Vorschau-Szenen (z. B. Ms. Marvel zu The Marvels) zählen nicht. Hier nie schreiben, was verraten wird
// Cover in der Figuren-Liste, wenn kein Titel so heißt wie die Figur oder der erste nicht gut passt
export const COVERS = {
  'Agent Coulson': 'agents-of-s-h-i-e-l-d-season-1-2013', 'Nick Fury': 'secret-invasion-season-1-2023', 'Peggy Carter': 'agent-carter-2015',
  Bucky: 'captain-america-the-winter-soldier-2014', Falcon: 'captain-america-brave-new-world-2025', Hulk: 'the-incredible-hulk-2008',
  'Scarlet Witch': 'wandavision-season-1-2021', Vision: 'visionquest-season-1-2026', 'Yelena Belova': 'thunderbolts-2025',
  Thor: 'thor-2011', Thanos: 'avengers-infinity-war-2018', Kang: 'ant-man-and-the-wasp-quantumania-2023', 'Trevor Slattery': 'all-hail-the-king-2014',
  'Doctor Doom': 'avengers-doomsday-2026', Kingpin: 'daredevil-born-again-season-1-2025', Punisher: 'the-punisher-season-1-2017',
  'Spider-Man': 'spider-man-2002', Wolverine: 'the-wolverine-2013', 'X-Men': 'x-men-2000',
  'Professor X': 'x-men-first-class-2011', Magneto: 'x-men-days-of-future-past-2014', Mystique: 'x-men-apocalypse-2016',
};
export const coverId = c => COVERS[c] || TITLES.find(t => t.title.includes(c))?.id;

export const SPOILERS = {
  'x-men-days-of-future-past-2014': ['Die Handlung', 'x-men-the-last-stand-2006'],
  'x-men-origins-wolverine-2009': ['Die Handlung', 'x2-2003'],
  'captain-marvel-2019': ['Die erste Szene im Abspann', 'avengers-infinity-war-2018'],
  'agents-of-s-h-i-e-l-d-season-1-2013': ['Die Handlung ab Folge 17', 'captain-america-the-winter-soldier-2014'],
  'agents-of-s-h-i-e-l-d-season-2-2014': ['Die Handlung ab Folge 20', 'avengers-age-of-ultron-2015'],
  'agents-of-s-h-i-e-l-d-season-3-2015': ['Die Handlung ab Folge 20', 'captain-america-civil-war-2016'],
  'black-widow-2021': ['Die Szene nach dem Abspann', 'avengers-endgame-2019'],
  'ant-man-and-the-wasp-2018': ['Der Abspann', 'avengers-infinity-war-2018'],
  'deadpool-2-2018': ['Der Anfang', 'logan-2017'],
  'venom-let-there-be-carnage-2021': ['Die Szene im Abspann', 'spider-man-far-from-home-2019'],
  'marvel-zombies-season-1-2025': ['Die Handlung', 'what-if-season-1-2021'],
  'deadpool-wolverine-2024': ['Die Handlung', 'logan-2017'],
};

const TYPES = { F: 'Film', S: 'Serie', K: 'Kurzfilm', P: 'Special' };

export const TITLES = Object.entries(LISTS).flatMap(([universe, text]) =>
  text.trim().split('\n').map((line, order) => {
    const [title, type, year, label, released, rt, chars, desc] = line.split('|');
    // Die id steckt in gespeicherten Häkchen und Cover-Dateinamen: Titel und Erscheinungsjahr nicht umbenennen
    const id = `${title}-${released}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return { id, universe, order, title, type: TYPES[type], isSeries: type === 'S', year: +year, label, released: +released, rt: rt ? +rt : null, chars: chars.split(', '), desc };
  }));

// Gemischt: nach Handlungsjahr, bei Gleichstand bleibt die Reihenfolge je Universum erhalten
export const byStory = (a, b) => a.year - b.year || Object.keys(UNIVERSES).indexOf(a.universe) - Object.keys(UNIVERSES).indexOf(b.universe) || a.order - b.order;
