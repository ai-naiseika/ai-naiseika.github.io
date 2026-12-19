// 舞台と字の倍率（設計は 390×640。PC の左右の森・舞台の外の字も同じ倍率）。
// 最初に描く前に決める：後から変えると、PC ではページの字を丸ごと組み直し、いちばん大きい絵が遅れる（2026-12-19）
window.koboFit = () => {
  const $ = (id) => document.getElementById(id), wrap = $('stageWrap'), s = Math.max(0.62, Math.min(innerWidth / 390, (innerHeight - 96) / 640, 1.45));
  $('stage').style.transform = $('stageUi').style.transform = `scale(${s})`;
  wrap.style.height = `${Math.round(640 * s)}px`;
  document.documentElement.style.setProperty('--s', String(s));
  wrap.classList.toggle('wide', innerWidth > Math.round(390 * s) + 1);   // 左右に空きがある時だけ広い森
  $('stage').style.setProperty('--wall-end', Math.max(5, innerWidth / 2 / s / 90 + 1.5).toFixed(2));   // 壁が画面の外へ出きる大きさ
  return s;
};
window.koboFit();
