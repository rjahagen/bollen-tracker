import { useState } from 'react';
import ZenPaper, { ZEN_STYLE } from '../components/ZenPaper';

export default   function SpelregelsScreen({ th, go, S, themeName }) {
    const [lang, setLang] = useState("nl");
    const [activeGame, setActiveGame] = useState("bollen");

    const rules = {
      bollen: {
        nl: {
          title: "Bollen",
          intro: "Bollen is een biedspel waarbij je exact het aantal slagen moet voorspellen dat je gaat winnen. Raad je het goed? Dan scoor je punten. Mis je? Dan krijg je een bol van -5!",
          sections: [
            { heading: "Rondes", body: "Het spel heeft 17 rondes: 1-2-3-4-5-6-7-8T-8-8T-7-6-5-4-3-2-1 kaarten per speler. Alle rondes hebben een troefkleur, behalve ronde 9 (de middelste ronde met 8 kaarten zonder troef)." },
            { heading: "Kaarten per spelersaantal", body: "Het gebruikte kaartdek hangt af van het aantal spelers (altijd de hoogste kaarten):\n2 spelers: A t/m J (16 kaarten)\n3 spelers: A t/m 9 (24 kaarten)\n4 spelers: A t/m 7 (32 kaarten)\n5 spelers: A t/m 5 (40 kaarten)\n6 spelers: A t/m 3 (48 kaarten)" },
            { heading: "Troef & ongebruikte kaarten", body: "In rondes met 8 kaarten zijn alle kaarten verdeeld. De troefkaart wordt bepaald door de bovenste kaart van het resterende stapeltje om te draaien. In alle andere rondes met troef geldt dezelfde methode." },
            { heading: "Troef spelen", body: "Je mag alleen een troefkaart spelen als je de gevraagde kleur niet hebt. Je mag niet ondertroefen – tenzij de gevraagde kleur zelf troef is, of je geen andere keuze hebt." },
            { heading: "Dealer & biedvolgorde", body: "Na elke ronde schuift de dealer één plek met de klok mee. De speler links van de dealer biedt als eerste." },
            { heading: "Bieden", body: "Elke speler biedt hoeveel slagen hij verwacht te winnen. In ronde 1 en ronde 17 mag het totaal van alle biedingen gelijk zijn aan het aantal beschikbare slagen. In alle andere rondes moet het totaal minstens 1 hoger of lager zijn dan het aantal slagen – de dealer past als laatste zijn bod aan." },
            { heading: "Scoren", body: "Raad je het exact? Dan scoor je punten gelijk aan je bod. Bid je 0 en win je geen slag? Dan scoor je 0 punten (geen winst, geen verlies). Zit je er naast? Dan krijg je een bol: -5 punten." },
            { heading: "Iedereen fout", body: "Als alle spelers in dezelfde ronde een bol halen (-5 punten), wordt de ronde volledig overgespeeld: biedingen worden gewist en iedereen biedt opnieuw." },
            { heading: "Winnaar", body: "Na 17 rondes wint de speler met de hoogste score." },
          ],
        },
        en: {
          title: "Bollen",
          intro: "Bollen is a bidding game where you must predict exactly how many tricks you will win. Guess right and score points. Guess wrong and you get a sphere worth -5!",
          sections: [
            { heading: "Rounds", body: "The game has 17 rounds: 1-2-3-4-5-6-7-8T-8-8T-7-6-5-4-3-2-1 cards per player. Every round has a trump suit except round 9 (the middle round with 8 cards and no trump)." },
            { heading: "Cards per player count", body: "The deck used depends on the number of players (always the highest cards):\n2 players: A to J (16 cards)\n3 players: A to 9 (24 cards)\n4 players: A to 7 (32 cards)\n5 players: A to 5 (40 cards)\n6 players: A to 3 (48 cards)" },
            { heading: "Trump & undealt cards", body: "In rounds with 8 cards all cards are dealt. The trump suit is determined by flipping the top card of the remaining undealt stack. The same method applies in all other trump rounds." },
            { heading: "Playing trump", body: "You may only play a trump card when you do not have the led suit. You are not allowed to under-trump – unless the led suit itself is trump, or you have no other card to play." },
            { heading: "Dealer & bidding order", body: "After each round the dealer moves one seat clockwise. The player to the left of the dealer bids first." },
            { heading: "Bidding", body: "Each player bids how many tricks they expect to win. In round 1 and round 17 the total of all bids may equal the number of available tricks. In all other rounds the total must be at least 1 above or below the number of tricks – the dealer adjusts their bid last." },
            { heading: "Scoring", body: "Guess exactly right? You score points equal to your bid. Bid 0 and win no tricks? You score 0 points (no gain, no loss). Wrong? You receive a sphere: -5 points." },
            { heading: "Everyone wrong", body: "If every player scores a sphere (-5) in the same round, the round is fully replayed: all bids are cleared and everyone bids again." },
            { heading: "Winner", body: "After 17 rounds the player with the highest score wins." },
          ],
        },
      },
      toepen: {
        nl: {
          title: "Toepen",
          intro: "Toepen is een snel kaartspel met 4 kaarten per speler. Verzamel zo min mogelijk punten. Kom je op 14 dan zit je op 'Pelt' / 'Armoe' – bij 15 punten ben je uitgeschakeld!",
          sections: [
            { heading: "Kaartwaarden (hoog → laag)", body: "10 · 9 · 8 · 7 · A · K · Q · J" },
            { heading: "Begin van de ronde", body: "De speler links van de dealer begint en bepaalt welke kleur er gespeeld wordt. Je bent verplicht de gevraagde kleur te volgen. Heb je die kleur niet? Dan mag je een andere kleur spelen." },
            { heading: "Slagen winnen", body: "De hoogste kaart van de gevraagde kleur wint de slag. De winnaar van de slag bepaalt welke kleur de volgende slag gespeeld wordt." },
            { heading: "Einde van de ronde", body: "De speler die de laatste slag wint, wint de ronde – hij krijgt 0 punten en wordt dealer voor de volgende ronde. De verliezende spelers krijgen 1 punt, plus 1 extra punt voor elke Toep waarvoor ze in het spel zijn gebleven." },
            { heading: "Boer wint de ronde", body: "Wint iemand de ronde met een Boer (J)? Dan krijgt de verliezende speler dubbele punten." },
            { heading: "Toepen!", body: "Als je verwacht de ronde te winnen, mag je op de tafel kloppen ('Toepen'). De inzet wordt verhoogd met 1 punt. Andere spelers kiezen: meespelen voor de nieuwe inzet, of stoppen en het huidige puntenaantal betalen. Dezelfde speler mag niet twee keer achter elkaar Toepen." },
            { heading: "Pelt / Armoe (14 punten)", body: "Heeft een speler 14 punten, dan mogen de overige spelers vóór de ronde kiezen: stoppen voor 1 punt, of doorspelen voor 2 punten. Er mag in deze ronde niet Getoeped worden." },
            { heading: "Vuile Was", body: "Krijg je 4 kaarten die allemaal een Aas of lager zijn (of een 7 of lager – af te spreken vóór het spel), dan mag je 'Vuile Was' roepen. Leg je kaarten met de achterkant omhoog in het midden en noteer de melding. Bluffen is toegestaan. Andere spelers mogen je kaarten controleren als ze je niet geloven. Kloppen ze? Dan krijgt de controlerende speler 1 extra punt en jij krijgt nieuwe kaarten. Bluf je? Dan speel je verder met je huidige kaarten én krijg je 1 extra punt." },
            { heading: "Punten & Uitschakeling", body: "Bij 15 punten ben je uitgeschakeld. De laatste speler die nog in het spel is, wint." },
          ],
        },
        en: {
          title: "Toepen",
          intro: "Toepen is a fast card game with 4 cards per player. Collect as few points as possible. At 14 points you are on 'Pelt' / 'Armoe' – at 15 points you are eliminated!",
          sections: [
            { heading: "Card order (high → low)", body: "10 · 9 · 8 · 7 · A · K · Q · J" },
            { heading: "Start of a round", body: "The player to the left of the dealer starts and chooses which suit is played. You must follow the led suit. Only if you don't have that suit may you play a different one." },
            { heading: "Winning tricks", body: "The highest card of the led suit wins the trick. The trick winner decides which suit is led next." },
            { heading: "End of a round", body: "The player who wins the last trick wins the round – they score 0 points and become dealer for the next round. Losing players score 1 point, plus 1 extra point for every Toep they stayed in during the round." },
            { heading: "Winning with a Jack", body: "If a player wins the round with a Jack (J), the losing player receives double points." },
            { heading: "Toepen!", body: "If you expect to win the round, knock on the table ('Toepen'). The stake increases by 1 point. Other players choose: stay in and play for the higher stake, or leave and pay the current point total. The same player cannot Toep twice in a row." },
            { heading: "Pelt / Armoe (14 points)", body: "When a player reaches 14 points, before the next round all other players may choose: fold for 1 point, or play for 2 points. No one may Toep during this round." },
            { heading: "Dirty Laundry (Vuile Was)", body: "If you receive 4 cards that are all Ace or lower, or all 7 or lower (agreed before the game), you may call 'Vuile Was'. Place your cards face-down in the centre and note the claim. Bluffing is allowed. Other players may check your cards if they don't believe you. If you were honest, the checking player gets 1 extra point and you receive new cards. If you were bluffing, you keep your cards and receive 1 extra point." },
            { heading: "Points & Elimination", body: "At 15 points you are eliminated. The last player remaining wins the game." },
          ],
        },
      },
      sjoelen: {
        nl: {
          title: "Sjoelen",
          intro: "Sjoelen is een behendigheidsspel: schuif schijven over de sjoelbak en probeer ze door de vier poortjes te krijgen.",
          sections: [
            { heading: "Een ronde", body: "Je schuift de schijven 3 keer achter elkaar. Schijven die in een poortje zijn beland, blijven in het vakje liggen en kunnen niet opnieuw worden gebruikt. Zijn alle schijven geschoven? Dan beweeg je een vinger voor de poortjes langs: wat daarbij in de poortjes schuift blijft liggen, de rest gaat terug en wordt opnieuw geschoven." },
            { heading: "Schijf opnieuw schuiven", body: "Een schijf die terugstuitert en onder de startbalk terechtkomt, of die bovenop een andere schijf landt, mag je opnieuw schuiven. Hetzelfde geldt voor een schijf die je met je arm onder de balk kunt bereiken." },
            { heading: "Punten per poortje", body: "De poortjes zijn van links naar rechts waard: 2, 3, 4 en 1 punt per schijf." },
            { heading: "Complete set", body: "Na de 3 keer schuiven tel je eerst de complete sets: een schijf in elk van de poortjes 1, 2, 3 en 4 is samen 20 punten waard (dubbel, in plaats van 10). Alle andere schijven tel je daarna apart bij elkaar op. Dat is de score van één ronde." },
            { heading: "Maximale score", body: "De hoogste score in één beurt is 148 punten." },
            { heading: "Winnaar", body: "Je speelt 1 tot 5 rondes. Wie over alle rondes de meeste punten heeft, wint het spel." },
            { heading: "In de app", body: "Kies het aantal rondes (1 t/m 5) en voeg spelers toe. Vul per ronde met + en − in hoeveel schijven er in elk poortje liggen; de score wordt automatisch uitgerekend en het gemiddelde per ronde wordt getoond. Na afloop kun je een extra ronde toevoegen (tot maximaal 5). Bij gelijke eindstand winnen de spelers samen." },
          ],
        },
        en: {
          title: "Sjoelen",
          intro: "Sjoelen is a Dutch shuffleboard game: slide discs along the board and try to get them through the four gates.",
          sections: [
            { heading: "A round", body: "You slide the discs 3 times in a row. Discs that entered a gate stay in the pocket and can't be used again. When all discs have been slid, you move a finger in front of the gates: whatever moves into the gates stays, the rest goes back and is slid again." },
            { heading: "Re-throwing a disc", body: "A disc that bounces back under the start bar, or lands on top of another disc, may be thrown again. The same goes for a disc you can reach with your arm under the bar." },
            { heading: "Points per gate", body: "From left to right the gates are worth 2, 3, 4 and 1 point per disc." },
            { heading: "Complete set", body: "After the 3 throws, first count the complete sets: one disc in each of gates 1, 2, 3 and 4 is worth 20 points together (double, instead of 10). All other discs are then counted separately and added up. That is the score of one round." },
            { heading: "Maximum score", body: "The highest possible score in one turn is 148 points." },
            { heading: "Winner", body: "You play 1 to 5 rounds. The player with the most points over all rounds wins the game." },
            { heading: "In the app", body: "Choose the number of rounds (1 to 5) and add players. For each round, enter with + and − how many discs are in each gate; the score and the average per round are calculated automatically. Afterwards you can add an extra round (up to 5). If the final scores are tied, the players win together." },
          ],
        },
      },
      darts: {
        nl: {
          title: "Around The World",
          intro: "Around The World is een dartspel waarbij je (of je team) de nummers 1 t/m 20 in oplopende volgorde moet raken, gevolgd door de bull.",
          sections: [
            { heading: "Volgorde", body: "Je begint bij nummer 1 en moet elk nummer in oplopende volgorde raken voordat je verder mag. Een Single telt als 1 stap vooruit, een Double als 2 stappen en een Triple als 3 stappen." },
            { heading: "De bull", body: "Zodra je bij 20 bent gekomen, is de bull je volgende doel. Om te winnen heb je een van de volgende nodig:\n• 1x Bullseye\n• 2x Bull in dezelfde ronde (voordat je de beurt doorgeeft)\n• 3x Bull, verspreid over meerdere ronden" },
            { heading: "Uitschakeling", body: "Zodra een speler/team voor de Bull gaat, is elke speler/team die nog onder de 10 staat verloren en gooit niet meer mee. Bij 3 of meer spelers/teams gaat het spel verder met de spelers/teams die op 10 of hoger staan. Blijft er maar één over, dan wint die." },
            { heading: "Teamspel", body: "Bij teamspel spelen twee spelers samen als één team en delen ze dezelfde voortgang. Per beurt gooit steeds een andere speler van het team, om en om." },
            { heading: "Ongedaan maken", body: "Verkeerde knop geraakt? Gebruik 'Ongedaan maken' om de laatste worp of beurtwissel terug te draaien — dit werkt ook nog nadat een team net heeft gewonnen." },
          ],
        },
        en: {
          title: "Around The World",
          intro: "Around The World is a darts game where you (or your team) must hit the numbers 1 through 20 in ascending order, followed by the bull.",
          sections: [
            { heading: "Order", body: "You start at number 1 and must hit each number in ascending order before moving on. A Single counts as 1 step forward, a Double as 2 steps, and a Triple as 3 steps." },
            { heading: "The bull", body: "Once you've reached 20, the bull is your next target. To win you need one of:\n• 1x Bullseye\n• 2x Bull in the same round (before passing the turn)\n• 3x Bull, spread across multiple rounds" },
            { heading: "Elimination", body: "As soon as a player/team goes for the Bull, every player/team still below 10 has lost and does not play any further. With 3 or more players/teams the game continues with those on 10 or higher. If only one is left, that one wins." },
            { heading: "Team play", body: "In team play, two players play together as one team and share the same progress. Each turn a different team member throws, alternating." },
            { heading: "Undo", body: "Hit the wrong button? Use 'Undo' to revert the last throw or turn change — this still works even right after a team has just won." },
          ],
        },
      },
    };

    const current = rules[activeGame][lang];

    return (
      <div style={{...S.app, minHeight:"100dvh"}}>
        {themeName==="zen"&&<><style>{ZEN_STYLE}</style><ZenPaper/></>}
        <div style={S.wrap}>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"14px 16px",borderBottom:themeName==="ski"?"none":`1px solid ${th.border}`,backgroundImage:themeName==="ski"?"repeating-linear-gradient(100deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 16px), linear-gradient(135deg, #16212E, #2C4A68)":undefined}}>
            <button style={S.backBtn} onClick={()=>go("home")}>‹</button>
            <h2 style={{...S.title,flex:1}}>Spelregels</h2>
            <button
              onClick={()=>setLang(l=>l==="nl"?"en":"nl")}
              style={{background:"transparent",border:`1px solid ${th.border}`,borderRadius:6,color:th.gold,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",letterSpacing:1,fontFamily:th.font}}
            >{lang==="nl"?"EN":"NL"}</button>
          </div>

          <div style={{display:"flex",gap:8,padding:"12px 16px 0"}}>
            {["bollen","toepen","darts","sjoelen"].map(g=>{
              const isAct = activeGame===g;
              const isZenAct = isAct && themeName==="zen";
              return (
                <button key={g} onClick={()=>setActiveGame(g)} style={{flex:1,padding:"10px 0",background:isZenAct?"transparent":isAct?th.gold:"transparent",border:`1px solid ${isZenAct?"#8b1a1a":isAct?th.gold:th.border}`,borderRadius:6,color:isZenAct?"#8b1a1a":isAct?th.bg:th.gold,fontSize:13,fontWeight:700,cursor:"pointer",textTransform:"uppercase",letterSpacing:2,fontFamily:th.font}}>{g}</button>
              );
            })}
          </div>

          <div style={{padding:"16px 16px 40px"}}>
            <div style={{...S.card,marginBottom:12,padding:"18px"}}>
              <div style={{fontSize:20,fontWeight:700,color:th.gold,letterSpacing:3,textTransform:"uppercase",fontFamily:th.titleFont,marginBottom:10}}>{current.title}</div>
              <div style={{fontSize:13,color:th.textMid,lineHeight:1.6}}>{current.intro}</div>
            </div>
            {current.sections.map(sec=>(
              <div key={sec.heading} style={{...S.card,marginBottom:8,padding:"14px 18px"}}>
                <div style={{fontSize:12,fontWeight:700,color:th.gold,letterSpacing:2,textTransform:"uppercase",fontFamily:th.titleFont,marginBottom:6}}>{sec.heading}</div>
                <div style={{fontSize:13,color:th.text,lineHeight:1.7}}>{sec.body.split("\n").map((line,i,arr)=><span key={i}>{line}{i<arr.length-1&&<br/>}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
