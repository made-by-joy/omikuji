const LABELS = ['願い事', '金運', '恋愛', '仕事'];
const RESULTS = [
  {id: 'daikichi',  rank: '大吉', weight: 25, lines: ['思い通りに叶う', '臨時収入あり', '良い出会いあり', '努力が実を結ぶ']},
  {id: 'chukichi',  rank: '中吉', weight: 20, lines: ['少し遅れて叶う', '貯金が増える', '身近な人と進展あり', '新しい機会に恵まれる']},
  {id: 'shokichi',  rank: '小吉', weight: 15, lines: ['人の助けで叶う', '買い物に福あり', '友人の紹介に縁あり', '得意なことで評価される']},
  {id: 'kichi',     rank: '吉',   weight: 20, lines: ['諦めなければ叶う', '使い道を選べば吉', '自分から誘うと吉', '新しい挑戦に福あり']},
  {id: 'suekichi',  rank: '末吉', weight: 15, lines: ['年の後半に叶う', '秋から上向く', '焦らず待てば縁あり', '積み重ねが秋に実る']},
  {id: 'kyo',       rank: '凶',   weight: 5,  lines: ['今は待つとき', '衝動買いに注意', '早とちりに注意', '確認を怠るべからず']},
];
const BASE = 'https://made-by-joy.github.io/omikuji/';
if (typeof module !== 'undefined') module.exports = {LABELS, RESULTS, BASE};
