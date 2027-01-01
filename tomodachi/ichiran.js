// のせる物の一覧。1行 足せば、ボタンが 1つ 増える（id は 英数字・ほかと 重ならない物。絵は e/<id>.jpg）
// mv を 付けた 物は 動画1本。../sakuhin/<mv>.mp4 と .jpg を、douga/ の 画面で 見せる（tate:true＝縦長）。url は 'douga/?v=<id>'
const ICHIRAN = [
  { id: 'kotonoha', midashi: 'ゲーム', name: 'ことのはクロニクル', hitokoto: 'えいごの ことばで たたかう ぼうけん', url: 'https://helmetto2-prog.github.io/midori-games/kotonoha/' },
  { id: 'nyanko',   midashi: 'ゲーム', name: 'ねこ大戦争',       hitokoto: 'ねこを だして おしろを まもる（よこむきで あそぶ）', url: 'https://helmetto2-prog.github.io/midorinyanko/' },
  { id: 'neko',     midashi: 'ゲーム', name: 'ねこ置きパズル',   hitokoto: 'ねこを 1ぴきずつ おく パズル', url: 'https://helmetto2-prog.github.io/midori-games/neko-oki/' },
  { id: 'nanpure',  midashi: 'ゲーム', name: 'ナンプレ',         hitokoto: 'すうじの パズル。5もんだけ', url: 'https://helmetto2-prog.github.io/midori-games/nanpure5/' },
  { id: 'sakuhin',  midashi: '作品',   name: '作品',             hitokoto: '庭のCGの 動画と 絵本', url: 'https://helmetto2-prog.github.io/tanpatsu-news/sakuhin/' },
  { id: 'mochitsuki', midashi: '作品', name: 'みどりくんの餅つき', hitokoto: 'うさぎと もちを つく 動画。音つき', url: 'douga/?v=mochitsuki', mv: 'mochitsuki', tate: true },
];
// 管理者画面の 一覧の 1人分（よび名と えらんだ物）を 文字に する・もどす。友達に 渡す アドレスには 使わない
const Fuda = {
  tsukuru(n, i) { return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ n, i })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  yomu(s) {
    try {
      const j = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
      if (typeof j.n !== 'string' || !Array.isArray(j.i)) return null;
      return { n: [...j.n].slice(0, 12).join(''), i: ICHIRAN.map(x => x.id).filter(id => j.i.includes(id)) };
    } catch (e) { return null; }
  }
};
// 友達を足した時に はじめに 印が付く物・名前なしで開いた時に 出す物
const FUTSUU = ['nyanko', 'neko', 'nanpure'];
// 友達ごとの「見せる物」を 置く所（ゲームの順位表と 同じ台帳）。入れるのは でたらめな番号と、上の id だけ。よび名は 入れない
const OKI = 'https://script.google.com/macros/s/AKfycbz3yJMoui8-HX0iec4dLgW-Wk2nwBxa8t86CmGiuU9-PqqjG8PVb6emUodSweBZfID0Mw/exec', BAN = /^[a-z][a-z0-9]{9}$/;
const erabu = s => { const g = String(s || '').split('.'); return ICHIRAN.map(x => x.id).filter(id => g.includes(id)); };
async function tsunagu(saki, naka) { // 12秒で あきらめる。つながらない時は null
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 12000);
  try { const j = await (await fetch(OKI + saki, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: ac.signal, ...naka })).json(); return j && j.ok ? j : null; } catch (e) { return null; } finally { clearTimeout(t); }
}
const toru = async b => ((await tsunagu('?action=oki&k=' + b.join('.') + '&t=' + Date.now())) || {}).d || null; // {番号:{v:見せる物}}
