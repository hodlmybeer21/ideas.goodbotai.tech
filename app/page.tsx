'use client';

import { useState, useEffect } from 'react';
import './lagoon.css';
import DrawingCanvas from './components/DrawingCanvas';
import StoryMachine from './components/StoryMachine';
import CodeBots from './components/CodeBots';
import AnimalMatch from './components/AnimalMatch';
import SoundLab from './components/SoundLab';
import MathLab from './components/MathLab';
import MadLibs from './components/MadLibs';
import EqualParts from './components/EqualParts';
import SyllableScooper from './components/SyllableScooper';
import ReadAlong from './components/ReadAlong';
import TellTime from './components/TellTime';
import IsTheRobotRight from './components/IsTheRobotRight';
import TrueFalse from './components/TrueFalse';
import SentenceBuilder from './components/SentenceBuilder';
import StateFinder from './components/StateFinder';
import PluralBuilder from './components/PluralBuilder';
import BasewordSorter from './components/BasewordSorter';
import PixelCanvas from './components/PixelCanvas';
import ColorLab from './components/ColorLab';
import TensOnesExplorer from './components/TensOnesExplorer';
import BossyRRacer from './components/BossyRRacer';
import CoinChallenge from './components/CoinChallenge';
import StoryQA from './components/StoryQA';
import SentenceFixer from './components/SentenceFixer';
import PlantLifeCycle from './components/PlantLifeCycle';
import BugCatcher from './components/BugCatcher';
import BunnyHop from './components/BunnyHop';
import PhotoFrameMaker from './components/PhotoFrameMaker';
import MirrorDraw from './components/MirrorDraw';
import NumberBingo from './components/NumberBingo';
import BeatComposer from './components/BeatComposer';
import DotsAndBoxes from './components/DotsAndBoxes';
import TwoDigitSprint from './components/TwoDigitSprint';
import BorrowBay from './components/BorrowBay';
import TimeToFive from './components/TimeToFive';
import EqualGroups from './components/EqualGroups';
import ContractionCoop from './components/ContractionCoop';
import CompoundForge from './components/CompoundForge';
import SkipCounter from './components/SkipCounter';
import SuffixSorter from './components/SuffixSorter';
import FeelingsMatch from './components/FeelingsMatch';
import FriendshipFixer from './components/FriendshipFixer';
import MoodWheel from './components/MoodWheel';
import ConversationStarters from './components/ConversationStarters';
import KindWordBingo from './components/KindWordBingo';
import ShapeSafari from './components/ShapeSafari';
import OddEvenOasis from './components/OddEvenOasis';
import CompareCastles from './components/CompareCastles';
import TimeTravel from './components/TimeTravel';
import TripleDigitTreasure from './components/TripleDigitTreasure';
import ArrayArchitect from './components/ArrayArchitect';
import HundredsHideSeek from './components/HundredsHideSeek';
import PrefixPals from './components/PrefixPals';
import PluralPuzzlers from './components/PluralPuzzlers';
import ContextClueCove from './components/ContextClueCove';
import CommaCrew from './components/CommaCrew';
import ConjunctionJunction from './components/ConjunctionJunction';
import PoetryPark from './components/PoetryPark';
import EarthExplorer from './components/EarthExplorer';
import MatterMixer from './components/MatterMixer';
import WordProblemWoods from './components/WordProblemWoods';
import MeasureMe from './components/MeasureMe';
import PlaceValuePirates from './components/PlaceValuePirates';
import GraphGarden from './components/GraphGarden';
import PlusMinus10And100 from './components/PlusMinus10And100';
import AdjectiveAdventure from './components/AdjectiveAdventure';
import VerbVault from './components/VerbVault';
import SymmetrySafari from './components/SymmetrySafari';
import MapSkills from './components/MapSkills';
import FiveSensesLab from './components/FiveSensesLab';
import CommunityHelpers from './components/CommunityHelpers';
import Tetris from './components/Tetris';
import Wordle from './components/Wordle';
import Penguins from './components/Penguins';
import LunarLander from './components/LunarLander';
import Avalanche from './components/Avalanche';
import GalaxyDefenders from './components/GalaxyDefenders';
import Indestructotank from './components/Indestructotank';
import TicTacToe from './components/TicTacToe';
import Game2048 from './components/Game2048';
import Threes from './components/Threes';
import Match3 from './components/Match3';
import StackTower from './components/StackTower';
import FlappyBird from './components/FlappyBird';
import ParagraphReader from './components/ParagraphReader';

type Track = 'g1' | 'g2' | 'feelings' | 'games';
type View =
  | 'home' | 'draw' | 'story' | 'match' | 'sound' | 'math' | 'madlib' | 'readalong' | 'time'
  | 'robot' | 'truefalse' | 'sentence' | 'equal' | 'syllable' | 'codebots' | 'statefinder'
  | 'pixelstudio' | 'colorlab' | 'tensones' | 'bossyr' | 'coin' | 'storyqa' | 'sentfix'
  | 'plantcycle' | 'pluralbuilder' | 'basewordsorter' | 'bugcatcher' | 'bunnyhop'
  | 'photoframe' | 'mirrordraw' | 'numberbingo' | 'beatcomposer' | 'dotsandboxes'
  | 'twodigit' | 'borrowbay' | 'timeto5'
  | 'equalgroups' | 'contraction' | 'compound' | 'skipcount' | 'suffixsort'
  | 'feelingsmatch' | 'friendfixer' | 'moodwheel' | 'convstarters' | 'kindwordbingo'
  | 'shapesafari' | 'oddeven' | 'comparecastles' | 'timetravel' | 'tripledigit'
  | 'arrayarchitect' | 'hundreds' | 'prefixpals' | 'pluralpuzzlers' | 'contextcluecove'
  | 'commacrew' | 'conjunctionjunction' | 'poetrypark' | 'earthexplorer' | 'mattermixer'
  | 'wordproblemwoods' | 'measureme' | 'placevaluepirates' | 'graphgarden' | 'plusminus10and100'
  | 'adjectiveadventure' | 'verbvault' | 'symmetrysafari' | 'mapskills' | 'fivesenseslab'
  | 'communityhelpers'
  | 'tictactoe'
  | 'game2048'
  | 'threes'
  | 'match3'
  | 'stacktower'
  | 'flappybird'
  | 'tetris'
  | 'wordle'
  | 'penguins'
  | 'lunarlander'
  | 'avalanche'
  | 'galaxy'
  | 'tank'
  | 'paragraph'
  | 'dashboard' | 'moonfin' | 'twin' | 'campus';

interface Activity {
  id: View;
  icon: string;
  name: string;
  desc: string;
  color: 'pink' | 'yellow' | 'blue' | 'green' | 'purple' | 'orange' | 'indigo';
  track: Track;
}

const ACTIVITIES: Activity[] = [
  // 1st Grade (existing 32)
  { id: 'draw', icon: '🎨', name: 'Magic Canvas', desc: 'Draw anything you imagine!', color: 'pink', track: 'g1' },
  { id: 'story', icon: '📖', name: 'Story Machine', desc: 'Your very own bedtime story', color: 'purple', track: 'g1' },
  { id: 'match', icon: '🧩', name: 'Animal Match', desc: 'Find the matching pairs!', color: 'yellow', track: 'g1' },
  { id: 'sound', icon: '🎵', name: 'Sound Lab', desc: 'Play instruments and make music!', color: 'orange', track: 'g1' },
  { id: 'math', icon: '🧮', name: 'Math Lab', desc: 'Learn math with fun games!', color: 'pink', track: 'g1' },
  { id: 'madlib', icon: '📝', name: 'Mad Libs', desc: 'Fill in the blanks for silly stories!', color: 'yellow', track: 'g1' },
  { id: 'readalong', icon: '📖', name: 'Read Along', desc: 'Slide across words to read!', color: 'purple', track: 'g1' },
  { id: 'time', icon: '🕐', name: 'Tell Time', desc: 'Learn to read the clock!', color: 'blue', track: 'g1' },
  { id: 'robot', icon: '🤖', name: 'Is the Robot Right?', desc: 'Is the robot correct or silly?', color: 'purple', track: 'g1' },
  { id: 'truefalse', icon: '✅❌', name: 'True or False?', desc: 'Is the statement true or false?', color: 'green', track: 'g1' },
  { id: 'sentence', icon: '📝', name: 'Sentence Builder', desc: 'Fill in the missing word!', color: 'yellow', track: 'g1' },
  { id: 'equal', icon: '🔴', name: 'Equal Parts', desc: 'Learn about halves and quarters!', color: 'purple', track: 'g1' },
  { id: 'syllable', icon: '🔤', name: 'Syllable Scooper', desc: 'Practice breaking words into syllables!', color: 'indigo', track: 'g1' },
  { id: 'codebots', icon: '🤖', name: 'CodeBots', desc: 'Program your robot to reach the star!', color: 'blue', track: 'g1' },
  { id: 'statefinder', icon: '🗺️', name: 'State Finder', desc: 'Learn the US map one region at a time!', color: 'green', track: 'g1' },
  { id: 'pixelstudio', icon: '🎨', name: 'Pixel Studio', desc: 'Color pixel art templates and make masterpieces!', color: 'pink', track: 'g1' },
  { id: 'colorlab', icon: '🧪', name: 'Color Lab', desc: 'Mix primary colors and discover new ones!', color: 'blue', track: 'g1' },
  { id: 'tensones', icon: '🔢', name: 'Tens & Ones', desc: 'Explore place value with base-10 blocks!', color: 'pink', track: 'g1' },
  { id: 'bossyr', icon: '🏎️', name: 'Bossy R Racer', desc: 'Master bossy R words with a race!', color: 'orange', track: 'g1' },
  { id: 'coin', icon: '💰', name: 'Coin Challenge', desc: 'Count coins and make change!', color: 'yellow', track: 'g1' },
  { id: 'storyqa', icon: '📚', name: 'Story Q&A', desc: 'Read stories and answer questions!', color: 'purple', track: 'g1' },
  { id: 'sentfix', icon: '🔧', name: 'Sentence Fixer', desc: 'Find and fix mistakes in sentences!', color: 'green', track: 'g1' },
  { id: 'plantcycle', icon: '🌱', name: 'Plant Life Cycle', desc: 'Watch a seed grow into a plant!', color: 'green', track: 'g1' },
  { id: 'pluralbuilder', icon: '📝', name: 'Plural Builder', desc: 'Pick the right suffix -s or -es!', color: 'indigo', track: 'g1' },
  { id: 'basewordsorter', icon: '🗂️', name: 'Baseword Sorter', desc: 'Sort words into the right bucket!', color: 'blue', track: 'g1' },
  { id: 'bugcatcher', icon: '🐛', name: 'Bug Catcher', desc: 'Catch the right sight-word firefly!', color: 'blue', track: 'g1' },
  { id: 'bunnyhop', icon: '🐰', name: 'Bunny Hop Counting', desc: 'Hop the bunny to the target number!', color: 'orange', track: 'g1' },
  { id: 'photoframe', icon: '🖼️', name: 'Photo Frame Maker', desc: 'Draw, name, and frame your art!', color: 'purple', track: 'g1' },
  { id: 'mirrordraw', icon: '🪞', name: 'Mirror Draw', desc: 'Trace shapes by mirroring your strokes!', color: 'blue', track: 'g1' },
  { id: 'numberbingo', icon: '🎯', name: 'Number Bingo', desc: 'Listen, match, and call BINGO!', color: 'green', track: 'g1' },
  { id: 'beatcomposer', icon: '🎵', name: 'Beat Composer', desc: 'Build your own beats and songs!', color: 'orange', track: 'g1' },
  // 2nd Grade — added for back-to-school 2026
  { id: 'twodigit', icon: '🏃', name: 'Two-Digit Sprint', desc: 'Add big numbers with carrying!', color: 'pink', track: 'g2' },
  { id: 'borrowbay', icon: '🏴‍☠️', name: 'Borrow Bay', desc: 'Subtract and borrow pirate gold!', color: 'orange', track: 'g2' },
  { id: 'timeto5', icon: '⏰', name: 'Time to 5', desc: 'Read clocks to the nearest 5 minutes!', color: 'blue', track: 'g2' },
  { id: 'equalgroups', icon: '🍪', name: 'Equal Groups', desc: 'Count cookie trays and find missing factors!', color: 'pink', track: 'g2' },
  { id: 'contraction', icon: '🤝', name: 'Contraction Co-op', desc: 'Pair up words with an apostrophe!', color: 'purple', track: 'g2' },
  { id: 'compound', icon: '⚒️', name: 'Compound Forge', desc: 'Hammer two words into a compound!', color: 'orange', track: 'g2' },
  { id: 'skipcount', icon: '🔢', name: 'Skip Counter', desc: 'Count by 5s, 10s, and 25s!', color: 'blue', track: 'g2' },
  { id: 'suffixsort', icon: '✏️', name: 'Suffix Sorter', desc: 'Match the right suffix to the sentence!', color: 'purple', track: 'g2' },
  // Feelings track — added 2026-08-29 (social-emotional learning, separate from academics)
  { id: 'feelingsmatch', icon: '🤝', name: 'Feelings Match', desc: 'Read the situation, pick the feeling!', color: 'pink', track: 'feelings' },
  { id: 'friendfixer', icon: '🌟', name: 'Friendship Fixer', desc: 'Pick the kindest response to tricky moments!', color: 'pink', track: 'feelings' },
  { id: 'moodwheel', icon: '😊', name: 'Mood Wheel', desc: 'Spin a wheel of feelings + coping cards!', color: 'yellow', track: 'feelings' },
  { id: 'convstarters', icon: '🗣️', name: 'Conversation Starters', desc: 'Try out different ways to start a chat!', color: 'purple', track: 'feelings' },
  { id: 'kindwordbingo', icon: '💬', name: 'Kind Word Bingo', desc: 'Find kind acts on a card — solo or 2-player!', color: 'green', track: 'feelings' },
  // 2nd Grade — back-to-school 2026 expansion
  { id: 'shapesafari', icon: '🦒', name: 'Shape Safari', desc: 'Spot shapes in the savanna!', color: 'green', track: 'g2' },
  { id: 'oddeven', icon: '🐫', name: 'Odd-Even Oasis', desc: 'Sort camels into odd or even pairs!', color: 'orange', track: 'g2' },
  { id: 'comparecastles', icon: '🏰', name: 'Compare Castles', desc: 'Which castle wins the bigger number?', color: 'purple', track: 'g2' },
  { id: 'timetravel', icon: '⏳', name: 'Time Travel', desc: 'Pilot the clock through time jumps!', color: 'blue', track: 'g2' },
  { id: 'tripledigit', icon: '💎', name: 'Triple-Digit Treasure', desc: 'Add up a pile of pirate gold!', color: 'pink', track: 'g2' },
  { id: 'arrayarchitect', icon: '�️', name: 'Array Architect', desc: 'Build rectangles from rows of bricks!', color: 'orange', track: 'g2' },
  { id: 'hundreds', icon: '🔍', name: 'Hundreds Hide & Seek', desc: 'Count to find hiding animals!', color: 'purple', track: 'g2' },
  { id: 'prefixpals', icon: '🔑', name: 'Prefix Pals', desc: 'Crack the prefix code!', color: 'blue', track: 'g2' },
  { id: 'pluralpuzzlers', icon: '🧩', name: 'Plural Puzzlers', desc: 'Pick the right plural — even the tricky ones!', color: 'green', track: 'g2' },
  { id: 'contextcluecove', icon: '🔎', name: 'Context Clue Cove', desc: 'Read the sentence, find the meaning!', color: 'purple', track: 'g2' },
  { id: 'commacrew', icon: '✉️', name: 'Comma Crew', desc: 'Mail letters with commas in the right spots!', color: 'pink', track: 'g2' },
  { id: 'conjunctionjunction', icon: '🚂', name: 'Conjunction Junction', desc: 'Couple sentences with and, but, or, so, because!', color: 'blue', track: 'g2' },
  { id: 'poetrypark', icon: '🎭', name: 'Poetry Park', desc: 'Rhymes, rhythm, and poem types!', color: 'purple', track: 'g2' },
  // Cross-curricular science + social studies (2026-08-29 back-to-school)
  { id: 'earthexplorer', icon: '🌍', name: 'Earth Explorer', desc: 'Continents, oceans, and landforms!', color: 'green', track: 'g2' },
  { id: 'mattermixer', icon: '🧪', name: 'Matter Mixer', desc: 'Solids, liquids, gases + state changes!', color: 'purple', track: 'g2' },
  // 2nd Grade expansion — back-to-school 2026 (math + ELA + cross-curricular)
  { id: 'wordproblemwoods', icon: '🌲', name: 'Word Problem Woods', desc: 'Solve real-life math stories!', color: 'green', track: 'g2' },
  { id: 'measureme', icon: '📏', name: 'Measure Me', desc: 'Lengths in inches, cm, paper clips!', color: 'blue', track: 'g2' },
  { id: 'placevaluepirates', icon: '🏴‍☠️', name: 'Place Value Pirates', desc: 'Hundreds, tens, ones — count to 1000!', color: 'purple', track: 'g2' },
  { id: 'graphgarden', icon: '📊', name: 'Graph Garden', desc: 'Read & make bar graphs!', color: 'orange', track: 'g2' },
  { id: 'plusminus10and100', icon: '🚀', name: 'Plus/Minus 10 and 100', desc: 'Mental math fluency!', color: 'purple', track: 'g2' },
  { id: 'adjectiveadventure', icon: '✍️', name: 'Adjective Adventure', desc: 'Describing words for any noun!', color: 'orange', track: 'g2' },
  { id: 'verbvault', icon: '🕰️', name: 'Verb Vault', desc: 'Past tense of irregular verbs!', color: 'purple', track: 'g2' },
  { id: 'symmetrysafari', icon: '🦋', name: 'Symmetry Safari', desc: 'Lines of symmetry on shapes!', color: 'pink', track: 'g2' },
  { id: 'mapskills', icon: '🗺️', name: 'Map Skills', desc: 'Compass rose and grid maps!', color: 'blue', track: 'g2' },
  { id: 'fivesenseslab', icon: '👁️', name: 'Five Senses Lab', desc: 'Body science with senses!', color: 'green', track: 'g2' },
  { id: 'communityhelpers', icon: '👮', name: 'Community Helpers', desc: 'Who to call for what!', color: 'blue', track: 'g2' },
  // Games (pure games, cross-grade)
  { id: 'dotsandboxes', icon: '📦', name: 'Dots & Boxes', desc: 'Draw lines, claim boxes, win!', color: 'blue', track: 'games' },
  { id: 'tictactoe', icon: '⭕', name: 'Tic Tac Toe', desc: 'X vs O — three in a row wins!', color: 'orange', track: 'games' },
  { id: 'game2048', icon: '🔢', name: '2048', desc: 'Swipe to combine matching tiles!', color: 'orange', track: 'games' },
  { id: 'threes', icon: '🎲', name: 'Threes', desc: '1+1=2, 2+2=4, 3+3=6 — keep doubling!', color: 'blue', track: 'games' },
  { id: 'match3', icon: '🍬', name: 'Match-3', desc: 'Swap candies to make 3 in a row!', color: 'pink', track: 'games' },
  { id: 'stacktower', icon: '🏗️', name: 'Stack Tower', desc: 'Time your tap to stack blocks high!', color: 'orange', track: 'games' },
  { id: 'flappybird', icon: '🐦', name: 'Flappy Bird', desc: 'Tap to flap, dodge the pipes!', color: 'blue', track: 'games' },
  { id: 'tetris', icon: '🧱', name: 'Tetris', desc: 'Stack blocks, clear lines!', color: 'blue', track: 'games' },
  { id: 'wordle', icon: '🟩', name: 'Wordle', desc: 'Guess the 4-letter word!', color: 'green', track: 'games' },
  // Classic calculator games (retro section)
  { id: 'penguins', icon: '🐧', name: 'Penguins', desc: 'Push ice to fill the holes!', color: 'blue', track: 'games' },
  { id: 'lunarlander', icon: '🌙', name: 'Lunar Lander', desc: 'Land softly on the pad!', color: 'purple', track: 'games' },
  { id: 'avalanche', icon: '🪨', name: 'Avalanche', desc: 'Dodge the falling boulders!', color: 'green', track: 'games' },
  { id: 'galaxy', icon: '👾', name: 'Galaxy Defenders', desc: 'Shoot the aliens before they get you!', color: 'purple', track: 'games' },
  { id: 'tank', icon: '🚜', name: 'Indestructotank', desc: 'Blast the enemy tanks before they get you!', color: 'orange', track: 'games' },
  // Paragraph Reader — 2026-09-19 (2nd grade fluent-reading companion to ReadAlong)
  { id: 'paragraph', icon: '📜', name: 'Paragraph Reader', desc: 'Listen to the story and follow along!', color: 'indigo', track: 'g2' },
];
type Room = 'Play' | 'Learn' | 'Play Together';
const doors:Room[]=['Play','Learn','Play Together'];
const grades = {g1:'Grade 1', g2:'Grade 2', feelings:'Feelings'} as const;
const together=['twin','dotsandboxes','tictactoe'];
const library:Activity[]=[
 {id:'moonfin',icon:'🐟',name:'Moonfin',desc:'Swim through five magic ponds',track:'games',color:'blue'},
 {id:'twin',icon:'🏮',name:'Twin Lanterns',desc:'Share a screen or compare clues out loud',track:'games',color:'purple'},
 ...ACTIVITIES,
 {id:'campus',icon:'🏫',name:'3D School',desc:'Explore the campus',track:'g1',color:'yellow'}
];
const key='kids.shelf.v1';
function readShelf(){
 const blank={favorites:[] as View[],seen:[] as View[],trips:0,stars:0,temporary:false};
 function read(name:string){
  try{return localStorage.getItem(name)}catch{if(name===key)blank.temporary=true;return null}
 }
 function json(name:string){
  try{return JSON.parse(read(name)||'{}')}catch{return null}
 }
 const data=json(key);
 for(const field of ['favorites','seen'] as const){
  blank[field]=library.filter(a=>Array.isArray(data?.[field])&&data[field].includes(a.id)).map(a=>a.id);
 }
 for(let i=1;i<=20;i++)if(read('twin.trip.'+i)==='won')blank.trips++;
 const stars=json('moonfin2')?.stars;
 if(Array.isArray(stars))blank.stars=stars.slice(0,15).reduce((n,v)=>n+(Number.isInteger(v)&&v>=0&&v<=3?v:0),0);
 return blank;
}
function refreshShelf(old:ReturnType<typeof readShelf>|null,data:ReturnType<typeof readShelf>){
 return old&&(old.temporary||data.temporary)?{...data,favorites:old.favorites,seen:old.seen,temporary:true}:data;
}
export default function Home(){
 const [room,setRoom]=useState<Room|null>(null);
 const [grade,setGrade]=useState<keyof typeof grades>('g1');
 const [view,setView]=useState<View>('home');
 const [shelf,setShelf]=useState<ReturnType<typeof readShelf>|null>(null);
 const kidName='Explorer';
 useEffect(()=>{function refresh(){const data=readShelf();setShelf(old=>refreshShelf(old,data))}
 refresh();window.addEventListener('pageshow',refresh);return()=>window.removeEventListener('pageshow',refresh)},[view]);
 function mark(field:'favorites'|'seen',id:View){
  const data=refreshShelf(shelf,readShelf());
  const next={...data,[field]:data[field].includes(id)?field==='seen'?data[field]:data[field].filter(x=>x!==id):[...data[field],id]};
  try{localStorage.setItem(key,JSON.stringify({favorites:next.favorites,seen:next.seen}));next.temporary=false}catch{next.temporary=true}
  setShelf(next);
 }
 function home(){setRoom(null);setView('home');window.scrollTo(0,0)}
 const homeButton=<button className="hubHome" aria-label="Home" onClick={home}>← Home</button>;
 if(view==='moonfin'||view==='twin')return <div className="hubFrame">{homeButton}<iframe title={view==='moonfin'?'Moonfin':'Twin Lanterns'} src={'/'+view+'.html'}/></div>;
 if(view!=='home')return <>{homeButton}<main className="app-main">
        {view === 'draw' && <DrawingCanvas onBack={() => setView('home')} kidName={kidName} />}
        {view === 'story' && <StoryMachine kidName={kidName} onBack={() => setView('home')} />}
        {view === 'match' && <AnimalMatch onBack={() => setView('home')} kidName={kidName} />}
        {view === 'sound' && <SoundLab onBack={() => setView('home')} kidName={kidName} />}
        {view === 'math' && <MathLab onBack={() => setView('home')} kidName={kidName} />}
        {view === 'madlib' && <MadLibs onBack={() => setView('home')} kidName={kidName} />}
        {view === 'readalong' && <ReadAlong onBack={() => setView('home')} kidName={kidName} />}
        {view === 'time' && <TellTime onBack={() => setView('home')} kidName={kidName} />}
        {view === 'robot' && <IsTheRobotRight onBack={() => setView('home')} kidName={kidName} />}
        {view === 'truefalse' && <TrueFalse onBack={() => setView('home')} kidName={kidName} />}
        {view === 'sentence' && <SentenceBuilder onBack={() => setView('home')} kidName={kidName} />}
        {view === 'equal' && <EqualParts />}
        {view === 'syllable' && <SyllableScooper />}
        {view === 'codebots' && <CodeBots onBack={() => setView('home')} kidName={kidName} />}
        {view === 'statefinder' && <StateFinder onBack={() => setView('home')} kidName={kidName} />}
        {view === 'pixelstudio' && <PixelCanvas onBack={() => setView('home')} />}
        {view === 'colorlab' && <ColorLab onBack={() => setView('home')} />}
        {view === 'tensones' && <TensOnesExplorer onBack={() => setView('home')} />}
        {view === 'bossyr' && <BossyRRacer onBack={() => setView('home')} />}
        {view === 'coin' && <CoinChallenge onBack={() => setView('home')} />}
        {view === 'storyqa' && <StoryQA onBack={() => setView('home')} />}
        {view === 'sentfix' && <SentenceFixer onBack={() => setView('home')} />}
        {view === 'plantcycle' && <PlantLifeCycle onBack={() => setView('home')} />}
        {view === 'pluralbuilder' && <PluralBuilder onBack={() => setView('home')} kidName={kidName} />}
        {view === 'basewordsorter' && <BasewordSorter onBack={() => setView('home')} kidName={kidName} />}
        {view === 'bugcatcher' && <BugCatcher onBack={() => setView('home')} kidName={kidName} />}
        {view === 'bunnyhop' && <BunnyHop onBack={() => setView('home')} kidName={kidName} />}
        {view === 'photoframe' && <PhotoFrameMaker onBack={() => setView('home')} kidName={kidName} />}
        {view === 'mirrordraw' && <MirrorDraw onBack={() => setView('home')} kidName={kidName} />}
        {view === 'numberbingo' && <NumberBingo onBack={() => setView('home')} kidName={kidName} />}
        {view === 'beatcomposer' && <BeatComposer onBack={() => setView('home')} kidName={kidName} />}
        {view === 'dotsandboxes' && <DotsAndBoxes onBack={() => setView('home')} kidName={kidName} />}
        {view === 'twodigit' && <TwoDigitSprint onBack={() => setView('home')} kidName={kidName} />}
        {view === 'borrowbay' && <BorrowBay onBack={() => setView('home')} kidName={kidName} />}
        {view === 'timeto5' && <TimeToFive onBack={() => setView('home')} kidName={kidName} />}
        {view === 'equalgroups' && <EqualGroups onBack={() => setView('home')} kidName={kidName} />}
        {view === 'contraction' && <ContractionCoop onBack={() => setView('home')} kidName={kidName} />}
        {view === 'compound' && <CompoundForge onBack={() => setView('home')} kidName={kidName} />}
        {view === 'skipcount' && <SkipCounter onBack={() => setView('home')} kidName={kidName} />}
        {view === 'suffixsort' && <SuffixSorter onBack={() => setView('home')} kidName={kidName} />}
        {view === 'feelingsmatch' && <FeelingsMatch onBack={() => setView('home')} kidName={kidName} />}
        {view === 'friendfixer' && <FriendshipFixer onBack={() => setView('home')} kidName={kidName} />}
        {view === 'moodwheel' && <MoodWheel onBack={() => setView('home')} kidName={kidName} />}
        {view === 'convstarters' && <ConversationStarters onBack={() => setView('home')} kidName={kidName} />}
        {view === 'kindwordbingo' && <KindWordBingo onBack={() => setView('home')} kidName={kidName} />}
        {view === 'shapesafari' && <ShapeSafari onBack={() => setView('home')} kidName={kidName} />}
        {view === 'oddeven' && <OddEvenOasis onBack={() => setView('home')} kidName={kidName} />}
        {view === 'comparecastles' && <CompareCastles onBack={() => setView('home')} kidName={kidName} />}
        {view === 'timetravel' && <TimeTravel onBack={() => setView('home')} kidName={kidName} />}
        {view === 'tripledigit' && <TripleDigitTreasure onBack={() => setView('home')} kidName={kidName} />}
        {view === 'arrayarchitect' && <ArrayArchitect onBack={() => setView('home')} kidName={kidName} />}
        {view === 'hundreds' && <HundredsHideSeek onBack={() => setView('home')} kidName={kidName} />}
        {view === 'prefixpals' && <PrefixPals onBack={() => setView('home')} kidName={kidName} />}
        {view === 'pluralpuzzlers' && <PluralPuzzlers onBack={() => setView('home')} kidName={kidName} />}
        {view === 'contextcluecove' && <ContextClueCove onBack={() => setView('home')} kidName={kidName} />}
        {view === 'commacrew' && <CommaCrew onBack={() => setView('home')} kidName={kidName} />}
        {view === 'conjunctionjunction' && <ConjunctionJunction onBack={() => setView('home')} kidName={kidName} />}
        {view === 'poetrypark' && <PoetryPark onBack={() => setView('home')} kidName={kidName} />}
        {view === 'earthexplorer' && <EarthExplorer onBack={() => setView('home')} kidName={kidName} />}
        {view === 'mattermixer' && <MatterMixer onBack={() => setView('home')} kidName={kidName} />}
        {view === 'tictactoe' && <TicTacToe onBack={() => setView('home')} kidName={kidName} />}
        {view === 'game2048' && <Game2048 onBack={() => setView('home')} kidName={kidName} />}
        {view === 'threes' && <Threes onBack={() => setView('home')} kidName={kidName} />}
        {view === 'match3' && <Match3 onBack={() => setView('home')} kidName={kidName} />}
        {view === 'stacktower' && <StackTower onBack={() => setView('home')} kidName={kidName} />}
        {view === 'flappybird' && <FlappyBird onBack={() => setView('home')} kidName={kidName} />}
        {view === 'tetris' && <Tetris onBack={() => setView('home')} kidName={kidName} />}
        {view === 'wordle' && <Wordle onBack={() => setView('home')} kidName={kidName} />}
        {view === 'penguins' && <Penguins onBack={() => setView('home')} kidName={kidName} />}
        {view === 'lunarlander' && <LunarLander onBack={() => setView('home')} kidName={kidName} />}
        {view === 'avalanche' && <Avalanche onBack={() => setView('home')} kidName={kidName} />}
        {view === 'galaxy' && <GalaxyDefenders onBack={() => setView('home')} kidName={kidName} />}
        {view === 'tank' && <Indestructotank onBack={() => setView('home')} kidName={kidName} />}
        {view === 'paragraph' && <ParagraphReader onBack={() => setView('home')} kidName={kidName} />}
        {view === 'wordproblemwoods' && <WordProblemWoods onBack={() => setView('home')} kidName={kidName} />}
        {view === 'measureme' && <MeasureMe onBack={() => setView('home')} kidName={kidName} />}
        {view === 'placevaluepirates' && <PlaceValuePirates onBack={() => setView('home')} kidName={kidName} />}
        {view === 'graphgarden' && <GraphGarden onBack={() => setView('home')} kidName={kidName} />}
        {view === 'plusminus10and100' && <PlusMinus10And100 onBack={() => setView('home')} kidName={kidName} />}
        {view === 'adjectiveadventure' && <AdjectiveAdventure onBack={() => setView('home')} kidName={kidName} />}
        {view === 'verbvault' && <VerbVault onBack={() => setView('home')} kidName={kidName} />}
        {view === 'symmetrysafari' && <SymmetrySafari onBack={() => setView('home')} kidName={kidName} />}
        {view === 'mapskills' && <MapSkills onBack={() => setView('home')} kidName={kidName} />}
        {view === 'fivesenseslab' && <FiveSensesLab onBack={() => setView('home')} kidName={kidName} />}
        {view === 'communityhelpers' && <CommunityHelpers onBack={() => setView('home')} kidName={kidName} />}
 </main></>;
 function tile(a:Activity){
  const fav=!!shelf?.favorites.includes(a.id);
  const label=<><span>{a.icon}</span><strong>{a.name}</strong><small>{a.desc}</small></>;
  return <article key={a.id}>
   {a.id==='campus'?<a href="/school-3d" onClick={()=>mark('seen',a.id)}>{label}</a>:<button aria-label={a.name} onClick={()=>{mark('seen',a.id);setView(a.id);window.scrollTo(0,0)}}>{label}</button>}
   <button className="heart" aria-label={'Favorite '+a.name} aria-pressed={fav} onClick={()=>mark('favorites',a.id)}>{fav?'♥':'♡'}</button>
   {shelf?.seen.includes(a.id)&&<b aria-label="Explored">✓</b>}
  </article>
 }
 const list=library.filter(a=>!room?shelf?.favorites.includes(a.id):room==='Play Together'?together.includes(a.id):room==='Play'?a.track==='games'&&a.id!=='twin':a.id==='campus'||a.track===grade);
 if(room==='Learn')list.unshift(...list.splice(list.findIndex(a=>a.id==='campus'),1));
 return <main className="lagoon">
 <div className="harbor">
 {room?homeButton:<div className="buddy"/>}
 <h1>{room||<>GoodBot <em>Kids</em></>}</h1>
 {!room&&<nav>{doors.map((name,i)=><button key={name} aria-label={name} onClick={()=>{setRoom(name);window.scrollTo(0,0)}}><span className={'scene s'+i}/>{name}</button>)}</nav>}
 {room==='Learn'&&<div className="grades">{(Object.keys(grades) as Array<keyof typeof grades>).map(g=><button key={g} aria-pressed={g===grade} onClick={()=>setGrade(g)}>{grades[g]}</button>)}</div>}
 {!room&&<><p className="passport">✓ {shelf?.seen.length||0} explored　 ★ {shelf?.stars||0} pond stars　 🏮 {shelf?.trips||0}/20 trips</p><h2>My favorites</h2>{!list.length&&<p>Tap a ♡ to keep a game here.</p>}</>}
 {shelf?.temporary&&<p>Saving is unavailable on this tablet.</p>}
 <section>{list.map(tile)}</section>
 {!room&&<a className="parents" href="/dashboard">Parent dashboard</a>}
 </div></main>
}
