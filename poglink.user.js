// ==UserScript==
// @name         PogLink
// @namespace    tlt
// @version      0.0.1
// @homepageURL  https://github.com/bartopanzer/poglink
// @supportURL   https://github.com/bartopanzer/poglink/issues
// @downloadURL  https://raw.githubusercontent.com/bartopanzer/poglink/main/poglink.user.js
// @updateURL    https://raw.githubusercontent.com/bartopanzer/poglink/main/poglink.user.js
// @license      MIT
// @author       Bartopanzer
// @icon         data:image/jpeg;base64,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
// @description  Twitch + Kick: HLS links, quality player, download manager (pause/stop/progress), chat logs, recording queue
// @match        https://www.twitch.tv/*
// @match        https://twitch.tv/*
// @match        https://kick.com/*
// @match        https://www.kick.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_setClipboard
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @grant        GM_info
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @connect      kick.com
// @connect      stream.kick.com
// @connect      cloudfront.net
// @connect      *
// @require      https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js
// ==/UserScript==
(function () {
'use strict';
const VER = '0.0.1';
const REPO = 'https://github.com/bartopanzer/poglink';
const CID = 'kimne78kx3ncx6brgo4mv6wki5h1ko';
const H_CHAT = 'b70a3591ff0f4e0313d126c6a1502d79a1c02baebb288227c582044aa76adf6a';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PLAT = /(^|\.)kick\.com$/i.test(location.hostname) ? 'kick' : 'twitch';
const lum = hex => { const h6 = hex.replace('#', ''); const c = [0, 2, 4].map(i => parseInt(h6.substr(i, 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };

/* ---------- network helpers (sniffer + cross-origin requests) ---------- */
const PEEPO = 'data:image/jpeg;base64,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';
const UW = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
const M3U8_RX = /https?:\\?\/\\?\/[^"'\s\\<>]+?\.m3u8[^"'\s\\<>]*/gi;
const SNIFF = [];
function scanText(tx) {
  if (typeof tx !== 'string' || tx.indexOf('m3u8') < 0) return [];
  return (tx.match(M3U8_RX) || []).map(u => u.replace(/\\\//g, '/').replace(/\\u0026/g, '&'));
}
function sniffAdd(tx) { scanText(tx).forEach(u => { if (!SNIFF.includes(u)) SNIFF.push(u); if (SNIFF.length > 30) SNIFF.shift(); }); }
const pickM3u8 = list => list.find(u => /master|playlist/i.test(u)) || list[0] || null;
if (PLAT === 'kick') {
  try {
    const of = UW.fetch;
    UW.fetch = function (i, ...a) {
      const p = of.call(this, i, ...a);
      try {
        sniffAdd(typeof i === 'string' ? i : i && i.url);
        p.then(r => { if (/\/api\/|m3u8/.test(r.url || '')) r.clone().text().then(sniffAdd).catch(() => {}); }).catch(() => {});
      } catch (e) {}
      return p;
    };
    const oo = UW.XMLHttpRequest.prototype.open;
    UW.XMLHttpRequest.prototype.open = function (m, u, ...r) {
      try {
        sniffAdd(String(u));
        if (/\/api\/|m3u8/.test(String(u))) this.addEventListener('load', () => { try { if (!this.responseType || this.responseType === 'text') sniffAdd(this.responseText); } catch (e) {} });
      } catch (e) {}
      return oo.call(this, m, u, ...r);
    };
    new PerformanceObserver(l => l.getEntries().forEach(e => sniffAdd(e.name))).observe({ type: 'resource', buffered: true });
  } catch (e) {}
}
const HAS_GM = typeof GM_xmlhttpRequest === 'function';
function gmReq(url, type, opts) {
  opts = opts || {};
  return new Promise((res, rej) => {
    GM_xmlhttpRequest({ url, method: opts.method || 'GET', headers: opts.headers, data: opts.data, responseType: type,
      onload: r => (r.status >= 200 && r.status < 300) ? res(r.response) : rej(new Error('HTTP ' + r.status)),
      onerror: () => rej(new Error('Network error')), ontimeout: () => rej(new Error('Timeout')) });
  });
}
function kickHdr(url) {
  try { if (!/(^|\.)kick\.com$/i.test(new URL(url).hostname)) return undefined; } catch (e) { return undefined; }
  const tok = typeof kAuthTok === 'function' ? kAuthTok() : '';
  return tok ? { Authorization: 'Bearer ' + tok } : undefined;
}
async function xGet(url, type) {
  const order = PLAT === 'kick' ? ['gm', 'fetch'] : ['fetch', 'gm'];
  let err;
  for (const m of order) {
    try {
      if (m === 'gm') { if (!HAS_GM) continue; return await gmReq(url, type, { headers: kickHdr(url) }); }
      const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status);
      return type === 'arraybuffer' ? await r.arrayBuffer() : await r.text();
    } catch (e) { err = e; }
  }
  throw err || new Error('Network error');
}
const xText = url => xGet(url, 'text');
const xBuf = url => xGet(url, 'arraybuffer');
async function twJson(url, headers, body) {
  if (PLAT === 'twitch' || !HAS_GM) { const r = await fetch(url, { method: 'POST', headers, body: body || undefined }); return r.json(); }
  return JSON.parse(await gmReq(url, 'text', { method: 'POST', headers, data: body || '' }));
}

/* ---------- i18n (English base, Italian automatic) ---------- */
const IT = {
  'This page':'Questa pagina','Favorites':'Preferiti','Recordings':'Registrazioni','Settings':'Impostazioni','Guide':'Guida','Report':'Segnalazione',
  'Refresh':'Aggiorna','Open channel':'Apri canale','Remove':'Rimuovi','Remove %s? Saved links are kept.':'Rimuovere %s? I link salvati restano.',
  'Loading...':'Caricamento...','Channel not found':'Canale non trovato','Video not available':'Video non disponibile','Offline':'Offline',
  'Saved links':'Link salvati','No saved links.':'Nessun link salvato.','Latest broadcasts':'Ultime dirette','LIVE':'LIVE',
  'Quality':'Qualità','Reload qualities':'Ricarica qualità','Copy link':'Copia link','Play':'Play','Save':'Salva','Download live':'Scarica live',
  'min':'min','min (empty = until you stop)':'min (vuoto = finché non fermi)','streamlink cmd':'comando streamlink','yt-dlp cmd':'comando yt-dlp',
  'from (empty = start)':'da (vuoto = inizio)','to (empty = end)':'a (vuoto = fine)','Copy':'Copia','Delete':'Elimina','Download':'Scarica',
  'Copied':'Copiato','Saved':'Salvato','viewers':'spettatori','(untitled)':'(senza titolo)','expires in about 12h':'scade tra circa 12 ore',
  'Auto (master)':'Auto (master)','Stop & save':'Stop e salva','Copy URL':'Copia URL','Close':'Chiudi','Nothing recorded':'Niente registrato',
  'Document PiP not supported here':'Document PiP non supportato qui','PiP not supported':'PiP non supportato','min (empty = until stop)':'min (vuoto = finché non fermi)',
  'Logo corner':'Angolo del logo','Top-left':'In alto a sinistra','Top-right':'In alto a destra','Bottom-left':'In basso a sinistra','Bottom-right':'In basso a destra',
  'Size':'Dimensione','Play opens in':'Play si apre in','New tab':'Nuova tab','Floating window (in page)':'Finestra flottante (nella pagina)','Popup window':'Finestra popup',
  'Pause and mute the site player on Play':'Metti in pausa e muta il player del sito con Play',
  'Use my Twitch login for tokens (Turbo/sub status; off = anonymous)':'Usa il mio login Twitch per i token (stato Turbo/abbonamento; spento = anonimo)',
  'Theme':'Tema','Language':'Lingua','Auto':'Auto','Colors apply when theme is Custom.':'I colori valgono con il tema Custom.','Save settings':'Salva impostazioni',
  'Accent':'Accento','Background':'Sfondo','Panels':'Pannelli','Cards':'Schede','Buttons':'Pulsanti','Text':'Testo',
  'Bug report':'Segnalazione errori','Copy debug info':'Copia info di debug',
  'Contains version, browser, settings and recent errors. No tokens, cookies or stream links.':'Contiene versione, browser, impostazioni ed errori recenti. Nessun token, cookie o link dei flussi.',
  'Twitch':'Twitch','Midnight':'Midnight','Light':'Chiaro','Terminal':'Terminale','Amber':'Ambra','Slate':'Ardesia','Custom':'Custom',
  'Quick start':'Guida rapida','Open a channel or a VOD on Twitch to see its data here.':'Apri un canale o un VOD su Twitch per vedere qui i suoi dati.',
  'Open a channel on Twitch and press "Add to favorites" in This page.':'Apri un canale su Twitch e premi "Aggiungi ai preferiti" in Questa pagina.',
  'Add to favorites':'Aggiungi ai preferiti','\u2713 In favorites':'\u2713 Nei preferiti','Highest (default)':'Massima (predefinita)',
  'Part':'Parte','Full VOD':'VOD intero','Download full':'Scarica tutto','Download part':'Scarica parte','Record chat':'Registra chat',
  'Stop chat log':'Ferma log chat','Queue VOD':'Metti in coda il VOD','Downloads':'Download','Pause':'Pausa','Resume':'Riprendi','Stop':'Stop',
  'Dismiss':'Rimuovi','Paused':'In pausa','Done':'Fatto','Error':'Errore','Cancelled':'Annullato','saved as':'salvato come',
  'Default setup':'Impostazioni predefinite','Default quality':'Qualità predefinita','Ask where to save (Chrome/Edge)':'Chiedi dove salvare (Chrome/Edge)',
  'Record chat together with the live':'Registra la chat insieme alla live','Default minutes for live recording':'Minuti predefiniti per la registrazione live',
  'Save defaults':'Salva predefiniti','Queue':'Coda','Queue is empty.':'La coda è vuota.','Waiting for the broadcast to end...':'In attesa che la diretta finisca...',
  'Ready to download':'Pronto da scaricare','Queued':'Aggiunto alla coda','Remove from queue':'Togli dalla coda','VOD ready':'VOD pronto',
  'Queue note':'Il VOD di una diretta in corso non è scaricabile finché la diretta non finisce. Premi "Metti in coda il VOD" durante la live: con una pagina Twitch aperta lo script controlla ogni minuto e, quando il VOD compare, lo scarichi da qui con un clic.',
  'Save note':'Chrome/Edge: lo script chiede dove salvare e scrive il file direttamente su disco. Firefox non può scegliere la cartella: il file va nella cartella di download del browser.',
  'yt-dlp help':'yt-dlp è un programma gratuito da riga di comando che scarica video. Questo tasto copia il comando pronto: installa yt-dlp, incollalo in un terminale e scarica questo VOD (qualità migliore di default).',
  'Chat .txt':'Chat .txt','Chat .json':'Chat .json',
  'Icon size next to Drops (% of neighbor icon)':"Dimensione accanto ai Drops (% dell'icona vicina)",'Custom logo (SVG code or image URL, empty = default)':'Logo personalizzato (codice SVG o URL immagine, vuoto = predefinito)',
  '\u2605 Preference 1 (live channel, default)':'\u2605 Preferenza 1 (canale in diretta, predefinita)','\u2606 Preference 2 (VOD pages, optional)':'\u2606 Preferenza 2 (pagine VOD, facoltativa)','Use preference 2 on VOD pages (off = always preference 1)':'Usa la preferenza 2 nelle pagine VOD (spenta = sempre la preferenza 1)','Corner offset':'Distanza dall\'angolo',
  'Unmute':'Attiva audio','Started muted (browser autoplay policy): press the speaker to unmute':"Partito senza audio (blocco autoplay del browser): premi l'altoparlante per attivarlo",'Click the video to start':'Clicca sul video per avviare',
  'Logo position':'Posizione del logo','Next to the Drops icon (chat bar)':"Accanto all'icona Drops (barra della chat)",'Corner of the player':'Angolo del player','right of it':'a destra','left of it':'a sinistra'
};
const ROWS = [
['This page','Questa pagina','Эта страница','Diese Seite','Cette page','이 페이지','Esta página','このページ','当前页面','Esta página'],
['Favorites','Preferiti','Избранное','Favoriten','Favoris','즐겨찾기','Favoritos','お気に入り','收藏','Favoritos'],
['Recordings','Registrazioni','Записи','Aufnahmen','Enregistrements','녹화','Grabaciones','録画','录制','Gravações'],
['Settings','Impostazioni','Настройки','Einstellungen','Paramètres','설정','Ajustes','設定','设置','Configurações'],
['Guide','Guida','Руководство','Anleitung','Guide','가이드','Guía','ガイド','指南','Guia'],
['Report','Segnalazione','Отчёт','Fehlerbericht','Signalement','문제 보고','Informe','不具合報告','问题报告','Relatório'],
['Refresh','Aggiorna','Обновить','Aktualisieren','Actualiser','새로고침','Actualizar','更新','刷新','Atualizar'],
['Open channel','Apri canale','Открыть канал','Kanal öffnen','Ouvrir la chaîne','채널 열기','Abrir canal','チャンネルを開く','打开频道','Abrir canal'],
['Remove','Rimuovi','Удалить','Entfernen','Retirer','제거','Quitar','削除','移除','Remover'],
['Loading...','Caricamento...','Загрузка...','Lädt...','Chargement...','불러오는 중...','Cargando...','読み込み中...','加载中...','Carregando...'],
['Offline','Offline','Не в сети','Offline','Hors ligne','오프라인','Sin conexión','オフライン','离线','Offline'],
['Quality','Qualità','Качество','Qualität','Qualité','화질','Calidad','画質','画质','Qualidade'],
['Copy stream link','Copia link del flusso','Копировать ссылку потока','Stream-Link kopieren','Copier le lien du flux','스트림 링크 복사','Copiar enlace del stream','配信リンクをコピー','复制直播流链接','Copiar link do stream'],
['Play','Play','Смотреть','Abspielen','Lire','재생','Reproducir','再生','播放','Reproduzir'],
['Save','Salva','Сохранить','Speichern','Enregistrer','저장','Guardar','保存','保存','Salvar'],
['Copy','Copia','Копировать','Kopieren','Copier','복사','Copiar','コピー','复制','Copiar'],
['Delete','Elimina','Удалить','Löschen','Supprimer','삭제','Eliminar','削除','删除','Excluir'],
['Download','Scarica','Скачать','Herunterladen','Télécharger','다운로드','Descargar','ダウンロード','下载','Baixar'],
['Copied','Copiato','Скопировано','Kopiert','Copié','복사됨','Copiado','コピーしました','已复制','Copiado'],
['Saved','Salvato','Сохранено','Gespeichert','Enregistré','저장됨','Guardado','保存しました','已保存','Salvo'],
['Close','Chiudi','Закрыть','Schließen','Fermer','닫기','Cerrar','閉じる','关闭','Fechar'],
['Stop & save','Stop e salva','Стоп и сохранить','Stopp & speichern','Arrêter et enregistrer','중지 및 저장','Parar y guardar','停止して保存','停止并保存','Parar e salvar'],
['Pause','Pausa','Пауза','Pause','Pause','일시정지','Pausa','一時停止','暂停','Pausar'],
['Resume','Riprendi','Продолжить','Fortsetzen','Reprendre','재개','Reanudar','再開','继续','Retomar'],
['Stop','Stop','Стоп','Stopp','Arrêter','중지','Detener','停止','停止','Parar'],
['Done','Fatto','Готово','Fertig','Terminé','완료','Hecho','完了','完成','Concluído'],
['Error','Errore','Ошибка','Fehler','Erreur','오류','Error','エラー','错误','Erro'],
['Cancelled','Annullato','Отменено','Abgebrochen','Annulé','취소됨','Cancelado','キャンセル','已取消','Cancelado'],
['Theme','Tema','Тема','Design','Thème','테마','Tema','テーマ','主题','Tema'],
['Language','Lingua','Язык','Sprache','Langue','언어','Idioma','言語','语言','Idioma'],
['Save settings','Salva impostazioni','Сохранить настройки','Einstellungen speichern','Enregistrer les paramètres','설정 저장','Guardar ajustes','設定を保存','保存设置','Salvar configurações'],
['Add to favorites','Aggiungi ai preferiti','В избранное','Zu Favoriten','Ajouter aux favoris','즐겨찾기에 추가','Añadir a favoritos','お気に入りに追加','添加到收藏','Adicionar aos favoritos'],
['✓ In favorites','✓ Nei preferiti','✓ В избранном','✓ In Favoriten','✓ Dans les favoris','✓ 즐겨찾기됨','✓ En favoritos','✓ お気に入り済み','✓ 已收藏','✓ Nos favoritos'],
['Highest (default)','Massima (predefinita)','Максимальное (по умолчанию)','Höchste (Standard)','Maximale (par défaut)','최고 화질(기본)','Máxima (predeterminada)','最高(既定)','最高(默认)','Máxima (padrão)'],
['Full VOD','VOD intero','Вся запись','Komplettes VOD','VOD complet','전체 VOD','VOD completo','VOD全体','完整VOD','VOD completo'],
['Download full','Scarica tutto','Скачать целиком','Komplett laden','Tout télécharger','전체 다운로드','Descargar todo','全体をダウンロード','下载全部','Baixar tudo'],
['Download part','Scarica parte','Скачать часть','Teil laden','Télécharger une partie','일부 다운로드','Descargar parte','一部をダウンロード','下载部分','Baixar parte'],
['Downloads','Download','Загрузки','Downloads','Téléchargements','다운로드','Descargas','ダウンロード','下载','Downloads'],
['Queue','Coda','Очередь','Warteschlange','File d’attente','대기열','Cola','キュー','队列','Fila'],
['Record','Registra','Запись','Aufnehmen','Enregistrer','녹화','Grabar','録画','录制','Gravar'],
['Watch in a new tab','Guarda in una nuova tab','Смотреть в новой вкладке','In neuem Tab ansehen','Regarder dans un nouvel onglet','새 탭에서 보기','Ver en una pestaña nueva','新しいタブで視聴','在新标签页观看','Assistir em nova aba'],
['Record in a background tab','Registra in una tab in background','Записывать в фоновой вкладке','In Hintergrund-Tab aufnehmen','Enregistrer dans un onglet en arrière-plan','백그라운드 탭에서 녹화','Grabar en una pestaña en segundo plano','バックグラウンドタブで録画','在后台标签页录制','Gravar em aba em segundo plano'],
['Download chat','Scarica chat','Скачать чат','Chat herunterladen','Télécharger le chat','채팅 다운로드','Descargar chat','チャットを保存','下载聊天','Baixar chat'],
['Record chat','Registra chat','Записывать чат','Chat aufzeichnen','Enregistrer le chat','채팅 녹화','Grabar chat','チャットを記録','录制聊天','Gravar chat'],
['Stop chat log','Ferma log chat','Остановить запись чата','Chat-Log stoppen','Arrêter le journal du chat','채팅 기록 중지','Detener registro del chat','チャット記録を停止','停止聊天记录','Parar registro do chat'],
['Chat format','Formato chat','Формат чата','Chat-Format','Format du chat','채팅 형식','Formato del chat','チャット形式','聊天格式','Formato do chat'],
['Export backup','Esporta backup','Экспорт копии','Backup exportieren','Exporter la sauvegarde','백업 내보내기','Exportar copia','バックアップを書き出す','导出备份','Exportar backup'],
['Import backup','Importa backup','Импорт копии','Backup importieren','Importer la sauvegarde','백업 가져오기','Importar copia','バックアップを読み込む','导入备份','Importar backup'],
['Reset settings','Reimposta impostazioni','Сбросить настройки','Einstellungen zurücksetzen','Réinitialiser les paramètres','설정 초기화','Restablecer ajustes','設定をリセット','重置设置','Redefinir configurações'],
['Backup and restore','Backup e ripristino','Резервная копия','Backup und Wiederherstellung','Sauvegarde et restauration','백업 및 복원','Copia y restauración','バックアップと復元','备份与恢复','Backup e restauração'],
['Preview','Anteprima','Предпросмотр','Vorschau','Aperçu','미리보기','Vista previa','プレビュー','预览','Pré-visualizar'],
['Apply','Applica','Применить','Anwenden','Appliquer','적용','Aplicar','適用','应用','Aplicar'],
['Cancel','Annulla','Отмена','Abbrechen','Annuler','취소','Cancelar','キャンセル','取消','Cancelar'],
['Logo size','Dimensione logo','Размер логотипа','Logogröße','Taille du logo','로고 크기','Tamaño del logo','ロゴのサイズ','徽标大小','Tamanho do logo'],
['Auto-download new VODs','Scarica in automatico i nuovi VOD','Автоскачивание новых VOD','Neue VODs automatisch laden','Télécharger auto les nouveaux VOD','새 VOD 자동 다운로드','Descargar nuevos VOD automáticamente','新しいVODを自動ダウンロード','自动下载新VOD','Baixar novos VODs automaticamente'],
['Latest broadcasts','Ultime dirette','Последние трансляции','Letzte Streams','Dernières diffusions','최근 방송','Últimas emisiones','最近の配信','最近直播','Últimas transmissões'],
['Saved links','Link salvati','Сохранённые ссылки','Gespeicherte Links','Liens enregistrés','저장된 링크','Enlaces guardados','保存したリンク','已保存链接','Links salvos'],
['Unmute','Attiva audio','Включить звук','Ton an','Activer le son','음소거 해제','Activar sonido','ミュート解除','取消静音','Ativar som'],
['Small','Piccolo','Маленький','Klein','Petit','작게','Pequeño','小','小','Pequeno'],
['Medium','Medio','Средний','Mittel','Moyen','중간','Medio','中','中','Médio'],
['Large','Grande','Большой','Groß','Grand','크게','Grande','大','大','Grande'],
['Extra large','Molto grande','Очень большой','Sehr groß','Très grand','매우 크게','Muy grande','特大','特大','Muito grande']
];
const IT2 = {
'Theme preview active: press Apply to keep it, Cancel to go back.':'Anteprima del tema attiva: premi Applica per tenerlo, Annulla per tornare indietro.',
'Theme applied':'Tema applicato',
'Custom theme (frosted glass)':'Tema personalizzato (vetro satinato)',
'Titles color':'Colore dei titoli',
'Menu color':'Colore dei menu',
'Text color':'Colore del testo interno',
'Transparency (%)':'Trasparenza (%)',
'Blur (px)':'Sfocatura (px)',
'Backup file saved':'File di backup salvato',
'Backup restored':'Backup ripristinato',
'Invalid backup file':'File di backup non valido',
'Automatic backup kept (first setup or after reset)':'Backup automatico salvato (prima configurazione o dopo un reset)',
'Restore automatic backup':'Ripristina backup automatico',
'No automatic backup yet':'Nessun backup automatico presente',
'Settings reset':'Impostazioni reimpostate',
'Reset all settings? Favorites and links are kept.':'Reimpostare tutte le impostazioni? Preferiti e link restano.',
'Backup note':'Il backup contiene impostazioni, preferiti, link salvati e regole di download automatico, validi sia per Twitch sia per Kick. Dopo un reset o alla prima configurazione lo script tiene da solo una copia automatica; i backup successivi sono manuali.',
'Rec risk note':'Attenzione: con la cartella scelta a mano il file viene scritto durante la registrazione. Se la tab o il browser si chiudono, manca la corrente o lo stream si interrompe prima della fine, il file può restare incompleto o non leggibile, perché i metadati del video cambiano nel tempo e vengono completati solo alla fine. Con la cartella predefinita del browser il video resta in memoria e si scarica da solo quando la live finisce: le registrazioni molto lunghe richiedono molta RAM.',
'Choose file and start recording':'Scegli il file e avvia la registrazione',
'Recording in background: keep this tab open. It stops and saves by itself when the live ends.':'Registrazione in background: lascia aperta questa tab. Si ferma e salva da sola quando la live finisce.',
'Stream ended: saving...':'Live terminata: salvataggio...',
'Auto-download note':'Il download automatico controlla ogni 5 minuti (con una pagina aperta) i nuovi VOD degli streamer preferiti, uno alla volta, e li salva nella cartella di download del browser. Può dare errori e riempire memoria e disco: scegli una qualità bassa se hai poco spazio.',
'Quality for auto-download':'Qualità per il download automatico',
'Chat note':'Il salvataggio della chat è sperimentale e funziona solo su Twitch: può avere problemi di compatibilità se Twitch cambia il suo sistema.',
'Menu on live':'Azione',
'Go':'Vai',
'Keep the file small? Lower quality uses less memory.':'Qualità più bassa = meno memoria.',
'Auto-download':'Download automatico',
'Logo position':'Posizione del logo',
'Play and recording':'Play e registrazione',
'Look':'Aspetto'
};
const LG = ['it', 'ru', 'de', 'fr', 'ko', 'es', 'ja', 'zh', 'pt'];
const TR = {}; LG.forEach(l => { TR[l] = {}; });
Object.assign(TR.it, IT, IT2, { 'Matrix OLED': 'Matrix OLED', 'Terminal': 'Terminale', 'Corner logo size (px)': 'Dimensione logo nell\'angolo (px)', 'Icon size': 'Dimensione icona' });
Object.assign(TR.pt, { 'Terminal': 'Terminal', 'Corner logo size (px)': 'Tamanho do logo no canto (px)', 'Icon size': 'Tamanho do ícone' });
ROWS.forEach(r => LG.forEach((l, i) => { if (r[i + 1]) TR[l][r[0]] = r[i + 1]; }));
Object.assign(TR.it, {"Local note": "PogLink funziona in locale nel tuo browser: i dati, i preferiti e i token restano sul tuo dispositivo e vengono inviati solo a Twitch o Kick, quindi sono al sicuro. La loro custodia e l'uso dello strumento sono responsabilità di chi lo usa.", "Privacy": "Privacy", "General": "Generale", "Both platforms (default)": "Entrambe le piattaforme (predefinito)", "Both note": "Valgono per Twitch e Kick, salvo dove li separi.", "Separate on": "Impostazioni separate attive", "Separate off": "Segue \"Entrambe le piattaforme\"", "Separate note": "Se attivi questa casella, le impostazioni qui sotto valgono solo per questa piattaforma; le altre restano come in \"Entrambe le piattaforme\".", "Use separate settings for %s": "Usa impostazioni separate per %s", "Follows \"Both platforms (default)\"": "Segue le impostazioni di \"Entrambe le piattaforme (predefinito)\".", "Back": "Indietro", "Logo position and size": "Posizione e dimensione del logo", "Play and recording": "Play e registrazione", "Downloads and folder": "Download e cartella", "Chat": "Chat", "Account and privacy": "Account e privacy", "Panel window": "Finestra del pannello", "Backup and reset": "Backup e reset", "Player corner": "Angolo del player", "Where to show the logo": "Dove mostrare il logo", "Keep clear of the player controls (bottom corners)": "Lascia libero lo spazio dei controlli del player (angoli in basso)", "Pin the panel (stays open while you use the page, movable and resizable)": "Fissa il pannello (resta aperto mentre usi la pagina, spostabile e ridimensionabile)", "Panel note": "Con il pannello fissato puoi cliccare sul resto della pagina (per esempio scrivere in chat) senza chiuderlo. Trascina la barra in alto per spostarlo, il bordo in basso a destra per ridimensionarlo. Il pulsante ✕ lo chiude.", "Reset panel size and position": "Reimposta dimensione e posizione del pannello", "Start the download queue automatically": "Avvia da solo la coda dei download", "Download folder": "Cartella di download", "Choose folder": "Scegli cartella", "Forget folder": "Dimentica cartella", "No folder chosen (browser default)": "Nessuna cartella scelta (predefinita del browser)", "Folder note": "La cartella funziona su Chrome/Edge e va scelta una volta per sito (Twitch e Kick). Il browser può chiederti di riconfermare l'accesso a ogni sessione: se non è confermato, il file va nella cartella di download predefinita. Firefox non supporta la scelta della cartella.", "Login": "Login", "Use my session (automatic)": "Usa la mia sessione (automatico)", "Custom token (paste it)": "Token personalizzato (incollalo)", "No login (anonymous)": "Nessun login (anonimo)", "Token": "Token", "Account note": "Con il login i VOD dei canali a cui sei iscritto possono aprirsi se il tuo account ha accesso. PogLink non sblocca contenuti che il tuo account non può guardare. Un token equivale a una password: non condividerlo e non incollarlo altrove.", "Download queue": "Coda dei download", "Download queue note": "Aggiungi un VOD alla coda dal suo pulsante \"Aggiungi alla coda dei download\" dopo aver scelto qualità, inizio e fine: i download partono da soli uno alla volta, con una pagina della piattaforma aperta.", "Add to download queue": "Aggiungi alla coda dei download", "Live to VOD queue": "Coda live → VOD", "Clear finished": "Svuota i completati", "Start now": "Avvia ora", "Open download settings": "Apri le impostazioni dei download", "Waiting": "In attesa", "Downloading": "In download", "Automation": "Automazioni", "Auto-record when live": "Registra in automatico quando va in live", "Auto-record note": "La registrazione automatica parte quando lo streamer va in live e apre una tab in background: serve una pagina Twitch o Kick aperta (anche una sola per piattaforma). Si ferma e salva da sola a fine live. Può dare errori e riempire memoria e disco.", "Auto-download note": "Il download automatico controlla ogni 5 minuti i nuovi VOD degli streamer preferiti, uno alla volta, e li salva nella cartella scelta o in quella di download del browser. Può dare errori e riempire memoria e disco.", "Menu on live": "Azione"});
Object.assign(TR.pt, {"Local note": "O PogLink funciona localmente no seu navegador: dados, favoritos e tokens ficam no seu dispositivo e são enviados apenas para a Twitch ou a Kick, portanto estão seguros. A guarda deles e o uso da ferramenta são de responsabilidade de quem a usa.", "Privacy": "Privacidade", "General": "Geral", "Both platforms (default)": "Ambas as plataformas (padrão)", "Both note": "Valem para Twitch e Kick, salvo onde você separar.", "Separate on": "Configurações separadas ativas", "Separate off": "Segue \"Ambas as plataformas\"", "Separate note": "Se ativar esta caixa, as configurações abaixo valem só para esta plataforma; as outras continuam como em \"Ambas as plataformas\".", "Use separate settings for %s": "Usar configurações separadas para %s", "Follows \"Both platforms (default)\"": "Segue as configurações de \"Ambas as plataformas (padrão)\".", "Back": "Voltar", "Logo position and size": "Posição e tamanho do logo", "Play and recording": "Reprodução e gravação", "Downloads and folder": "Downloads e pasta", "Chat": "Chat", "Account and privacy": "Conta e privacidade", "Panel window": "Janela do painel", "Backup and reset": "Backup e redefinição", "Player corner": "Canto do player", "Where to show the logo": "Onde mostrar o logo", "Keep clear of the player controls (bottom corners)": "Deixar livre o espaço dos controles do player (cantos inferiores)", "Pin the panel (stays open while you use the page, movable and resizable)": "Fixar o painel (fica aberto enquanto você usa a página, movível e redimensionável)", "Panel note": "Com o painel fixado você pode clicar no resto da página (por exemplo, escrever no chat) sem fechá-lo. Arraste a barra superior para mover e o canto inferior direito para redimensionar. O botão ✕ o fecha.", "Reset panel size and position": "Redefinir tamanho e posição do painel", "Start the download queue automatically": "Iniciar a fila de downloads automaticamente", "Download folder": "Pasta de download", "Choose folder": "Escolher pasta", "Forget folder": "Esquecer pasta", "No folder chosen (browser default)": "Nenhuma pasta escolhida (padrão do navegador)", "Folder note": "A pasta funciona no Chrome/Edge e deve ser escolhida uma vez por site (Twitch e Kick). O navegador pode pedir para confirmar o acesso a cada sessão: se não for confirmado, o arquivo vai para a pasta de downloads padrão. O Firefox não permite escolher a pasta.", "Login": "Login", "Use my session (automatic)": "Usar minha sessão (automático)", "Custom token (paste it)": "Token personalizado (cole aqui)", "No login (anonymous)": "Sem login (anônimo)", "Token": "Token", "Account note": "Com o login, os VODs dos canais em que você é inscrito podem abrir se a sua conta tiver acesso. O PogLink não libera conteúdo que a sua conta não pode assistir. Um token equivale a uma senha: não o compartilhe.", "Download queue": "Fila de downloads", "Download queue note": "Adicione um VOD à fila pelo botão \"Adicionar à fila de downloads\" depois de escolher qualidade, início e fim: os downloads começam sozinhos, um por vez, com uma página da plataforma aberta.", "Add to download queue": "Adicionar à fila de downloads", "Live to VOD queue": "Fila live → VOD", "Clear finished": "Limpar concluídos", "Start now": "Iniciar agora", "Open download settings": "Abrir configurações de download", "Waiting": "Aguardando", "Downloading": "Baixando", "Automation": "Automações", "Auto-record when live": "Gravar automaticamente quando entrar ao vivo", "Auto-record note": "A gravação automática começa quando o streamer entra ao vivo e abre uma aba em segundo plano: é preciso manter uma página da Twitch ou da Kick aberta (uma por plataforma basta). Ela para e salva sozinha no fim da live. Pode falhar e encher memória e disco.", "Auto-download note": "O download automático verifica a cada 5 minutos os novos VODs dos streamers favoritos, um por vez, e os salva na pasta escolhida ou na pasta de downloads do navegador. Pode falhar e encher memória e disco.", "Menu on live": "Ação"});
const ITFIX = {"Report": "Segnala un problema", "Bug report": "Segnalazione di errori", "Remove %s? Saved links are kept.": "Vuoi rimuovere %s? I link salvati vengono conservati.", "Reload qualities": "Aggiorna le qualità", "Download live": "Scarica la live", "min (empty = until you stop)": "min (vuoto = fino a quando non interrompi)", "min (empty = until stop)": "min (vuoto = fino a quando non interrompi)", "streamlink cmd": "Copia comando streamlink", "yt-dlp cmd": "Copia comando yt-dlp", "from (empty = start)": "Da (vuoto = dall'inizio)", "to (empty = end)": "A (vuoto = fino alla fine)", "Stop & save": "Interrompi e salva", "Stop": "Interrompi", "Nothing recorded": "Nessuna registrazione effettuata", "Play opens in": "Il pulsante Play apre in", "New tab": "Nuova scheda", "Pause and mute the site player on Play": "Metti in pausa e disattiva l'audio del player del sito quando premi Play", "Save settings": "Salva le impostazioni", "Copy debug info": "Copia le informazioni di debug", "Contains version, browser, settings and recent errors. No tokens, cookies or stream links.": "Include versione, browser, impostazioni ed errori recenti; non contiene token, cookie né link dei flussi.", "Quick start": "Per iniziare", "Open a channel or a VOD on Twitch to see its data here.": "Apri un canale o un VOD per vedere qui i relativi dati.", "Open a channel and press \"Add to favorites\" in This page.": "Apri un canale e premi «Aggiungi ai preferiti» in «Questa pagina».", "Queue VOD": "Aggiungi il VOD alla coda", "Dismiss": "Nascondi", "Done": "Completato", "Record chat together with the live": "Registra la chat insieme alla live", "Default minutes for live recording": "Durata predefinita della registrazione live (minuti)", "Waiting for the broadcast to end...": "In attesa della fine della diretta...", "Ready to download": "Pronto per il download", "Remove from queue": "Rimuovi dalla coda", "VOD ready": "VOD disponibile", "Queue note": "Il VOD di una diretta in corso non si può scaricare finché la diretta non termina. Premi «Aggiungi il VOD alla coda» durante la live: con una pagina Twitch aperta lo script controlla ogni minuto e, appena il VOD compare, potrai scaricarlo da qui con un clic.", "Save note": "Su Chrome ed Edge lo script chiede dove salvare e scrive il file direttamente sul disco. Firefox non consente di scegliere la cartella: il file finisce in quella dei download del browser.", "yt-dlp help": "yt-dlp è un programma gratuito da riga di comando per scaricare video. Questo pulsante copia il comando già pronto: installa yt-dlp, incollalo in un terminale e scaricherai questo VOD nella migliore qualità disponibile.", "Use preference 2 on VOD pages (off = always preference 1)": "Usa la preferenza 2 nelle pagine dei VOD (disattivata = sempre la preferenza 1)", "Unmute": "Riattiva l'audio", "Click the video to start": "Clicca sul video per avviare la riproduzione", "Started muted (browser autoplay policy): press the speaker to unmute": "Avviato senza audio (blocco dell'autoplay del browser): premi l'altoparlante per riattivarlo", "Theme preview active: press Apply to keep it, Cancel to go back.": "Anteprima del tema in corso: premi «Applica» per mantenerlo o «Annulla» per tornare al tema precedente.", "Watch in a new tab": "Guarda in una nuova scheda", "Record in a background tab": "Registra in una scheda in background", "Report on GitHub": "Segnala su GitHub", "Project page": "Pagina del progetto", "Report note": "Apri una segnalazione su GitHub e incolla le informazioni di debug copiate qui sotto: non contengono token, cookie né link dei flussi.", "Matrix OLED": "Matrix OLED"};
Object.assign(TR.it, ITFIX);
Object.keys(TR.it).forEach(k => { TR.it[k] = TR.it[k].replace(/\btab\b/g, 'scheda'); });
const L = () => { const c = (db && db.cfg.lang) || 'auto'; const x = (c === 'auto' ? (navigator.language || 'en') : c).toLowerCase(); return LG.find(l => x.indexOf(l) === 0) || 'en'; };
const t = s => (TR[L()] && TR[L()][s]) || s;

const TIPS = {
en: ["1. Open a channel or a VOD. 2. Click the PogLink icon. 3. Use the buttons in \"This page\".", "Quality is the highest by default; change it from the menu.", "\"Copy stream link\" gives the web address of the video (technical name: HLS). Paste it in VLC: Media > Open Network Stream.", "Next to the Play button choose \"Watch in a new tab\" or \"Record in a background tab\"."],
it: ["1. Apri un canale o un VOD. 2. Clicca l'icona PogLink. 3. Usa i pulsanti in \"Questa pagina\".", "La qualità è la più alta di default; cambiala dal menu.", "\"Copia link del flusso\" dà l'indirizzo web del video (nome tecnico: HLS). Incollalo in VLC: Media > Apri flusso di rete.", "Accanto al pulsante Play scegli \"Guarda in una nuova tab\" oppure \"Registra in una tab in background\"."]
};
const GUIDE = {
en: [["1. Start here", "<ol><li>Open a channel or a VOD on Twitch or Kick.</li><li>Click the PogLink icon (next to the Drops icon on Twitch, next to the Kicks counter on Kick).</li><li>The tab <b>This page</b> shows what you are watching. <b>Favorites</b> keeps your streamers from both Twitch and Kick.</li></ol>"], ["2. Watch or record a live", "<ol><li>In <b>This page</b>, find the LIVE card.</li><li>Next to <b>Play</b> choose <i>Watch in a new tab</i> (default) or <i>Record in a background tab</i>.</li><li>Recording opens a tab that stays in the background and keeps recording even if you mute it. When the live ends it stops and saves by itself.</li><li>Without a folder chosen, the file goes to the default download folder of your browser. With <i>Ask where to save</i> you confirm the save, and the file can end up incomplete or unreadable if the tab or browser closes early (video metadata is only finished at the end).</li></ol>"], ["3. Copy the stream link", "<p>The stream link is the web address of the video (technical name: <b>HLS</b> or <code>.m3u8</code>). Press <b>Copy stream link</b>, then paste it in VLC (Media > Open Network Stream) or in a player that supports it.</p><p>The link is tied to your account and IP and expires in about 12 hours: do not share it.</p>"], ["4. Download a VOD", "<ol><li>Pick the quality (highest by default).</li><li>Leave <i>from / to</i> empty for the whole VOD, or type a time (for example 1:30:00) to get only a part.</li><li>Press <b>Download full</b> or <b>Download part</b> to start now, or <b>Add to download queue</b> to let PogLink download it by itself, one at a time, with your quality and range.</li><li>Progress, pause and stop are in the panel at the bottom left. The queue is in <b>Recordings</b>.</li><li>The file is .ts. To make an .mp4: <code>ffmpeg -i file.ts -c copy file.mp4</code> (ffmpeg is a free program that joins and converts video).</li></ol>"], ["5. Chat", "<p>In <b>Settings &gt; Chat</b> choose the format (txt, json or csv). On a VOD press <b>Download chat</b>; on a live press <b>Record chat</b> and press it again to stop and save. Chat saving works only on Twitch and is experimental.</p>"], ["6. Favorites and automation", "<ol><li>In <b>This page</b> press <b>Add to favorites</b>, or add a streamer by name in <b>Favorites</b> (you can pick Twitch or Kick from either site).</li><li>Select the streamer: in <b>Automation</b> tick <b>Auto-download new VODs</b> and/or <b>Auto-record when live</b>, and choose the quality.</li><li>Automation runs while a page of that platform is open in a tab (one tab per platform is enough). It may fail and fill memory and disk.</li></ol>"], ["7. Settings tree", "<p><b>Settings</b> is a tree: <b>Both platforms</b> (default) holds every option; <b>Twitch</b> and <b>Kick</b> let you tick <i>Use separate settings</i> and change only that platform; <b>General</b> has the panel window, language and backup. Use the path at the top and <b>Back</b> to return.</p><p>Theme: try it with <b>Preview</b>, then <b>Apply</b> or <b>Cancel</b>. Panel: in <b>General &gt; Panel window</b> you can pin it, so it stays open while you chat; move it with the top bar and resize it from the bottom-right corner.</p>"], ["8. Login and privacy", "<p>PogLink runs locally in your browser: your data and tokens stay on your device and go only to Twitch or Kick. Keeping them safe is your responsibility.</p><p>In <b>Account and privacy</b> choose, with a menu, <i>Use my session (automatic)</i>, <i>Custom token</i> or <i>No login</i>. With a login, VODs of channels you subscribe to can open if your account has access. A token is like a password: never share it.</p>"], ["9. Kick and private windows", "<p>Kick works through the site's internal data, which may change. If a VOD says \"No playable source\", open the VOD page, press play for a few seconds and retry. Subscriber-only content is not unlocked.</p><p>Private/incognito windows: allow your userscript manager there (in the browser's extension settings) and, in Tampermonkey 5.3+, enable running in incognito tabs. Data saved in a private window is separate, and you must be logged in again there.</p>"], ["10. Problems?", "<p>Open <b>Report</b>, press <i>Copy debug info</i> and paste it in your report: no tokens, cookies or stream links. If the icon is missing, use the userscript manager menu entry \"PogLink\".</p><p>Report problems on GitHub: <a href=\"https://github.com/bartopanzer/poglink/issues\" target=\"_blank\" rel=\"noopener\">github.com/bartopanzer/poglink</a></p>"]],
it: [["1. Da dove iniziare", "<ol><li>Apri un canale o un VOD su Twitch o Kick.</li><li>Clicca l'icona PogLink (accanto all'icona Drops su Twitch, accanto al contatore Kicks su Kick).</li><li>La scheda <b>Questa pagina</b> mostra ciò che stai guardando. <b>Preferiti</b> raccoglie i tuoi streamer di Twitch e di Kick.</li></ol>"], ["2. Guardare o registrare una live", "<ol><li>In <b>Questa pagina</b> trova la scheda LIVE.</li><li>Accanto a <b>Play</b> scegli <i>Guarda in una nuova tab</i> (predefinito) oppure <i>Registra in una tab in background</i>.</li><li>La registrazione apre una tab che resta in background e continua a registrare anche se la metti muta. Quando la live finisce si ferma e salva da sola.</li><li>Senza una cartella scelta, il file va nella cartella di download predefinita del browser. Con <i>Chiedi dove salvare</i> confermi tu il salvataggio, e il file può restare incompleto o illeggibile se la tab o il browser si chiudono prima (i metadati del video si completano solo alla fine).</li></ol>"], ["3. Copiare il link del flusso", "<p>Il link del flusso è l'indirizzo web del video (nome tecnico: <b>HLS</b> o <code>.m3u8</code>). Premi <b>Copia link del flusso</b> e incollalo in VLC (Media > Apri flusso di rete) o in un player compatibile.</p><p>Il link è legato al tuo account e al tuo IP e scade dopo circa 12 ore: non condividerlo.</p>"], ["4. Scaricare un VOD", "<ol><li>Scegli la qualità (la più alta di default).</li><li>Lascia <i>da / a</i> vuoti per tutto il VOD, oppure scrivi un tempo (ad esempio 1:30:00) per scaricare solo una parte.</li><li>Premi <b>Scarica tutto</b> o <b>Scarica parte</b> per partire subito, oppure <b>Aggiungi alla coda dei download</b> per farlo scaricare da PogLink, uno alla volta, con la tua qualità e il tuo intervallo.</li><li>Progresso, pausa e stop sono nel pannello in basso a sinistra. La coda è in <b>Registrazioni</b>.</li><li>Il file è .ts. Per ottenere un .mp4: <code>ffmpeg -i file.ts -c copy file.mp4</code> (ffmpeg è un programma gratuito che unisce e converte i video).</li></ol>"], ["5. Chat", "<p>In <b>Impostazioni &gt; Chat</b> scegli il formato (txt, json o csv). Su un VOD premi <b>Scarica chat</b>; su una live premi <b>Registra chat</b> e premilo di nuovo per fermare e salvare. Il salvataggio della chat funziona solo su Twitch ed è sperimentale.</p>"], ["6. Preferiti e automazioni", "<ol><li>In <b>Questa pagina</b> premi <b>Aggiungi ai preferiti</b>, oppure aggiungi uno streamer per nome in <b>Preferiti</b> (puoi scegliere Twitch o Kick da entrambi i siti).</li><li>Seleziona lo streamer: in <b>Automazioni</b> spunta <b>Scarica in automatico i nuovi VOD</b> e/o <b>Registra in automatico quando va in live</b>, e scegli la qualità.</li><li>Le automazioni girano finché una pagina di quella piattaforma è aperta in una tab (basta una tab per piattaforma). Possono dare errori e riempire memoria e disco.</li></ol>"], ["7. Impostazioni ad albero", "<p><b>Impostazioni</b> è un albero: <b>Entrambe le piattaforme</b> (predefinito) contiene tutte le opzioni; <b>Twitch</b> e <b>Kick</b> ti lasciano spuntare <i>Usa impostazioni separate</i> e cambiare solo quella piattaforma; <b>Generale</b> ha la finestra del pannello, la lingua e il backup. Usa il percorso in alto e <b>Indietro</b> per tornare.</p><p>Tema: prova con <b>Anteprima</b>, poi <b>Applica</b> o <b>Annulla</b>. Pannello: in <b>Generale &gt; Finestra del pannello</b> puoi fissarlo, così resta aperto mentre scrivi in chat; lo sposti con la barra in alto e lo ridimensioni dall'angolo in basso a destra.</p>"], ["8. Login e privacy", "<p>PogLink funziona in locale nel tuo browser: i dati e i token restano sul tuo dispositivo e vanno solo a Twitch o Kick. La loro custodia è responsabilità tua.</p><p>In <b>Account e privacy</b> scegli da un menu <i>Usa la mia sessione (automatico)</i>, <i>Token personalizzato</i> oppure <i>Nessun login</i>. Con il login i VOD dei canali a cui sei iscritto possono aprirsi se il tuo account ha accesso. Un token è come una password: non condividerlo mai.</p>"], ["9. Kick e finestre in incognito", "<p>Kick funziona tramite i dati interni del sito, che possono cambiare. Se un VOD dice \"No playable source\", apri la pagina del VOD, premi play per qualche secondo e riprova. I contenuti riservati agli iscritti non vengono sbloccati.</p><p>Finestre private/in incognito: consenti il gestore di userscript anche lì (nelle impostazioni delle estensioni del browser) e, in Tampermonkey 5.3+, abilita l'esecuzione nelle schede in incognito. I dati salvati in una finestra privata sono separati e lì devi rifare il login.</p>"], ["10. Problemi?", "<p>Apri <b>Segnala un problema</b>, premi <i>Copia le informazioni di debug</i> e incollale nella tua segnalazione: niente token, cookie o link dei flussi. Se manca l'icona, usa la voce \"PogLink\" nel menu del gestore di userscript.</p><p>Segnala i problemi su GitHub: <a href=\"https://github.com/bartopanzer/poglink/issues\" target=\"_blank\" rel=\"noopener\">github.com/bartopanzer/poglink</a></p>"]]
};
GUIDE.it = GUIDE.it.map(([a, b]) => [a.replace(/\btab\b/g, 'scheda'), b.replace(/\btab\b/g, 'scheda')]);
TIPS.it = TIPS.it.map(x => x.replace(/\btab\b/g, 'scheda'));
const TP = () => TIPS[L()] || TIPS.en;
const GD = () => GUIDE[L()] || GUIDE.en;

/* ---------- storage ---------- */
const PRESETS = {
  oled:     { ac: '#00ff41', bg: '#07110a', pn: '#050c07', cd: '#0d1d12', bt: '#143322', tx: '#3cff72', fn: 'ui-monospace,Consolas,Menlo,monospace' },
  twitch:   { ac: '#9146ff', bg: '#18181b', pn: '#0e0e10', cd: '#26262c', bt: '#3a3a3d', tx: '#efeff1' },
  midnight: { ac: '#3b82f6', bg: '#0f172a', pn: '#020617', cd: '#1e293b', bt: '#334155', tx: '#e2e8f0' },
  light:    { ac: '#9146ff', bg: '#ffffff', pn: '#f0f0f5', cd: '#e8e8ee', bt: '#d5d5de', tx: '#18181b' },
  terminal: { ac: '#2bd92b', bg: '#0a0f0a', pn: '#050805', cd: '#0f1a0f', bt: '#1a2e1a', tx: '#b8f7b8', fn: 'ui-monospace,Consolas,Menlo,monospace' },
  amber:    { ac: '#ff8c1a', bg: '#1c1510', pn: '#120d09', cd: '#2a1f16', bt: '#3d2c1e', tx: '#f3e6d8' },
  slate:    { ac: '#4aa3ff', bg: '#1f2329', pn: '#16191d', cd: '#2a2f36', bt: '#3a4049', tx: '#dfe3e8' },
  kick:     { ac: '#53fc18', bg: '#0b0e0f', pn: '#060809', cd: '#17191c', bt: '#272b2f', tx: '#e8f5e9' }
};
const DEF = { pos: 'tr', ox: 12, oy: 60, size: 36, mode: 'tab', pause: true, useLogin: true, lang: 'auto',
  theme: 'oled', custom: { ...PRESETS.twitch }, fl: null, p1: { anchor: 'drops', side: 'right', pos: 'tr' }, p2: { on: false, anchor: 'corner', side: 'right', pos: 'tr' }, iconScale: 0.67, ctrl: true, twAuth: 'auto', twToken: '', kickAuth: 'auto', kickToken: '', dqAuto: true, logoSvg: '', quality: 'best', askSave: false, recChat: false, recMins: 0,
  glass: { tt: '#ffffff', mn: '#1b1233', bd: '#ebe7f5', al: 72, bl: 14 }, chatFmt: 'txt' };
function effCfg(base, ov, sep) { return Object.assign({}, base, sep[PLAT] ? ov[PLAT] : {}); }
function load() {
  try {
    const d = JSON.parse(GM_getValue('tlt_db', '') || '{}');
    const cfg = Object.assign({}, DEF, d.cfg || {});
    cfg.custom = Object.assign({}, DEF.custom, (d.cfg || {}).custom || {});
    const o = d.cfg || {};
    if (!o.themeV) { if (cfg.theme === 'twitch') cfg.theme = 'auto'; }
    if ((o.themeV || 0) < 3 && (!o.theme || o.theme === 'auto')) cfg.theme = 'oled';
    cfg.themeV = 3; cfg.logoSvg = '';
    cfg.glass = Object.assign({}, DEF.glass, o.glass || {});
    if (!['txt', 'json', 'csv'].includes(cfg.chatFmt)) cfg.chatFmt = 'txt';
    cfg.p1 = Object.assign({}, DEF.p1, o.p1 || { anchor: o.anchor || 'drops', side: o.dropsSide || 'right', pos: o.pos || 'tr' });
    cfg.p2 = Object.assign({}, DEF.p2, o.p2 || {});
    if (!['tab', 'float', 'popup'].includes(cfg.mode)) cfg.mode = 'tab';
    const ov = { twitch: (d.ov && d.ov.twitch) || {}, kick: (d.ov && d.ov.kick) || {} };
    const sep = Object.assign({ twitch: false, kick: false }, d.sep || {});
    if (o.useLogin === false && !o.twAuth) cfg.twAuth = 'off';
    return { streamers: d.streamers || [], kfav: d.kfav || [], links: d.links || {}, queue: d.queue || [], auto: d.auto || {}, autoDone: d.autoDone || [], autoLive: d.autoLive || [], dq: d.dq || [], meta: d.meta || {}, base: cfg, ov, sep, cfg: effCfg(cfg, ov, sep) };
  } catch (e) { const b = { ...DEF, custom: { ...DEF.custom }, glass: { ...DEF.glass } };
    return { streamers: [], kfav: [], links: {}, queue: [], auto: {}, autoDone: [], autoLive: [], dq: [], meta: {}, base: b, ov: { twitch: {}, kick: {} }, sep: { twitch: false, kick: false }, cfg: { ...b } }; }
}
let db = load();
const save = () => { const { cfg, base, ...rest } = db; GM_setValue('tlt_db', JSON.stringify({ ...rest, cfg: base })); };
const recompute = () => { db.cfg = effCfg(db.base, db.ov, db.sep); };
const scopeView = sc => (sc === 'shared' ? db.base : Object.assign({}, db.base, db.sep[sc] ? db.ov[sc] : {}));
function scopeSet(sc, patch) { if (sc === 'shared' || !db.sep[sc]) Object.assign(db.base, patch); else Object.assign(db.ov[sc], patch); recompute(); save(); }
const LOG = [];
function logE(ctx, e) { LOG.push(new Date().toISOString().slice(11, 19) + ' ' + ctx + ': ' + ((e && e.message) || e)); if (LOG.length > 20) LOG.shift(); }
const hexRgb = hx => { const c = String(hx || '#000000').replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16) || 0); };
function glassVars(g) {
  const [r, gg, b] = hexRgb(g.mn), a = Math.min(95, Math.max(20, +g.al || 72)) / 100;
  const rg = al => 'rgba(' + r + ',' + gg + ',' + b + ',' + al.toFixed(2) + ')';
  return { ac: g.tt, bg: rg(a), pn: rg(Math.min(0.97, a + 0.12)), cd: 'rgba(255,255,255,0.10)', bt: 'rgba(255,255,255,0.18)', tx: g.bd, ti: g.tt, bl: +g.bl || 0 };
}
function themeVars(key, glass) { const k = key || (db.cfg.theme === 'auto' ? PLAT : db.cfg.theme); return k === 'custom' ? glassVars(glass || db.cfg.glass) : (PRESETS[k] || PRESETS.twitch); }
const favsOf = p => (p === 'kick' ? db.kfav : db.streamers);
const setFavsOf = (p, a) => { if (p === 'kick') db.kfav = a; else db.streamers = a; };
const favs = () => favsOf(PLAT);
const setFavs = a => setFavsOf(PLAT, a);
const lk = (login, p) => ((p || PLAT) === 'kick' ? 'k:' + login : login);
const logoOf = p => svgImg(p === 'kick' ? KICK_SVG : INL_SVG);
function picon(p, px) { const s = h('span', { style: 'display:inline-block;width:' + px + 'px;height:' + px + 'px;vertical-align:middle;margin-right:6px' }); s.innerHTML = logoOf(p); return s; }
const PURL = p => (p === 'kick' ? 'https://kick.com' : 'https://www.twitch.tv');
function applyTheme(el, vv) {
  const v = vv || themeVars();
  for (const k of ['ac', 'bg', 'pn', 'cd', 'bt', 'tx']) el.style.setProperty('--' + k, v[k] || v.cd);
  el.style.setProperty('--ac-tx', lum(v.ac) > 0.4 ? '#000' : '#fff');
  el.style.setProperty('--fn', v.fn || 'system-ui,sans-serif');
  const dk = !(typeof v.bg === 'string' && v.bg[0] === '#') || lum(v.bg) < 0.4;
  el.style.setProperty('--bd', dk ? '#ffffff' : '#000000'); el.style.setProperty('--bd2', dk ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.4)');
  el.style.setProperty('--ti', v.ti || v.tx); el.style.setProperty('--bl', (v.bl || 0) + 'px');
}

/* ---------- Twitch API ---------- */
function cookie(n) { const m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; }
function deviceId() {
  let d = cookie('unique_id'); if (d) return d;
  d = GM_getValue('tlt_dev', '');
  if (!d) { d = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); GM_setValue('tlt_dev', d); }
  return d;
}
function twToken() { const m = db.cfg.twAuth || 'auto'; if (m === 'off') return ''; if (m === 'custom') return (db.cfg.twToken || '').trim(); return cookie('auth-token'); }
async function gql(query, variables) {
  const base = { 'Client-ID': CID, 'Content-Type': 'text/plain;charset=UTF-8', 'X-Device-Id': deviceId() };
  const post = async headers => {
    const j = await twJson('https://gql.twitch.tv/gql', headers, JSON.stringify({ query, variables }));
    if (j.errors && j.errors.length) throw new Error(j.errors[0].message);
    return j.data;
  };
  const tok = twToken();
  const tries = tok ? [{ ...base, Authorization: 'OAuth ' + tok }, base] : [base];
  let err;
  for (const headers of tries) { try { return await post(headers); } catch (e) { err = e; } }
  if (/integrity/i.test((err && err.message) || '')) {
    try {
      const j = await twJson('https://gql.twitch.tv/integrity', base, '');
      if (j.token) return await post({ ...base, 'Client-Integrity': j.token });
    } catch (e) { err = e; }
  }
  throw err;
}
async function gqlPersisted(op, variables, hash) {
  const headers = { 'Client-ID': CID, 'Content-Type': 'text/plain;charset=UTF-8', 'X-Device-Id': deviceId() };
  const o = (await twJson('https://gql.twitch.tv/gql', headers, JSON.stringify([{ operationName: op, variables, extensions: { persistedQuery: { version: 1, sha256Hash: hash } } }])))[0];
  if (o.errors && o.errors.length) throw new Error(o.errors[0].message);
  return o.data;
}
const Q_USER = 'query($login:String!){user(login:$login){id displayName stream{id title viewersCount createdAt game{name}} videos(first:25,type:ARCHIVE,sort:TIME){edges{node{id title createdAt lengthSeconds}}}}}';
const Q_VID = 'query($id:ID!){video(id:$id){id title createdAt lengthSeconds owner{login}}}';
const Q_LIVE = 'query($login:String!){streamPlaybackAccessToken(channelName:$login,params:{platform:"web",playerBackend:"mediaplayer",playerType:"site"}){value signature}}';
const Q_VOD = 'query($id:ID!){videoPlaybackAccessToken(id:$id,params:{platform:"web",playerBackend:"mediaplayer",playerType:"site"}){value signature}}';

function sniffUsher(login) {
  const e = performance.getEntriesByType('resource').map(x => x.name)
    .filter(n => /usher\.ttvnw\.net\/api\/(v2\/)?channel\/hls\//.test(n) && n.toLowerCase().includes('/' + login + '.m3u8'));
  return e.length ? e[e.length - 1] : null;
}
async function twLiveUrl(login) {
  login = login.toLowerCase();
  try {
    const d = await gql(Q_LIVE, { login });
    const tk = d.streamPlaybackAccessToken;
    if (!tk) throw new Error('No token (channel offline?)');
    const q = new URLSearchParams({ allow_source: 'true', allow_audio_only: 'true', supported_codecs: 'avc1',
      p: String(Math.floor(Math.random() * 1e7)), token: tk.value, sig: tk.signature });
    return 'https://usher.ttvnw.net/api/channel/hls/' + login + '.m3u8?' + q;
  } catch (e) { const s = sniffUsher(login); if (s) return s; throw e; }
}
function parseMaster(txt) {
  const Ls = txt.split(/\r?\n/), out = []; let name = '';
  for (let i = 0; i < Ls.length; i++) {
    const l = Ls[i];
    if (l.startsWith('#EXT-X-MEDIA')) { const m = l.match(/NAME="([^"]+)"/); if (m) name = m[1]; }
    else if (l.startsWith('#EXT-X-STREAM-INF')) { const res = (l.match(/RESOLUTION=([\dx]+)/) || [])[1]; out.push({ name: name || res || '?', url: Ls[i + 1] }); }
  }
  return out;
}
async function twVodVariants(id) {
  const d = await gql(Q_VOD, { id });
  const tk = d.videoPlaybackAccessToken;
  if (!tk) throw new Error('No access to this VOD');
  const q = new URLSearchParams({ allow_source: 'true', allow_audio_only: 'true', player: 'twitchweb',
    playlist_include_framerate: 'true', p: String(Math.floor(Math.random() * 1e7)), nauth: tk.value, nauthsig: tk.signature });
  const master = 'https://usher.ttvnw.net/vod/' + id + '.m3u8?' + q;
  let tx; try { tx = await xText(master); } catch (e) { throw new Error('usher ' + e.message + (/403/.test(e.message) ? ' (restricted)' : '')); }
  const v = parseMaster(tx);
  if (!v.length) throw new Error('No qualities found');
  return Object.assign(v, { master });
}
/* ---------- Kick API (Kick's internal site API: experimental) ---------- */
const KVOD = {};
function kAuthTok() { const m = db.cfg.kickAuth || 'auto'; if (m === 'off') return ''; if (m === 'custom') return (db.cfg.kickToken || '').trim(); return cookie('session_token') || ''; }
async function kRaw(path, base) {
  const tok = kAuthTok(), headers = { Accept: 'application/json' };
  if (tok) headers.Authorization = 'Bearer ' + tok;
  if (PLAT === 'kick' && !base) {
    const r = await fetch(location.origin + path, { headers, credentials: db.cfg.kickAuth === 'off' ? 'omit' : 'include' });
    if (!r.ok) throw new Error('kick ' + r.status + (r.status === 403 ? ' (blocked by Kick protection)' : ''));
    return r.text();
  }
  if (!HAS_GM) throw new Error('GM_xmlhttpRequest unavailable');
  return gmReq((base || 'https://kick.com') + path, 'text', { headers });
}
async function kget(path, base) { return JSON.parse(await kRaw(path, base)); }
const kdur = d => { d = +d || 0; return d > 1e6 ? d / 1000 : d; };
async function kUser(login) {
  const c = await kget('/api/v2/channels/' + encodeURIComponent(login));
  let vids = [];
  try { const v = await kget('/api/v2/channels/' + encodeURIComponent(login) + '/videos'); vids = Array.isArray(v) ? v : (v.data || v.videos || []); }
  catch (e) { logE('kick videos', e); }
  const ls = c.livestream;
  return {
    displayName: (c.user && c.user.username) || c.slug || login,
    stream: ls && ls.is_live !== false ? { title: ls.session_title || ls.title || '', viewersCount: ls.viewer_count || 0, createdAt: ls.created_at || ls.start_time,
      game: ls.categories && ls.categories[0] ? { name: ls.categories[0].name } : null } : null,
    videos: { edges: vids.map(v => {
      const id = (v.video && v.video.uuid) || v.uuid || v.uid || v.id;
      if (v.source) KVOD[id] = v.source;
      return { node: { id, title: v.session_title || (v.livestream && v.livestream.session_title) || v.title || '',
        createdAt: v.start_time || (v.livestream && v.livestream.start_time) || v.created_at, lengthSeconds: kdur(v.duration || (v.livestream && v.livestream.duration)) } };
    }).filter(e => e.node.id) }
  };
}
const kText = kRaw;
async function kVideo(id) {
  try {
    const j = await kget('/api/v1/video/' + id);
    if (j.source) KVOD[id] = j.source;
    const ls = j.livestream || {};
    return { id, title: ls.session_title || j.title || '', createdAt: ls.created_at || j.created_at, lengthSeconds: kdur(ls.duration || j.duration),
      owner: { login: (ls.channel && ls.channel.slug) || routeVodSlug() || '' } };
  } catch (e) {
    logE('kick video', e);
    return { id, title: '', createdAt: Date.now(), lengthSeconds: 0, owner: { login: routeVodSlug() || '' } };
  }
}
async function kVodSource(id, login) {
  login = login || routeVodSlug() || '';
  if (KVOD[id]) return KVOD[id];
  const tries = [
    async () => {
      const tx = await kText('/api/v1/video/' + id);
      try { const j = JSON.parse(tx); const sc = j.source || j.recording_url || j.video_url; if (sc) return sc; } catch (e) {}
      return pickM3u8(scanText(tx));
    },
    async () => {
      const tx = await kText('/api/v2/channels/' + encodeURIComponent(login) + '/videos');
      const i = tx.indexOf(id);
      return i >= 0 ? pickM3u8(scanText(tx.slice(Math.max(0, i - 3000), i + 3000))) : null;
    },
    async () => {
      const c = await kget('/api/v2/channels/' + encodeURIComponent(login));
      const j = await kget('/api/v1/channels/' + c.id + '/videos/' + id, 'https://web.kick.com');
      return j.recording_url || j.source || pickM3u8(scanText(JSON.stringify(j)));
    },
    async () => (routeVod() === id ? pickM3u8(SNIFF.filter(u => /kick\.com|cloudfront|playlist|master/i.test(u)).reverse()) : null)
  ];
  for (const f of tries) {
    try { const u = await f(); if (u) return (KVOD[id] = u); } catch (e) { logE('kick vod source', e); }
  }
  throw new Error('No playable source (restricted, unavailable, or not loaded yet: open the VOD page, press play for a few seconds, then retry)');
}
async function kVodVariants(id, login) {
  const master = await kVodSource(id, login);
  const txt = await xText(master);
  let v = parseMaster(txt).map(x => ({ ...x, url: new URL(x.url, master).href }));
  if (!v.length && /#EXTINF/.test(txt)) v = [{ name: 'source', url: master }];
  if (!v.length) throw new Error('No qualities found');
  return Object.assign(v, { master });
}
async function kLiveUrl(login) {
  const c = await kget('/api/v2/channels/' + encodeURIComponent(login.toLowerCase()));
  if (!c.playback_url) throw new Error('No playback URL (channel offline?)');
  return c.playback_url;
}
const liveUrl = (login, p = PLAT) => (p === 'kick' ? kLiveUrl(login) : twLiveUrl(login));
const vodVariants = (id, login, p = PLAT) => (p === 'kick' ? kVodVariants(id, login) : twVodVariants(id));
async function apiUser(login, p = PLAT) { return p === 'kick' ? kUser(login) : (await gql(Q_USER, { login })).user; }
async function apiVideo(id) { return PLAT === 'kick' ? kVideo(id) : (await gql(Q_VID, { id })).video; }
function pickIdx(vars, q0) {
  const q = q0 || db.cfg.quality; if (q === 'best') return 0;
  const i = vars.findIndex(v => v.name.toLowerCase().startsWith(q)); return i < 0 ? 0 : i;
}
async function getSegments(url) {
  const tx = await xText(url);
  const base = url.slice(0, url.lastIndexOf('/') + 1);
  const segs = []; let d = 0, acc = 0;
  for (const l of tx.split(/\r?\n/)) {
    if (l.startsWith('#EXTINF:')) d = parseFloat(l.slice(8));
    else if (l && !l.startsWith('#')) { segs.push({ u: /^https?:/.test(l) ? l : base + l, s: acc, d }); acc += d; }
  }
  return segs;
}

/* ---------- helpers ---------- */
const RES = new Set(['videos','directory','settings','downloads','subscriptions','friends','wallet','inventory','drops','turbo','search','login','signup','p','jobs','store','moderator','popout','embed','u','payments','prime','broadcast']);
const KRES = new Set(['categories','category','browse','video','videos','clips','clip','dashboard','search','following','home','login','signup','settings','about','support','subscriptions','notifications','kicks','legal','creators','discover','live','community-guidelines','terms-of-service','privacy-policy','dmca']);
function routeChannel() {
  if (PLAT === 'kick') { const m = location.pathname.match(/^\/([A-Za-z0-9_-]{2,40})(?:\/|$)/); return m && !KRES.has(m[1].toLowerCase()) ? m[1].toLowerCase() : null; }
  const m = location.pathname.match(/^\/([A-Za-z0-9_]{3,25})(?:\/|$)/); return m && !RES.has(m[1].toLowerCase()) ? m[1].toLowerCase() : null;
}
function routeVod() {
  if (PLAT === 'kick') { const m = location.pathname.match(/^\/([^/]+)\/videos\/([0-9a-fA-F-]{8,})/); return m ? m[2] : null; }
  const m = location.pathname.match(/^\/videos\/(\d+)/); return m ? m[1] : null;
}
function routeVodSlug() { if (PLAT !== 'kick') return null; const m = location.pathname.match(/^\/([^/]+)\/videos\//); return m ? m[1].toLowerCase() : null; }
const fmt = s => { s = Math.floor(s); const hh = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return hh + ':' + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
function parseT(s, def) { s = (s || '').trim(); if (!s) return def; const p = s.split(':').map(Number); if (p.some(isNaN)) return def; return p.reduce((a, v) => a * 60 + v, 0); }
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  if (props) for (const k in props) {
    if (k === 'class') e.className = props[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), props[k]);
    else e.setAttribute(k, props[k]);
  }
  for (const c of kids.flat()) { if (c === false || c == null) continue; e.append(c instanceof Node ? c : document.createTextNode(c)); }
  return e;
}
const B = (label, f, cls, tip) => h('button', { class: cls || '', onclick: f, title: tip || '' }, label);
const run = (st, fn) => async () => {
  st.textContent = '...';
  try { await fn(); st.textContent = ''; } catch (e) { logE('action', e); st.textContent = '\u26A0 ' + (e.message || e); }
};
function saveParts(parts, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(parts, { type: 'video/mp2t' }));
  a.download = name.replace(/[\\/:*?"<>|\s]+/g, '_') + '.ts';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function saveText(text, name, ext, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime + ';charset=utf-8' }));
  a.download = name.replace(/[\\/:*?"<>|\s]+/g, '_') + '.' + ext;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function idbOpen() { return new Promise((res, rej) => { const r = indexedDB.open('poglink', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function idbGet(k) { const d = await idbOpen(); return new Promise((res, rej) => { const q = d.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function idbSet(k, v) { const d = await idbOpen(); return new Promise((res, rej) => { const tx = d.transaction('kv', 'readwrite'); if (v === undefined) tx.objectStore('kv').delete(k); else tx.objectStore('kv').put(v, k); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); }
let DIR = null;
async function loadDir() { try { DIR = (await idbGet('dir')) || null; } catch (e) { DIR = null; } }
async function chooseDir() { if (typeof UW.showDirectoryPicker !== 'function') throw new Error('Not supported by this browser'); DIR = await UW.showDirectoryPicker({ mode: 'readwrite' }); await idbSet('dir', DIR); return DIR; }
async function forgetDir() { DIR = null; await idbSet('dir', undefined); }
async function dirReady(gesture) {
  if (!DIR) return null;
  try { let p = await DIR.queryPermission({ mode: 'readwrite' }); if (p !== 'granted' && gesture) p = await DIR.requestPermission({ mode: 'readwrite' }); return p === 'granted' ? DIR : null; } catch (e) { return null; }
}
async function makeSink(name, ask, gesture) {
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const safe = name.replace(/[\\/:*?"<>|\s]+/g, '_');
  if (ask && typeof W.showSaveFilePicker === 'function') {
    try {
      const fh = await W.showSaveFilePicker({ suggestedName: safe + '.ts', ...(DIR ? { startIn: DIR } : {}), types: [{ description: 'MPEG-TS video', accept: { 'video/mp2t': ['.ts'] } }] });
      const w = await fh.createWritable();
      return { name: fh.name, write: b => w.write(b), close: () => w.close(), abort: () => w.abort().catch(() => {}) };
    } catch (e) { if (e && e.name === 'AbortError') throw e; }
  }
  const dir = await dirReady(!!gesture);
  if (dir) {
    try { const fh = await dir.getFileHandle(safe + '.ts', { create: true }); const w = await fh.createWritable(); return { name: fh.name, write: b => w.write(b), close: () => w.close(), abort: () => w.abort().catch(() => {}) }; }
    catch (e) { logE('folder sink', e); }
  }
  const parts = [];
  return { name: safe + '.ts', mem: true, write: async b => { parts.push(b); }, close: async () => saveParts(parts, safe), abort: async () => { parts.length = 0; } };
}

/* ---------- jobs (download manager) ---------- */
const JOBS = []; let jobSeq = 0;
const isActive = j => j.state === 'running' || j.state === 'paused';
const dock = { el: null, list: null, pill: null, open: false, rows: new Map() };
function addJob(j) {
  Object.assign(j, { id: ++jobSeq, state: 'running', done: 0, total: 0, bytes: 0, paused: false, cancel: false, failed: false });
  JOBS.push(j); dock.open = true; updateDock(); return j;
}
async function runDownload(job, url, from, to, sink) {
  try {
    const segs = (await getSegments(url)).filter(x => x.s + x.d > from && x.s < to);
    if (!segs.length) throw new Error('Empty range');
    job.total = segs.length;
    const buf = new Map(); let next = 0, wr = 0, writing = false;
    const flush = async () => {
      if (writing) return; writing = true;
      try { while (buf.has(wr)) { const b = buf.get(wr); buf.delete(wr); await sink.write(b); wr++; job.done = wr; job.bytes += b.byteLength; } }
      finally { writing = false; }
    };
    const stop = () => job.cancel || job.failed;
    async function worker() {
      while (!stop()) {
        while (job.paused && !job.cancel) await sleep(300);
        if (stop() || next >= segs.length) return;
        if (next - wr > 24) { await sleep(100); continue; }
        const i = next++; let b = null;
        for (let k = 0; k < 3 && !b && !stop(); k++) {
          try { b = await xBuf(segs[i].u); } catch (e) { await sleep(500); }
        }
        if (!b) { if (!stop()) { job.failed = true; throw new Error('Segment ' + i + ' failed'); } return; }
        buf.set(i, b); await flush();
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (job.cancel) { await sink.abort(); job.state = 'cancelled'; }
    else { await flush(); await sink.close(); job.state = 'done'; job.file = sink.name; }
  } catch (e) { logE('download', e); job.state = 'error'; job.err = e.message; try { await sink.abort(); } catch (_) {} }
}
async function startDownload(title, name, getUrl, from, to, auto, onJob) {
  let sink;
  try { sink = await makeSink(name, auto ? false : db.cfg.askSave, !auto); } catch (e) { return; }
  const job = addJob({ kind: 'vod', title });
  if (onJob) onJob(job);
  try { const url = await getUrl(); await runDownload(job, url, from, to, sink); }
  catch (e) { logE('download', e); job.state = 'error'; job.err = e.message; try { await sink.abort(); } catch (_) {} }
}
const chatText = n => ((n.message && n.message.fragments) || []).map(f => f.text).join('');
const chatUser = n => (n.commenter && (n.commenter.displayName || n.commenter.login)) || '?';
function chatSave(rows, name) {
  const f = db.cfg.chatFmt;
  if (f === 'json') return saveText(JSON.stringify(rows, null, 1), name, 'json', 'application/json');
  if (f === 'csv') {
    const q = x => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"';
    return saveText('time,user,text\n' + rows.map(r => [fmt(r.t || 0), r.user, r.text].map(q).join(',')).join('\n'), name, 'csv', 'text/csv');
  }
  return saveText(rows.map(r => '[' + fmt(r.t || 0) + '] ' + r.user + ': ' + r.text).join('\n'), name, 'txt', 'text/plain');
}
async function startChatVod(login, v, from, to) {
  const job = addJob({ kind: 'chatvod', title: 'Chat ' + (v.title || v.id) });
  const end = Math.min(to, v.lengthSeconds || to);
  job.total = Math.max(1, end - from);
  const out = []; let vars = { videoID: v.id, contentOffsetSeconds: Math.floor(from) };
  try {
    for (;;) {
      while (job.paused && !job.cancel) await sleep(300);
      if (job.cancel) break;
      const d = await gqlPersisted('VideoCommentsByOffsetOrCursor', vars, H_CHAT);
      const c = d.video && d.video.comments; if (!c || !c.edges.length) break;
      let stop = false;
      for (const e of c.edges) {
        const n = e.node;
        if (n.contentOffsetSeconds > to) { stop = true; break; }
        if (n.contentOffsetSeconds >= from) out.push(n);
        job.done = Math.max(0, n.contentOffsetSeconds - from);
      }
      job.bytes = out.length;
      if (stop || !c.pageInfo.hasNextPage) break;
      vars = { videoID: v.id, cursor: c.edges[c.edges.length - 1].cursor };
      await sleep(100);
    }
    if (job.cancel) { job.state = 'cancelled'; return; }
    const name = login + '_' + v.id + '_chat';
    chatSave(out.map(n => ({ t: n.contentOffsetSeconds || 0, user: chatUser(n), text: chatText(n), at: n.createdAt })), name);
    job.done = job.total; job.state = 'done'; job.file = name + '.' + db.cfg.chatFmt;
  } catch (e) { logE('chat', e); job.state = 'error'; job.err = e.message; }
}
function startChatLive(login) {
  const job = addJob({ kind: 'chatlive', title: 'Chat ' + login + ' (live)' });
  const lines = [], t0 = Date.now();
  const ws = new WebSocket('wss://irc-ws.chat.twitch.tv:443');
  job.stop = () => {
    if (job.state !== 'running') return;
    try { ws.close(); } catch (e) {}
    if (lines.length) chatSave(lines, login + '_chat_' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-'));
    job.state = 'done'; job.file = lines.length + ' msgs';
  };
  ws.onopen = () => { ws.send('CAP REQ :twitch.tv/tags twitch.tv/commands'); ws.send('PASS SCHMOOPIIE'); ws.send('NICK justinfan' + Math.floor(10000 + Math.random() * 89999)); ws.send('JOIN #' + login); };
  ws.onmessage = ev => {
    for (const raw of String(ev.data).split('\r\n')) {
      if (!raw) continue;
      if (raw.startsWith('PING')) { ws.send('PONG :tmi.twitch.tv'); continue; }
      const m = raw.match(/^(?:@(\S+) )?:([^!\s]+)!\S+ PRIVMSG #\S+ :(.*)$/);
      if (m) {
        const tags = Object.fromEntries((m[1] || '').split(';').map(x => x.split('=')));
        const ts = +tags['tmi-sent-ts'] || Date.now();
        lines.push({ t: Math.max(0, (ts - t0) / 1000), user: tags['display-name'] || m[2], text: m[3], at: new Date(ts).toISOString() });
        job.done = lines.length;
      }
    }
  };
  ws.onerror = () => { if (job.state === 'running') { job.state = 'error'; job.err = 'chat connection failed'; } };
  return job;
}

/* ---------- CSS ---------- */
const CSS = `
*{box-sizing:border-box;font:13px/1.4 var(--fn,system-ui,sans-serif)}
#logo{position:fixed;display:none;cursor:pointer;border:0;padding:0;border-radius:8px;background:none;box-shadow:0 2px 8px #0008;opacity:.9}
#logo:hover{opacity:1}#logo svg{display:block}
#ov{position:fixed;inset:0;background:#000a;display:none;align-items:center;justify-content:center}
#ov.on{display:flex}
#box{position:relative;display:flex;width:min(1000px,96vw);height:min(760px,90vh);background:var(--bg);color:var(--tx);border-radius:10px;overflow:hidden;backdrop-filter:blur(var(--bl,0px));-webkit-backdrop-filter:blur(var(--bl,0px))}
#ov.pin{background:none;pointer-events:none;align-items:flex-start;justify-content:flex-start}
#ov.pin #box{pointer-events:auto;position:fixed}
#box{resize:both;min-width:460px;min-height:320px;max-width:99vw;max-height:98vh}
#drag{position:absolute;left:0;right:34px;top:0;height:14px;cursor:move;z-index:3}
#ov.pin #drag{background:repeating-linear-gradient(90deg,#8884 0 6px,transparent 6px 12px)}
#xbtn{position:absolute;right:6px;top:3px;z-index:4;padding:0 7px;line-height:18px}
#brand{position:absolute;left:8px;bottom:8px;width:220px;text-align:center;pointer-events:none;z-index:2}
#brand .pg{display:block;width:220px;height:160px;object-fit:cover;object-position:70% 50%;border-radius:8px;border:1px solid var(--bd,#fff)}
#brand b{display:block;margin-top:2px;color:#fff;font-weight:800;text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000}
h3,h4,summary{color:var(--ti,var(--tx))}
#tabs{width:236px;background:var(--pn);padding:18px 8px 8px;display:flex;flex-direction:column;gap:4px;overflow:auto}
#main{flex:1;padding:20px 16px 12px;overflow:auto}
button{background:var(--bt);color:var(--tx);border:1px solid var(--bd,#fff);border-radius:5px;padding:4px 9px;cursor:pointer;text-align:left}
button:hover{filter:brightness(1.2)}button.on{background:var(--pa,var(--ac));color:var(--pt,var(--ac-tx,#fff));box-shadow:inset 4px 0 0 var(--ps,transparent)}
button.on.p-twitch{--pa:#351F65;--ps:#E2002B;--pt:#fff}button.on.p-kick{--pa:#53FC18;--ps:#0b0e0f;--pt:#000}
.card{background:var(--cd);border:1px solid var(--bd2,#fff6);border-radius:8px;padding:8px 10px;margin:6px 0}
.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}
.st{color:#ffb86c;font-size:12px}.small{opacity:.75;font-size:12px}
h3,h4{margin:10px 0 4px}p{margin:4px 0}ul{margin:4px 0;padding-left:18px}li{margin:3px 0}
details{background:var(--cd);border:1px solid var(--bd2,#fff6);border-radius:8px;padding:6px 10px;margin:6px 0}summary{cursor:pointer;font-weight:600}
.sec{margin:16px 0 0}.sec h4{margin:0;padding-left:8px;border-left:3px solid var(--ac);font-size:14px}
.sec hr{border:0;border-top:1px solid var(--bt);margin:6px 0 8px}
code{background:var(--pn);padding:1px 5px;border-radius:4px}
input,select,textarea{background:var(--pn);color:var(--tx);border:1px solid var(--bd,#fff);border-radius:4px;padding:3px 5px}
textarea{width:100%;height:220px;resize:vertical}
input[type=color]{padding:0;width:34px;height:24px}
#toast{position:fixed;bottom:70px;left:50%;transform:translateX(-50%);background:var(--ac);color:var(--ac-tx,#fff);padding:6px 14px;border-radius:6px;display:none}
#dock{position:fixed;left:14px;bottom:14px;display:none;width:min(420px,92vw);color:var(--tx)}
#dpill{display:block;margin-top:6px;background:var(--ac);color:var(--ac-tx,#fff);border-radius:16px;padding:6px 14px;box-shadow:0 2px 10px #0008}
#dlist{display:none;background:var(--bg);border:1px solid var(--bt);border-radius:10px;padding:8px;max-height:50vh;overflow:auto;box-shadow:0 4px 18px #000a}
.job{margin:6px 0;padding:6px 8px;background:var(--cd);border-radius:8px}
.pb{height:8px;background:var(--pn);border-radius:4px;overflow:hidden;margin:5px 0}.pb>i{display:block;height:100%;background:var(--ac);width:0;transition:width .3s}
.pl{position:fixed;inset:0;background:#000;display:flex;flex-direction:column;color:var(--tx)}
.pl video{flex:1;min-height:0;width:100%;background:#000}
.pl .bar{display:flex;flex-wrap:wrap;gap:8px;padding:6px 10px;align-items:center;background:var(--bg)}
.pl.fl{inset:auto;right:20px;bottom:20px;width:480px;height:300px;min-width:300px;min-height:190px;resize:both;overflow:hidden;border:1px solid var(--ac);border-radius:8px;box-shadow:0 6px 24px #000a}
.pl.fl .bar{cursor:move}
table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid var(--bt);padding:4px 6px;text-align:left;vertical-align:top}th{opacity:.8}`;

/* ---------- Player ---------- */
let host, sh, logo, ov, tEl;
const ui = { tab: 'home', tabs: null, main: null, fav: null };
function toast(m) { if (!tEl) return; tEl.textContent = m; tEl.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => tEl.style.display = 'none', 1600); }
function copy(x) { try { GM_setClipboard(x, 'text'); } catch (e) { navigator.clipboard.writeText(x); } toast(t('Copied')); }
function pauseSite() {
  const f = () => document.querySelectorAll('video').forEach(v => { try { v.pause(); v.muted = true; } catch (e) {} });
  f(); let k = 0; const iv = setInterval(() => { f(); if (++k > 10) clearInterval(iv); }, 400);
}
const lvLabel = l => l.height ? l.height + 'p' + (l.attrs && l.attrs['FRAME-RATE'] ? Math.round(l.attrs['FRAME-RATE']) : '') : 'audio only';

async function docPip(root, st) {
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  if (!W.documentPictureInPicture) { st.textContent = t('Document PiP not supported here'); return; }
  const parent = root.parentNode;
  const w = await W.documentPictureInPicture.requestWindow({ width: 640, height: 400 });
  const s = w.document.createElement('style'); s.textContent = CSS; w.document.head.append(s);
  applyTheme(w.document.documentElement);
  w.document.body.style.margin = '0'; w.document.body.append(root);
  const vid = root.querySelector('video'); if (vid) vid.play().catch(() => {});
  w.addEventListener('pagehide', () => { parent.append(root); const v2 = root.querySelector('video'); if (v2) v2.play().catch(() => {}); });
}
function pickLevel(levels, q) {
  if (!levels.length) return -1;
  const best = () => levels.reduce((b, l, i) => (l.bitrate > levels[b].bitrate ? i : b), 0);
  if (!q || q === 'best') return best();
  if (q === 'audio_only') { const i = levels.findIndex(l => !l.height); return i < 0 ? best() : i; }
  const i = levels.findIndex(l => l.height === parseInt(q, 10)); return i < 0 ? best() : i;
}
function playerUI(root, url, title, o) {
  o = o || {};
  const v = h('video', { controls: '', autoplay: '' });
  const st = h('span', { class: 'st' });
  const qsel = h('select', { title: t('Quality') }, h('option', { value: '-1' }, 'Auto'));
  const mins = h('input', { type: 'number', min: '0', placeholder: t('min'), style: 'width:60px', value: o.m || '' });
  const rec = { on: false, sink: null, chain: Promise.resolve(), seen: new Set(), t0: 0, n: 0, unlock: null };
  const title0 = document.title;
  if (o.bg) v.muted = true;
  let hl = null, timer = null, tick = null;
  const unmuteBtn = B('\uD83D\uDD0A', () => { v.muted = false; unmuteBtn.style.display = 'none'; st.textContent = ''; }, '', t('Unmute'));
  unmuteBtn.style.display = 'none';
  v.setAttribute('playsinline', '');
  v.addEventListener('volumechange', () => { if (!v.muted) unmuteBtn.style.display = 'none'; });
  function tryPlay() {
    return v.play().catch(() => {
      v.muted = true;
      return v.play().then(() => { unmuteBtn.style.display = ''; st.textContent = t('Started muted (browser autoplay policy): press the speaker to unmute'); })
        .catch(() => { st.textContent = t('Click the video to start'); });
    });
  }
  const recBtn = B('\u25CF ' + t('Record'), () => (rec.on ? stopRec() : startRec(true)));
  async function startRec(ask) {
    try { rec.sink = await makeSink(title + '_' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-'), ask && db.cfg.askSave, !!ask); }
    catch (e) { return; }
    rec.on = true; rec.seen.clear(); rec.t0 = Date.now(); rec.n = 0; rec.chain = Promise.resolve();
    try { navigator.locks.request('poglink-rec-' + Date.now(), () => new Promise(r => { rec.unlock = r; })); } catch (e) {}
    try { document.title = '\u25CF REC ' + title; } catch (e) {}
    recBtn.textContent = '\u25A0 ' + t('Stop & save');
    tick = setInterval(() => { st.textContent = 'REC ' + fmt((Date.now() - rec.t0) / 1000) + ' - ' + rec.n + ' seg'; }, 1000);
    const m = parseFloat(mins.value); if (m > 0) timer = setTimeout(stopRec, m * 60000);
  }
  async function stopRec() {
    if (!rec.on) return;
    rec.on = false; clearTimeout(timer); clearInterval(tick); recBtn.textContent = '\u25CF ' + t('Record');
    try { if (rec.unlock) rec.unlock(); document.title = title0; } catch (e) {}
    const sink = rec.sink;
    if (!rec.n) { try { await sink.abort(); } catch (e) {} st.textContent = t('Nothing recorded'); return; }
    await rec.chain; await sink.close(); st.textContent = t('Saved') + ': ' + sink.name;
  }
  if (typeof Hls !== 'undefined' && Hls.isSupported()) {
    hl = new Hls();
    hl.on(Hls.Events.ERROR, (e, d) => { if (d.fatal) { logE('player', d.details); st.textContent = 'Error: ' + d.details; if (rec.on) stopRec(); } });
    hl.on(Hls.Events.LEVEL_LOADED, (e, d) => { if (rec.on && d.details && d.details.live === false) { st.textContent = t('Stream ended: saving...'); stopRec(); } });
    v.addEventListener('ended', () => { if (rec.on) stopRec(); });
    hl.on(Hls.Events.MANIFEST_PARSED, (e, d) => {
      qsel.replaceChildren(h('option', { value: '-1' }, 'Auto'), ...d.levels.map((l, i) => h('option', { value: String(i) }, lvLabel(l))));
      if (o.r) { const qi = pickLevel(d.levels, o.q); if (qi >= 0) { hl.currentLevel = qi; qsel.value = String(qi); } }
      tryPlay();
      if (o.r && !rec.on) {
        if (db.cfg.askSave && typeof UW.showSaveFilePicker === 'function') { recBtn.textContent = '\u25CF ' + t('Choose file and start recording'); st.textContent = t('Rec risk note'); }
        else { startRec(false); setTimeout(() => { if (rec.on && !rec.n) st.textContent = t('Recording in background: keep this tab open. It stops and saves by itself when the live ends.'); }, 1500); }
      }
    });
    hl.on(Hls.Events.FRAG_LOADED, (e, d) => {
      if (!rec.on || !d.payload || d.frag.type !== 'main' || rec.seen.has(d.frag.sn)) return;
      rec.seen.add(d.frag.sn); rec.n++;
      const b = d.payload.slice(0); const sink = rec.sink;
      rec.chain = rec.chain.then(() => sink.write(b)).catch(() => {});
    });
    qsel.addEventListener('change', () => { hl.currentLevel = +qsel.value; });
    hl.loadSource(url); hl.attachMedia(v);
  } else { v.src = url; tryPlay(); }
  const pip = B('PiP', () => {
    if (document.pictureInPictureElement) return document.exitPictureInPicture();
    if (v.requestPictureInPicture) v.requestPictureInPicture().catch(e => { st.textContent = 'PiP: ' + e.message; });
    else st.textContent = t('PiP not supported');
  });
  root.append(h('div', { class: 'bar' }, h('b', null, title), qsel, unmuteBtn,
    o.live ? [recBtn, mins, h('span', { class: 'small' }, t('min (empty = until stop)'))] : null,
    pip, B('Float', () => docPip(root, st).catch(e => { logE('float', e); st.textContent = 'Float: ' + e.message; })),
    B(t('Copy URL'), () => copy(url)), o.onClose ? B(t('Close'), o.onClose) : null, st), v);
  return { destroy() { if (rec.on) stopRec(); if (hl) hl.destroy(); } };
}
function floatWin(url, title, o) {
  const box = h('div', { class: 'pl fl' });
  const f = db.cfg.fl;
  if (f) { box.style.width = f.w + 'px'; box.style.height = f.h + 'px'; box.style.left = f.x + 'px'; box.style.top = f.y + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto'; }
  const ctl = playerUI(box, url, title, { ...o, onClose: () => { ctl.destroy(); box.remove(); } });
  let pt = null;
  const persist = () => { clearTimeout(pt); pt = setTimeout(() => { const r = box.getBoundingClientRect(); db.base.fl = db.cfg.fl = { x: r.left, y: r.top, w: r.width, h: r.height }; save(); }, 400); };
  const bar = box.querySelector('.bar');
  bar.addEventListener('pointerdown', e => {
    if (e.target !== bar && e.target.tagName !== 'B') return;
    const r = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    bar.setPointerCapture(e.pointerId);
    const mv = ev => { box.style.left = Math.max(0, ev.clientX - dx) + 'px'; box.style.top = Math.max(0, ev.clientY - dy) + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto'; };
    const up = () => { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); persist(); };
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up);
  });
  try { new ResizeObserver(persist).observe(box); } catch (e) {}
  sh.append(box);
}
function play(url, title, o) {
  o = o || {};
  if (db.cfg.pause && !o.noPause) pauseSite();
  if (!o.bg && db.cfg.mode === 'float') return floatWin(url, title, o);
  const p = btoa(unescape(encodeURIComponent(JSON.stringify({ u: url, t: title, l: !!o.live, r: !!o.r, m: o.m || 0, b: !!o.bg, q: o.q || 'best' }))));
  const u = location.origin + '/#tlt=' + p;
  if (!o.bg && db.cfg.mode === 'popup') { const w = window.open(u, '_blank', 'popup=yes,width=960,height=560'); if (w) return; }
  GM_openInTab(u, { active: !o.bg, insert: true });
}

/* ---------- Dock (download manager) ---------- */
function buildDock() {
  dock.el = h('div', { id: 'dock' });
  dock.list = h('div', { id: 'dlist' });
  dock.pill = h('button', { id: 'dpill', onclick: () => { dock.open = !dock.open; updateDock(); } });
  dock.el.append(dock.list, dock.pill); sh.append(dock.el);
}
const jobPct = j => (j.total ? Math.min(100, Math.floor(j.done / j.total * 100)) : null);
function mkRow(j) {
  const title = h('b', null, j.title), fill = h('i'), txt = h('div', { class: 'small' });
  const pb = h('div', { class: 'pb' }, fill);
  const pauseB = B('', () => { j.paused = !j.paused; j.state = j.paused ? 'paused' : 'running'; updateDock(); });
  const stopB = B('', () => { if (j.kind === 'chatlive') j.stop(); else j.cancel = true; updateDock(); });
  const dismissB = B(t('Dismiss'), () => { const i = JOBS.indexOf(j); if (i >= 0) JOBS.splice(i, 1); updateDock(); });
  const el = h('div', { class: 'job' }, title, pb, txt, h('div', { class: 'row' }, pauseB, stopB, dismissB));
  return { el, fill, txt, pauseB, stopB, dismissB };
}
function fillRow(r, j) {
  const p = jobPct(j), act = isActive(j);
  r.fill.style.width = (p != null ? p : (act ? 100 : 0)) + '%'; r.fill.style.opacity = p == null ? '.4' : '1';
  let s = '';
  if (j.kind === 'vod') s = j.done + '/' + j.total + ' \u00B7 ' + (p != null ? p + '%' : '...') + ' \u00B7 ' + (j.bytes / 1048576).toFixed(1) + ' MB';
  else if (j.kind === 'chatvod') s = (p != null ? p + '%' : '...') + ' \u00B7 ' + j.bytes + ' msgs';
  else s = j.done + ' msgs';
  if (j.state === 'paused') s += ' \u00B7 ' + t('Paused');
  if (j.state === 'done') s = '\u2714 ' + t('Done') + (j.file ? ' \u00B7 ' + t('saved as') + ' ' + j.file : '');
  if (j.state === 'error') s = '\u26A0 ' + t('Error') + ': ' + (j.err || '');
  if (j.state === 'cancelled') s = t('Cancelled');
  r.txt.textContent = s;
  r.pauseB.style.display = act && j.kind !== 'chatlive' ? '' : 'none';
  r.pauseB.textContent = j.paused ? t('Resume') : t('Pause');
  r.stopB.style.display = act ? '' : 'none';
  r.stopB.textContent = j.kind === 'chatlive' ? t('Stop & save') : t('Stop');
  r.dismissB.style.display = act ? 'none' : '';
}
function updateDock() {
  if (!dock.el) return;
  const act = JOBS.filter(isActive), ps = act.map(jobPct).filter(x => x != null);
  dock.el.style.display = JOBS.length ? 'block' : 'none';
  dock.pill.textContent = '\u2B07 ' + (act.length ? act.length + ' \u00B7 ' + (ps.length ? Math.round(ps.reduce((a, b) => a + b, 0) / ps.length) + '%' : '...') : t('Downloads'));
  dock.list.style.display = dock.open ? 'block' : 'none';
  for (const j of JOBS) { let r = dock.rows.get(j.id); if (!r) { r = mkRow(j); dock.rows.set(j.id, r); dock.list.append(r.el); } fillRow(r, j); }
  for (const [id, r] of dock.rows) if (!JOBS.some(j => j.id === id)) { r.el.remove(); dock.rows.delete(id); }
}

/* ---------- Cards ---------- */
function addLink(login, item, p) {
  (db.links[lk(login, p)] = db.links[lk(login, p)] || []).unshift({ ...item, ts: Date.now() });
  db.links[lk(login, p)] = db.links[lk(login, p)].slice(0, 100); save(); toast(t('Saved'));
}
function savedList(login, p) {
  const list = h('div'), items = db.links[lk(login, p)] || [];
  if (!items.length) list.append(h('div', { class: 'small' }, t('No saved links.')));
  items.forEach((it, i) => {
    const fi = h('input', { placeholder: t('from (empty = start)'), size: '16' });
    const ti = h('input', { placeholder: t('to (empty = end)'), size: '16' });
    list.append(h('div', { class: 'card' },
      h('b', null, (it.type === 'live' ? '[live] ' : '[vod] ') + it.title),
      h('div', { class: 'small' }, new Date(it.ts).toLocaleString() + (it.type === 'live' ? ' - ' + t('expires in about 12h') : '')),
      h('div', { class: 'row' }, B(t('Copy'), () => copy(it.url)), B(t('Play'), () => play(it.url, it.title, { live: it.type === 'live' })),
        B(t('Delete'), () => { db.links[lk(login, p)].splice(i, 1); save(); list.replaceWith(savedList(login, p)); })),
      it.type === 'vod' ? h('div', { class: 'row' }, fi, ti,
        B('\u2B07 ' + t('Download'), () => startDownload(it.title, login + '_' + it.title, async () => it.url, parseT(fi.value, 0), parseT(ti.value, 1e9)))) : null));
  });
  return list;
}
function addQueue(login, s) {
  if (db.queue.some(q => q.login === login && q.start === s.createdAt)) return toast(t('Queued'));
  db.queue.push({ id: Date.now(), login, start: s.createdAt, title: s.title, status: 'waiting' }); save(); toast(t('Queued'));
}
function liveCard(login, s, p = PLAT) {
  const st = h('span', { class: 'st' });
  const sel = h('select', null, h('option', { value: '' }, t('Highest (default)')));
  const mins = h('input', { type: 'number', min: '0', placeholder: t('min'), style: 'width:60px', value: db.cfg.recMins || '' });
  const master = () => liveUrl(login, p);
  const url = async () => sel.value || await master();
  const loadQ = run(st, async () => {
    const mu = await master();
    const v = parseMaster(await xText(mu)).map(x => ({ ...x, url: new URL(x.url, mu).href }));
    sel.replaceChildren(h('option', { value: '' }, t('Auto (master)')), ...v.map(x => h('option', { value: x.url }, x.name)));
    if (v.length) sel.selectedIndex = 1 + pickIdx(v);
  });
  let cj = null;
  const chatBtn = B(t('Record chat'), () => {
    if (cj && cj.state === 'running') { cj.stop(); cj = null; chatBtn.textContent = t('Record chat'); }
    else { cj = startChatLive(login); chatBtn.textContent = t('Stop chat log'); }
  });
  const title = s.title + ' - ' + (s.viewersCount || 0) + ' ' + t('viewers') + (s.game ? ' - ' + s.game.name : '');
  const actSel = h('select', { title: t('Menu on live') }, h('option', { value: 'watch' }, t('Watch in a new tab')), h('option', { value: 'record' }, t('Record in a background tab')));
  const goBtn = B('\u25B6 ' + t('Play'), run(st, async () => {
    if (actSel.value === 'record') {
      play(await master(), login + ' (live)', { live: true, r: true, m: +mins.value || 0, bg: true, q: db.cfg.quality });
      if (p === 'twitch' && db.cfg.recChat && !(cj && cj.state === 'running')) { cj = startChatLive(login); chatBtn.textContent = t('Stop chat log'); }
    } else play(await master(), login + ' (live)', { live: true });
  }));
  actSel.addEventListener('change', () => { goBtn.textContent = actSel.value === 'record' ? '\u25CF ' + t('Record') : '\u25B6 ' + t('Play'); });
  const card = h('div', { class: 'card' }, h('b', null, '\u25CF ' + t('LIVE') + ' '), title,
    h('div', { class: 'row' }, t('Quality'), sel, B(t('Reload qualities'), loadQ),
      B(t('Copy stream link'), run(st, async () => copy(await url()))),
      B(t('Save'), run(st, async () => addLink(login, { type: 'live', title: s.title, url: await url() }, p)))),
    h('div', { class: 'row' }, actSel, goBtn, mins, h('span', { class: 'small' }, t('min (empty = until you stop)')),
      p === 'kick' ? B(t('yt-dlp cmd'), () => copy('yt-dlp "' + PURL(p) + '/' + login + '"')) : B(t('streamlink cmd'), () => {
        const q = (sel.selectedOptions[0] || {}).textContent || '';
        const sq = (!sel.value || /source/i.test(q)) ? 'best' : q.replace(/\s.*/, '');
        copy('streamlink https://twitch.tv/' + login + ' ' + sq + ' -o "' + login + '.ts"');
      })),
    h('div', { class: 'row' }, p === 'twitch' ? [chatBtn, B(t('Queue VOD'), () => addQueue(login, s))] : null, st));
  loadQ();
  return card;
}
function vodRow(login, v, auto, p = PLAT) {
  let vars = null;
  const st = h('span', { class: 'st' }), info = h('span', { class: 'small' });
  const sel = h('select', null, h('option', { value: '' }, t('Highest (default)')));
  const fromI = h('input', { placeholder: t('from (empty = start)'), size: '16' });
  const toI = h('input', { placeholder: t('to (empty = end)'), size: '16' });
  const ensure = async () => {
    if (!vars) { vars = await vodVariants(v.id, login, p); sel.replaceChildren(...vars.map((x, i) => h('option', { value: String(i) }, x.name))); sel.value = String(pickIdx(vars)); }
    return vars;
  };
  const url = async () => (await ensure())[+sel.value || 0].url;
  const len = v.lengthSeconds || 1e9, name = login + '_' + v.id;
  const range = () => [parseT(fromI.value, 0), parseT(toI.value, len)];
  const part = () => !!(fromI.value || toI.value);
  const dlBtn = B('', () => { const [a, b] = range(); startDownload(v.title || name, part() ? name + '_part' : name, url, a, b); });
  const upd = () => {
    const [a, b] = range();
    info.textContent = part() ? t('Part') + ' ' + fmt(a) + ' \u2192 ' + fmt(Math.min(b, v.lengthSeconds || b)) : t('Full VOD') + ' \u00B7 ' + fmt(v.lengthSeconds || 0);
    dlBtn.textContent = '\u2B07 ' + (part() ? t('Download part') : t('Download full'));
  };
  fromI.addEventListener('input', upd); toI.addEventListener('input', upd); upd();
  const dqBtn = B(t('Add to download queue'), run(st, async () => { const vs = await ensure(); const [a, b] = range(); dqAdd({ plat: p, login, vid: v.id, title: v.title || name, q: vs[+sel.value || 0].name, from: a, to: Math.min(b, 1e9), len }); }));
  const card = h('div', { class: 'card' },
    h('b', null, v.title || t('(untitled)')),
    h('div', { class: 'small' }, new Date(v.createdAt).toLocaleString() + ' - ' + fmt(v.lengthSeconds || 0) + ' - id ' + v.id),
    h('div', { class: 'row' }, t('Quality'), sel, B(t('Reload qualities'), run(st, async () => { vars = null; await ensure(); })),
      B(t('Copy stream link'), run(st, async () => copy(await url()))),
      B(t('Play'), run(st, async () => play((await ensure()).master, v.title || name))),
      B(t('Save'), run(st, async () => addLink(login, { type: 'vod', title: v.title || name, url: await url() }, p)))),
    h('div', { class: 'row' }, fromI, toI, dlBtn, dqBtn, info),
    h('div', { class: 'row' },
      p === 'twitch' ? B(t('Download chat') + ' (' + db.cfg.chatFmt + ')', () => { const [a, b] = range(); startChatVod(login, v, a, b); }) : null,
      B(t('yt-dlp cmd'), () => {
        const [a, b] = range();
        const r = part() ? ' --download-sections "*' + fmt(a) + '-' + fmt(Math.min(b, v.lengthSeconds || b)) + '"' : '';
        copy('yt-dlp' + r + ' "' + (p === 'kick' ? PURL(p) + '/' + login + '/videos/' : 'https://www.twitch.tv/videos/') + v.id + '"');
      }, '', t('yt-dlp help')), st));
  if (auto) run(st, ensure)();
  return card;
}

/* ---------- Views ---------- */
function renderTabs() {
  const items = [['home', 'This page'], ['favs', 'Favorites'], ['rec', 'Recordings'], ['cfg', 'Settings'], ['info', 'Guide'], ['report', 'Report']];
  ui.tabs.replaceChildren(...items.map(([id, l]) => B(t(l), () => { if (id === 'cfg') ui.cpath = []; show(id); }, ui.tab === id ? 'on' : '')));
}
function show(tab) {
  ui.tab = tab; renderTabs(); if (host) applyTheme(host);
  ({ home: renderHome, favs: renderFavs, rec: renderRec, cfg: renderCfg, info: renderGuide, report: renderReport }[tab] || renderHome)();
}
function applyPanel() {
  const pin = !!db.base.pin, P = db.base.pnl || {};
  ov.classList.toggle('pin', pin);
  boxEl.style.width = P.w ? Math.max(460, Math.min(P.w, innerWidth * 0.98)) + 'px' : ''; boxEl.style.height = P.h ? Math.max(320, Math.min(P.h, innerHeight * 0.96)) + 'px' : '';
  if (pin) {
    const w = P.w || Math.min(1000, innerWidth * 0.96);
    boxEl.style.left = Math.max(0, Math.min(P.x != null ? P.x : innerWidth - w - 20, innerWidth - 80)) + 'px';
    boxEl.style.top = Math.max(0, Math.min(P.y != null ? P.y : 60, innerHeight - 60)) + 'px';
  } else { boxEl.style.left = ''; boxEl.style.top = ''; }
}
function savePanel() { const r = boxEl.getBoundingClientRect(); db.base.pnl = { x: r.left, y: r.top, w: r.width, h: r.height }; save(); }
function wirePanel() {
  const drag = sh.getElementById('drag'), x = sh.getElementById('xbtn'); let rt = null;
  x.addEventListener('click', () => ov.classList.remove('on'));
  drag.addEventListener('pointerdown', e => {
    if (!db.base.pin) return;
    const r = boxEl.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    drag.setPointerCapture(e.pointerId);
    const mv = ev => { boxEl.style.left = Math.max(0, Math.min(innerWidth - 60, ev.clientX - dx)) + 'px'; boxEl.style.top = Math.max(0, Math.min(innerHeight - 40, ev.clientY - dy)) + 'px'; };
    const up = () => { drag.removeEventListener('pointermove', mv); drag.removeEventListener('pointerup', up); savePanel(); };
    drag.addEventListener('pointermove', mv); drag.addEventListener('pointerup', up);
  });
  try { new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (ov.classList.contains('on')) savePanel(); }, 400); }).observe(boxEl); } catch (e) {}
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ov.classList.contains('on') && !db.base.pin) ov.classList.remove('on'); });
}
function openPanel() { ov.classList.add('on'); applyPanel(); refreshBrand(); show('home'); }
function tipsCard() { return h('details', { open: '' }, h('summary', null, t('Quick start')), h('ul', null, ...TP().map(x => h('li', null, x)))); }
async function renderHome() {
  const body = h('div', null, t('Loading...'));
  ui.main.replaceChildren(h('h3', null, t('This page')), tipsCard(), body);
  const vid = routeVod(), ch = routeChannel();
  try {
    if (vid) {
      const v = await apiVideo(vid);
      if (!v) { body.textContent = t('Video not available'); return; }
      body.replaceChildren(vodRow(v.owner.login.toLowerCase(), v, true));
    } else if (ch) {
      const u = await apiUser(ch);
      if (!u) { body.textContent = t('Channel not found'); return; }
      const fav = favs().includes(ch) ? h('span', { class: 'small' }, t('\u2713 In favorites'))
        : B(t('Add to favorites'), () => { favs().push(ch); save(); renderHome(); });
      body.replaceChildren(h('div', { class: 'row' }, h('b', null, u.displayName || ch), fav),
        u.stream ? liveCard(ch, u.stream) : h('div', { class: 'card' }, t('Offline')),
        h('h4', null, t('Latest broadcasts')), ...u.videos.edges.slice(0, 10).map(e => vodRow(ch, e.node)));
    } else body.replaceChildren(h('div', { class: 'card' }, t('Open a channel or a VOD to see its data here.')));
  } catch (e) { logE('home', e); body.textContent = '\u26A0 ' + e.message; }
}
async function renderStreamer(login, box, p = PLAT) {
  const body = h('div', null, t('Loading...'));
  box.replaceChildren(h('div', { class: 'row' }, picon(p, 24), h('b', null, login + ' \u00B7 ' + (p === 'kick' ? 'Kick' : 'Twitch')),
    B(t('Refresh'), () => renderStreamer(login, box, p)),
    B(t('Open channel'), () => window.open(PURL(p) + '/' + login, '_blank')),
    B(t('Remove'), () => { if (confirm(t('Remove %s? Saved links are kept.').replace('%s', login))) { setFavsOf(p, favsOf(p).filter(x => x !== login)); save(); ui.fav = null; renderFavs(); } })), body);
  try {
    const u = await apiUser(login, p);
    if (!u) { body.textContent = t('Channel not found'); return; }
    body.replaceChildren(u.stream ? liveCard(login, u.stream, p) : h('div', { class: 'card' }, t('Offline')),
      autoCard(login, p), h('h4', null, t('Saved links')), savedList(login, p),
      h('h4', null, t('Latest broadcasts')), ...u.videos.edges.map(e => vodRow(login, e.node, false, p)));
  } catch (e) { logE('streamer', e); body.textContent = '\u26A0 ' + e.message; }
}
function renderFavs() {
  const ok = ui.fav && favsOf(ui.fav.p).includes(ui.fav.l);
  if (!ok) { const o = [PLAT, PLAT === 'kick' ? 'twitch' : 'kick']; const p0 = o.find(p => favsOf(p).length); ui.fav = p0 ? { p: p0, l: favsOf(p0)[0] } : null; }
  const box = h('div');
  const order = [PLAT, PLAT === 'kick' ? 'twitch' : 'kick'];
  const groups = order.map(p => h('div', { class: 'card' }, h('div', { class: 'row' }, picon(p, 26), h('b', null, p === 'kick' ? 'Kick' : 'Twitch')),
    h('div', { class: 'row' }, ...favsOf(p).map(l => B(l, () => { ui.fav = { p, l }; renderFavs(); }, ui.fav && ui.fav.p === p && ui.fav.l === l ? 'on p-' + p : '')))));
  const ps = h('select', null, h('option', { value: 'twitch' }, 'Twitch'), h('option', { value: 'kick' }, 'Kick')); ps.value = PLAT;
  const nm = h('input', { placeholder: 'name', size: '16' });
  const add = B(t('Add to favorites'), () => { const l = nm.value.trim().toLowerCase(); if (!l) return; if (!favsOf(ps.value).includes(l)) { favsOf(ps.value).push(l); save(); } ui.fav = { p: ps.value, l }; renderFavs(); });
  ui.main.replaceChildren(h('h3', null, t('Favorites')), ...groups, h('div', { class: 'row' }, ps, nm, add), box);
  if (!ui.fav) { box.append(h('div', { class: 'card' }, t('Open a channel and press "Add to favorites" in This page.'))); return; }
  renderStreamer(ui.fav.l, box, ui.fav.p);
}
const DQJOB = {};
function dqAdd(item) { db.dq.push({ id: Date.now() + Math.random(), status: 'waiting', ...item }); save(); toast(t('Queued')); }
function dqRun(it) {
  it.status = 'running'; it.err = ''; save();
  startDownload(it.title || it.vid, it.login + '_' + it.vid + ((it.from || it.to < 1e9) ? '_part' : ''),
    async () => { const vs = await vodVariants(it.vid, it.login, it.plat); return vs[pickIdx(vs, it.q)].url; }, it.from || 0, it.to || 1e9, true, j => { DQJOB[it.id] = j; });
}
function dqTick() {
  try { const fr = JSON.parse(GM_getValue('tlt_db', '') || '{}'); if (fr.dq) db.dq = fr.dq; } catch (e) {}
  let ch = false;
  for (const it of db.dq) {
    const j = DQJOB[it.id];
    if (j && it.status === 'running' && !isActive(j)) { it.status = j.state === 'done' ? 'done' : (j.state === 'cancelled' ? 'cancelled' : 'error'); it.err = j.err || ''; delete DQJOB[it.id]; ch = true; }
  }
  if (ch) save();
  if (!db.cfg.dqAuto || JOBS.some(isActive) || Object.keys(DQJOB).length) return;
  const it = db.dq.find(x => x.status === 'waiting' && x.plat === PLAT);
  if (it) dqRun(it);
}
function renderRec() {
  const dbox = h('div');
  const SN = { waiting: 'Waiting', running: 'Downloading', done: 'Done', error: 'Error', cancelled: 'Cancelled' };
  const drawD = () => {
    dbox.replaceChildren();
    if (!db.dq.length) dbox.append(h('div', { class: 'small' }, t('Queue is empty.')));
    db.dq.forEach((it, i) => {
      const part = (it.from || it.to < 1e9) ? fmt(it.from || 0) + ' \u2192 ' + fmt(Math.min(it.to, it.len || it.to)) : t('Full VOD');
      dbox.append(h('div', { class: 'card' }, h('b', null, (it.plat === 'kick' ? 'Kick' : 'Twitch') + ' \u00B7 ' + it.login + ' - ' + (it.title || it.vid)),
        h('div', { class: 'small' }, it.q + ' \u00B7 ' + part + ' \u00B7 ' + t(SN[it.status] || it.status) + (it.err ? ': ' + it.err : '')),
        h('div', { class: 'row' }, (it.status === 'waiting' || it.status === 'error' || it.status === 'cancelled') ? B(t('Start now'), () => { dqRun(it); drawD(); }) : null,
          B(t('Remove from queue'), () => { db.dq.splice(i, 1); save(); drawD(); }))));
    });
  };
  drawD();
  const qbox = h('div');
  const drawQ = () => {
    qbox.replaceChildren();
    if (!db.queue.length) qbox.append(h('div', { class: 'small' }, t('Queue is empty.')));
    db.queue.forEach((it, i) => {
      const ready = it.status === 'ready';
      qbox.append(h('div', { class: 'card' }, h('b', null, it.login + ' - ' + (it.title || '')),
        h('div', { class: 'small' }, ready ? t('Ready to download') : t('Waiting for the broadcast to end...')),
        h('div', { class: 'row' },
          ready ? [B('\u2B07 ' + t('Download'), () => startDownload(it.title || it.vodId, it.login + '_' + it.vodId, async () => { const v = await vodVariants(it.vodId); return v[pickIdx(v)].url; }, 0, 1e9)),
            B(t('Download chat'), () => startChatVod(it.login, { id: it.vodId, title: it.title, lengthSeconds: it.len }, 0, 1e9))] : null,
          B(t('Remove from queue'), () => { db.queue.splice(i, 1); save(); drawQ(); }))));
    });
  };
  drawQ();
  ui.main.replaceChildren(h('h3', null, t('Recordings')),
    h('div', { class: 'row' }, B(t('Open download settings'), () => { ui.cpath = ['shared', 'dl']; show('cfg'); })),
    h('h4', null, t('Download queue')), h('div', { class: 'small' }, t('Download queue note')), dbox,
    B(t('Clear finished'), () => { db.dq = db.dq.filter(x => x.status === 'waiting' || x.status === 'running'); save(); drawD(); }),
    h('h4', null, t('Live to VOD queue')), h('div', { class: 'small' }, t('Queue note')), qbox);
}
async function pollQueue() {
  if (PLAT !== 'twitch') return;
  let changed = false;
  for (const it of db.queue) {
    if (it.status !== 'waiting') continue;
    try {
      const u = (await gql(Q_USER, { login: it.login })).user;
      if (!u || u.stream) continue;
      const st0 = new Date(it.start).getTime();
      const v = u.videos.edges.map(e => e.node).find(n => Math.abs(new Date(n.createdAt).getTime() - st0) < 10 * 60000);
      if (v) { it.status = 'ready'; it.vodId = v.id; it.len = v.lengthSeconds; changed = true; toast(t('VOD ready') + ': ' + it.login); }
    } catch (e) { logE('queue', e); }
  }
  if (changed) { save(); if (ui.tab === 'rec' && ov && ov.classList.contains('on')) renderRec(); }
}
function renderGuide() {
  ui.main.replaceChildren(h('h3', null, t('Guide')));
  GD().forEach(([title, body]) => {
    const s = h('section', { class: 'sec' }, h('h4', null, title), h('hr'));
    const d = h('div'); d.innerHTML = body; s.append(d); ui.main.append(s);
  });
  ui.main.append(h('p', { style: 'opacity:.7;margin-top:14px' }, 'PogLink ' + VER + ' - by Bartopanzer'));
}
function buildReport() {
  const gi = typeof GM_info !== 'undefined' ? GM_info : {};
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const c = db.cfg;
  return ['PogLink ' + VER + ' [' + PLAT + ']',
    'Manager: ' + (gi.scriptHandler || '?') + ' ' + (gi.version || ''),
    'Browser: ' + navigator.userAgent,
    'Language: ' + navigator.language + ' (UI: ' + L() + ')',
    'Page: ' + location.pathname,
    'Settings: chatFmt=' + c.chatFmt + ' mode=' + c.mode + ' theme=' + c.theme + ' p1=' + JSON.stringify(c.p1) + ' p2=' + JSON.stringify(c.p2) + ' login=' + c.useLogin + ' lang=' + c.lang + ' quality=' + c.quality,
    'Support: hls=' + (typeof Hls !== 'undefined' && Hls.isSupported()) + ' pip=' + !!document.pictureInPictureEnabled + ' docPip=' + !!W.documentPictureInPicture + ' savePicker=' + (typeof W.showSaveFilePicker === 'function'),
    'Favorites: ' + favs().length + ' Queue: ' + db.queue.length + ' Jobs: ' + JOBS.length,
    'Recent errors:', ...(LOG.length ? LOG : ['(none)'])].join('\n');
}
function renderReport() {
  const ta = h('textarea', { readonly: '' }); ta.value = buildReport();
  ui.main.replaceChildren(h('h3', null, t('Bug report')),
    h('div', { class: 'small' }, t('Contains version, browser, settings and recent errors. No tokens, cookies or stream links.')),
    h('div', { class: 'row' }, B(t('Copy debug info'), () => { ta.value = buildReport(); copy(ta.value); })),
    h('div', { class: 'card' }, h('div', { class: 'row' }, B(t('Report on GitHub'), () => window.open(REPO + '/issues/new', '_blank')), B(t('Project page'), () => window.open(REPO, '_blank'))), h('div', { class: 'small' }, t('Report note'))), ta);
}
const anchorLabel = () => (PLAT === 'kick' ? t('Next to the Kicks counter (chat bar)') : t('Next to the Drops icon (chat bar)'));
/* ---------- Auto-download of new VODs (favorites) ---------- */
function autoCard(login, p = PLAT) {
  const k = lk(login, p), a0 = db.auto[k] || {};
  const mkc = v => { const x = h('input', { type: 'checkbox' }); x.checked = !!v; return x; };
  const vod = mkc(a0.on), rec = mkc(a0.rec);
  const q = h('select', null, ...[['best', t('Highest (default)')], ['1080p', '1080p'], ['720p', '720p'], ['480p', '480p'], ['360p', '360p'], ['160p', '160p'], ['audio_only', 'audio only']].map(([v, nm]) => h('option', { value: v }, nm)));
  q.value = a0.q || 'best';
  const sv = () => {
    const pr = db.auto[k] || {};
    db.auto[k] = { on: vod.checked, rec: rec.checked, q: q.value, since: vod.checked ? (pr.on ? pr.since : Date.now()) : (pr.since || 0) };
    save(); toast(t('Saved'));
  };
  [vod, rec, q].forEach(x => x.addEventListener('change', sv));
  return h('div', { class: 'card' }, h('b', null, t('Automation')),
    h('div', { class: 'row' }, vod, t('Auto-download new VODs')),
    h('div', { class: 'row' }, rec, t('Auto-record when live')),
    h('div', { class: 'row' }, t('Quality for auto-download'), q),
    h('div', { class: 'small' }, t('Auto-download note')), h('div', { class: 'small' }, t('Auto-record note')));
}
let autoBusy = false, liveBusy = false;
function freshDb(keys) { try { const fr = JSON.parse(GM_getValue('tlt_db', '') || '{}'); keys.forEach(k => { if (fr[k] !== undefined) db[k] = fr[k]; }); } catch (e) {} }
async function autoPoll() {
  if (autoBusy || JOBS.some(isActive)) return;
  autoBusy = true;
  try {
    freshDb(['auto', 'autoDone']);
    for (const login of favs()) {
      const a = db.auto[lk(login)]; if (!a || !a.on) continue;
      let u; try { u = await apiUser(login); } catch (e) { logE('auto', e); continue; }
      if (!u || u.stream) continue;
      const v = u.videos.edges.map(e => e.node).filter(x => x.id && new Date(x.createdAt).getTime() > (a.since || 0) && !db.autoDone.includes(lk(login) + ':' + x.id)).pop();
      if (!v) continue;
      db.autoDone.push(lk(login) + ':' + v.id); db.autoDone = db.autoDone.slice(-300); save();
      toast('Auto: ' + login);
      startDownload(v.title || v.id, login + '_' + v.id, async () => { const vs = await vodVariants(v.id, login); return vs[pickIdx(vs, a.q)].url; }, 0, 1e9, true);
      break;
    }
  } finally { autoBusy = false; }
}
async function autoLivePoll() {
  if (liveBusy) return;
  liveBusy = true;
  try {
    freshDb(['auto', 'autoLive']);
    for (const login of favs()) {
      const a = db.auto[lk(login)]; if (!a || !a.rec) continue;
      let u; try { u = await apiUser(login); } catch (e) { logE('autolive', e); continue; }
      if (!u || !u.stream) continue;
      const key = lk(login) + ':' + (u.stream.createdAt || u.stream.id || 'live');
      if (db.autoLive.includes(key)) continue;
      db.autoLive.push(key); db.autoLive = db.autoLive.slice(-200); save();
      try { const url = await liveUrl(login); play(url, login + ' (live)', { live: true, r: true, m: 0, bg: true, q: a.q, noPause: true }); toast('REC: ' + login); }
      catch (e) { logE('autolive start', e); }
    }
  } finally { liveBusy = false; }
}

/* ---------- Backup and restore ---------- */
function exportObj() { return { app: 'PogLink', v: VER, at: new Date().toISOString(), data: { cfg: db.base, ov: db.ov, sep: db.sep, streamers: db.streamers, kfav: db.kfav, links: db.links, auto: db.auto, dq: db.dq } }; }
function importObj(o) {
  if (!o || o.app !== 'PogLink' || !o.data || typeof o.data.cfg !== 'object') throw new Error(t('Invalid backup file'));
  const d = o.data;
  GM_setValue('tlt_db', JSON.stringify({ cfg: d.cfg, ov: d.ov || {}, sep: d.sep || {}, streamers: d.streamers || [], kfav: d.kfav || [], links: d.links || {}, auto: d.auto || {}, dq: d.dq || [], queue: db.queue, autoDone: db.autoDone, autoLive: db.autoLive, meta: db.meta }));
  db = load(); applyTheme(host); applyPanel(); refreshBrand(); if (inl) inl.innerHTML = logoInner(); place();
}
function autoSnapOnce() {
  if (db.meta.autoSnap) return;
  try { GM_setValue('tlt_auto_first', JSON.stringify(exportObj())); db.meta.autoSnap = true; save(); toast(t('Automatic backup kept (first setup or after reset)')); } catch (e) { logE('autosnap', e); }
}
const LOCAL_NOTE = () => t('Local note');
const SECTS = [['logo', 'Logo position and size'], ['play', 'Play and recording'], ['dl', 'Downloads and folder'], ['chat', 'Chat'], ['account', 'Account and privacy'], ['look', 'Theme']];
const GLOBS = [['panel', 'Panel window'], ['lang', 'Language'], ['backup', 'Backup and reset']];
const SCOPE_NAME = { shared: 'Both platforms (default)', twitch: 'Twitch', kick: 'Kick', global: 'General' };
const mkSel = (opts, val) => { const s = h('select', null, ...opts.map(([v, nm]) => h('option', { value: v }, nm))); s.value = val; return s; };
const mkChk = (val, label) => { const x = h('input', { type: 'checkbox' }); x.checked = !!val; return [x, label]; };
function afterCfg() { recompute(); applyTheme(host); if (inl) inl.innerHTML = logoInner(); refreshBrand(); place(); autoSnapOnce(); }
function saveBtn(fn) { return B(t('Save settings'), () => { fn(); save(); afterCfg(); toast(t('Saved')); }); }

function secLogo(sc, v) {
  const where = pf => mkSel([['drops:right', anchorLabel() + ' (' + t('right of it') + ')'], ['drops:left', anchorLabel() + ' (' + t('left of it') + ')'],
    ['tl', t('Player corner') + ': ' + t('Top-left')], ['tr', t('Player corner') + ': ' + t('Top-right')], ['bl', t('Player corner') + ': ' + t('Bottom-left')], ['br', t('Player corner') + ': ' + t('Bottom-right')]],
    pf.anchor === 'drops' ? 'drops:' + (pf.side || 'right') : (pf.pos || 'tr'));
  const parse = val => (val.startsWith('drops:') ? { anchor: 'drops', side: val.slice(6), pos: 'tr' } : { anchor: 'corner', side: 'right', pos: val });
  const w1 = where(v.p1), w2 = where(v.p2), [on2] = mkChk(v.p2.on);
  const SZ = [['0.5', t('Small') + ' (22 px)'], ['0.67', t('Medium') + ' (26 px)'], ['0.85', t('Large') + ' (30 px)'], ['1.05', t('Extra large') + ' (34 px)']];
  const near = SZ.reduce((b, x) => (Math.abs(+x[0] - (v.iconScale || 0.67)) < Math.abs(+b[0] - (v.iconScale || 0.67)) ? x : b), SZ[1]);
  const sz = mkSel(SZ, near[0]);
  const num = x => h('input', { type: 'number', value: x, style: 'width:70px' });
  const ox = num(v.ox), oy = num(v.oy), size = num(v.size), [ctrl, cl] = mkChk(v.ctrl !== false);
  return [h('div', { class: 'card' }, h('b', null, t('\u2605 Preference 1 (live channel, default)')), h('div', { class: 'row' }, t('Where to show the logo'), w1)),
    h('div', { class: 'card' }, h('b', null, t('\u2606 Preference 2 (VOD pages, optional)')), h('div', { class: 'row' }, on2, t('Use preference 2 on VOD pages (off = always preference 1)')), h('div', { class: 'row' }, t('Where to show the logo'), w2)),
    h('div', { class: 'row' }, ctrl, t('Keep clear of the player controls (bottom corners)')),
    h('div', { class: 'row' }, t('Icon size'), sz), h('div', { class: 'row' }, t('Corner offset'), 'X', ox, 'Y', oy, t('Corner logo size (px)'), size),
    saveBtn(() => scopeSet(sc, { p1: parse(w1.value), p2: { ...parse(w2.value), on: on2.checked }, iconScale: +sz.value, ctrl: ctrl.checked, ox: +ox.value || 0, oy: +oy.value || 0, size: Math.max(20, +size.value || 36) }))];
}
function secPlay(sc, v) {
  const mode = mkSel([['tab', t('New tab')], ['float', t('Floating window (in page)')], ['popup', t('Popup window')]], v.mode);
  const [pz] = mkChk(v.pause), [rc] = mkChk(v.recChat), rm = h('input', { type: 'number', min: '0', value: v.recMins || 0, style: 'width:70px' });
  return [h('div', { class: 'row' }, t('Play opens in'), mode), h('div', { class: 'row' }, pz, t('Pause and mute the site player on Play')),
    h('div', { class: 'row' }, rc, t('Record chat together with the live')), h('div', { class: 'row' }, t('Default minutes for live recording'), rm, h('span', { class: 'small' }, '0 = ' + t('min (empty = until you stop)'))),
    h('div', { class: 'small st' }, t('Rec risk note')),
    saveBtn(() => scopeSet(sc, { mode: mode.value, pause: pz.checked, recChat: rc.checked, recMins: +rm.value || 0 }))];
}
function secDl(sc, v) {
  const q = mkSel([['best', t('Highest (default)')], ['1080p', '1080p'], ['720p', '720p'], ['480p', '480p'], ['360p', '360p'], ['160p', '160p'], ['audio_only', 'audio only']], v.quality);
  const [ask] = mkChk(v.askSave), [dq] = mkChk(v.dqAuto !== false);
  const fname = h('span', { class: 'small' }, DIR ? DIR.name : t('No folder chosen (browser default)'));
  const st = h('span', { class: 'st' });
  return [h('div', { class: 'row' }, t('Default quality'), q), h('div', { class: 'row' }, ask, t('Ask where to save (Chrome/Edge)')),
    h('div', { class: 'small' }, t('Save note')),
    h('div', { class: 'row' }, h('b', null, t('Download folder')), fname,
      B(t('Choose folder'), async () => { try { await chooseDir(); fname.textContent = DIR.name; st.textContent = ''; } catch (e) { if (!e || e.name !== 'AbortError') st.textContent = '\u26A0 ' + e.message; } }),
      B(t('Forget folder'), async () => { await forgetDir(); fname.textContent = t('No folder chosen (browser default)'); }), st),
    h('div', { class: 'small' }, t('Folder note')),
    h('div', { class: 'row' }, dq, t('Start the download queue automatically')),
    saveBtn(() => scopeSet(sc, { quality: q.value, askSave: ask.checked, dqAuto: dq.checked }))];
}
function secChat(sc, v) {
  const cf = mkSel([['txt', 'txt'], ['json', 'json'], ['csv', 'csv']], v.chatFmt);
  return [h('div', { class: 'row' }, t('Chat format'), cf), h('div', { class: 'small' }, t('Chat note')), saveBtn(() => scopeSet(sc, { chatFmt: cf.value }))];
}
function secAccount(sc, v) {
  const AM = [['auto', t('Use my session (automatic)')], ['custom', t('Custom token (paste it)')], ['off', t('No login (anonymous)')]];
  const mkAcc = (label, mode0, tok0) => {
    const m = mkSel(AM, mode0), tk = h('input', { type: 'password', value: tok0 || '', size: '44', placeholder: t('Token'), autocomplete: 'off' });
    const sync = () => { tk.style.display = m.value === 'custom' ? '' : 'none'; }; m.addEventListener('change', sync); sync();
    return { m, tk, el: h('div', { class: 'card' }, h('b', null, label), h('div', { class: 'row' }, t('Login'), m), h('div', { class: 'row' }, tk)) };
  };
  const tw = (sc === 'kick') ? null : mkAcc('Twitch', v.twAuth || 'auto', v.twToken);
  const ki = (sc === 'twitch') ? null : mkAcc('Kick', v.kickAuth || 'auto', v.kickToken);
  return [h('div', { class: 'card' }, h('b', null, t('Privacy')), h('div', { class: 'small' }, LOCAL_NOTE())), h('div', { class: 'small st' }, t('Account note')), tw && tw.el, ki && ki.el,
    saveBtn(() => { const p = {}; if (tw) { p.twAuth = tw.m.value; p.twToken = tw.tk.value.trim(); } if (ki) { p.kickAuth = ki.m.value; p.kickToken = ki.tk.value.trim(); } scopeSet(sc, p); })];
}
function secLook(sc, v) {
  const THEMES = [['oled', t('Matrix OLED')], ['auto', t('Platform default')], ['twitch', t('Twitch')], ['kick', t('Kick')], ['midnight', t('Midnight')], ['light', t('Light')], ['terminal', t('Terminal')], ['amber', t('Amber')], ['slate', t('Slate')], ['custom', t('Custom')]];
  const theme = mkSel(THEMES, v.theme), g = v.glass;
  const col = x => h('input', { type: 'color', value: x });
  const gt = col(g.tt), gm = col(g.mn), gb = col(g.bd);
  const ga = h('input', { type: 'range', min: '20', max: '95', value: g.al }), gl = h('input', { type: 'range', min: '0', max: '30', value: g.bl });
  const gbox = h('div', { class: 'card' }, h('b', null, t('Custom theme (frosted glass)')),
    h('div', { class: 'row' }, h('label', null, t('Titles color') + ' ', gt), h('label', null, t('Menu color') + ' ', gm), h('label', null, t('Text color') + ' ', gb)),
    h('div', { class: 'row' }, h('label', null, t('Transparency (%)') + ' ', ga), h('label', null, t('Blur (px)') + ' ', gl)));
  const note = h('div', { class: 'st' });
  const gcur = () => ({ tt: gt.value, mn: gm.value, bd: gb.value, al: +ga.value, bl: +gl.value });
  const key = () => (theme.value === 'auto' ? PLAT : theme.value);
  const showG = () => { gbox.style.display = theme.value === 'custom' ? '' : 'none'; };
  const preview = () => { showG(); applyTheme(host, themeVars(key(), gcur())); note.textContent = t('Theme preview active: press Apply to keep it, Cancel to go back.'); };
  [theme, gt, gm, gb, ga, gl].forEach(x => x.addEventListener('input', preview)); showG();
  return [h('div', { class: 'row' }, theme, B(t('Preview'), preview),
      B(t('Apply'), () => { scopeSet(sc, { theme: theme.value, glass: gcur() }); afterCfg(); note.textContent = ''; toast(t('Theme applied')); }),
      B(t('Cancel'), () => { theme.value = v.theme; applyTheme(host); note.textContent = ''; showG(); })), note, gbox];
}
function secPanel() {
  const [pin] = mkChk(db.base.pin);
  return [h('div', { class: 'row' }, pin, t('Pin the panel (stays open while you use the page, movable and resizable)')), h('div', { class: 'small' }, t('Panel note')),
    h('div', { class: 'row' }, B(t('Reset panel size and position'), () => { delete db.base.pnl; save(); applyPanel(); toast(t('Saved')); })),
    saveBtn(() => { db.base.pin = pin.checked; applyPanel(); })];
}
function secLang() {
  const lang = mkSel([['auto', t('Auto')], ['en', 'English'], ['it', 'Italiano'], ['ru', '\u0420\u0443\u0441\u0441\u043A\u0438\u0439'], ['de', 'Deutsch'], ['fr', 'Fran\u00E7ais'], ['ko', '\uD55C\uAD6D\uC5B4'], ['es', 'Espa\u00F1ol'], ['pt', 'Portugu\u00EAs'], ['ja', '\u65E5\u672C\u8A9E'], ['zh', '\u4E2D\u6587']], db.base.lang);
  return [h('div', { class: 'row' }, t('Language'), lang), saveBtn(() => { db.base.lang = lang.value; })];
}
function secBackup() {
  const fileIn = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
  fileIn.addEventListener('change', async () => { try { importObj(JSON.parse(await fileIn.files[0].text())); toast(t('Backup restored')); renderCfg(); } catch (e) { logE('import', e); toast(t('Invalid backup file')); } });
  const hasFirst = !!GM_getValue('tlt_auto_first', ''), hasReset = !!GM_getValue('tlt_auto_reset', '');
  const rs = mkSel([...(hasFirst ? [['tlt_auto_first', t('Restore automatic backup') + ' (1)']] : []), ...(hasReset ? [['tlt_auto_reset', t('Restore automatic backup') + ' (reset)']] : [])], hasFirst ? 'tlt_auto_first' : 'tlt_auto_reset');
  return [h('div', { class: 'small' }, t('Backup note')),
    h('div', { class: 'row' }, B(t('Export backup'), () => { saveText(JSON.stringify(exportObj(), null, 1), 'poglink-backup-' + new Date().toISOString().slice(0, 10), 'json', 'application/json'); toast(t('Backup file saved')); }), B(t('Import backup'), () => fileIn.click()), fileIn),
    h('div', { class: 'row' }, (hasFirst || hasReset) ? [rs, B(t('Restore automatic backup'), () => { try { importObj(JSON.parse(GM_getValue(rs.value, ''))); toast(t('Backup restored')); renderCfg(); } catch (e) { logE('restore', e); toast(t('Invalid backup file')); } })] : h('span', { class: 'small' }, t('No automatic backup yet'))),
    h('div', { class: 'row' }, B(t('Reset settings'), () => {
      if (!confirm(t('Reset all settings? Favorites and links are kept.'))) return;
      try { GM_setValue('tlt_auto_reset', JSON.stringify(exportObj())); } catch (e) {}
      db.base = { ...DEF, custom: { ...DEF.custom }, glass: { ...DEF.glass } }; db.ov = { twitch: {}, kick: {} }; db.sep = { twitch: false, kick: false }; db.meta.autoSnap = false;
      save(); afterCfg(); applyPanel(); renderCfg(); toast(t('Settings reset'));
    }))];
}
const SEC_FN = { logo: secLogo, play: secPlay, dl: secDl, chat: secChat, account: secAccount, look: secLook };
function renderCfg() {
  const path = ui.cpath || (ui.cpath = []);
  const go = p => { ui.cpath = p; applyTheme(host); renderCfg(); };
  const crumbs = h('div', { class: 'row' }, B('\u2302 ' + t('Settings'), () => go([])));
  const names = [];
  if (path[0]) { names.push([t(SCOPE_NAME[path[0]]), [path[0]]]); }
  if (path[1]) { const all = [...SECTS, ...GLOBS].find(x => x[0] === path[1]); names.push([t(all ? all[1] : path[1]), path]); }
  names.forEach(([nm, p]) => { crumbs.append('\u203A'); crumbs.append(B(nm, () => go(p))); });
  if (path.length) crumbs.append(B('\u2190 ' + t('Back'), () => go(path.slice(0, -1))));
  const out = [h('h3', null, t('Settings')), crumbs];
  if (!path.length) {
    out.push(h('div', { class: 'card' }, h('b', null, t('Privacy')), h('div', { class: 'small' }, LOCAL_NOTE())));
    [['shared', t('Both platforms (default)'), t('Both note')], ['twitch', 'Twitch', db.sep.twitch ? t('Separate on') : t('Separate off')], ['kick', 'Kick', db.sep.kick ? t('Separate on') : t('Separate off')], ['global', t('General'), t('Panel window') + ', ' + t('Language') + ', ' + t('Backup and reset')]]
      .forEach(([id, nm, sub]) => out.push(h('div', { class: 'card' }, h('div', { class: 'row' }, (id === 'twitch' || id === 'kick') ? picon(id, 26) : null, B('\u25B8 ' + nm, () => go([id])), h('span', { class: 'small' }, sub)))));
  } else if (path.length === 1) {
    const sc = path[0];
    if (sc === 'global') GLOBS.forEach(([id, nm]) => out.push(h('div', { class: 'card' }, B('\u25B8 ' + t(nm), () => go([sc, id])))));
    else {
      if (sc !== 'shared') {
        const [sp] = mkChk(db.sep[sc]);
        sp.addEventListener('change', () => { db.sep[sc] = sp.checked; recompute(); save(); afterCfg(); renderCfg(); });
        out.push(h('div', { class: 'card' }, h('div', { class: 'row' }, sp, t('Use separate settings for %s').replace('%s', sc === 'kick' ? 'Kick' : 'Twitch')), h('div', { class: 'small' }, t('Separate note'))));
      }
      if (sc === 'shared' || db.sep[sc]) SECTS.forEach(([id, nm]) => out.push(h('div', { class: 'card' }, B('\u25B8 ' + t(nm), () => go([sc, id])))));
      else out.push(h('div', { class: 'small' }, t('Follows "Both platforms (default)"')));
    }
  } else {
    const [sc, id] = path;
    if (sc === 'global') out.push(...({ panel: secPanel, lang: secLang, backup: secBackup }[id] || (() => []))());
    else out.push(...SEC_FN[id](sc, scopeView(sc)));
  }
  ui.main.replaceChildren(...out);
}

/* ---------- Logo placement ---------- */
let inl = null;
const INL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="105 105 870 870"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00E5FF"/><stop offset=".5" stop-color="#B400FF"/><stop offset="1" stop-color="#FF8A00"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M907 172H172V810H357V907H455L550 810H907Z" fill="#fff" stroke="#351F65" stroke-width="86" stroke-linejoin="round"/><rect x="250" y="290" width="240.0" height="130" rx="45.5" fill="url(#g)" stroke="#351F65" stroke-width="14"/><polygon points="286.0,400.5 334.0,303.0 370.0,303.0 322.0,400.5" fill="url(#s)" opacity=".8"/><rect x="550.0" y="290" width="240.0" height="130" rx="45.5" fill="url(#g)" stroke="#351F65" stroke-width="14"/><polygon points="586.0,400.5 634.0,303.0 670.0,303.0 622.0,400.5" fill="url(#s)" opacity=".8"/><rect x="484.0" y="313.4" width="72" height="16" fill="#351F65"/><rect x="200" y="303.0" width="56" height="16" fill="#351F65"/><rect x="784" y="303.0" width="56" height="16" fill="#351F65"/><rect x="180" y="303.0" width="80" height="20" rx="6" fill="#351F65"/><rect x="780" y="303.0" width="80" height="20" rx="6" fill="#351F65"/><clipPath id="c520"><path d="M305.0 510 Q520 585.25 735.0 510 Q563.0 763.27 498.5 743.2750000000001 Q369.5 696.62 305.0 510Z"/></clipPath><path d="M305.0 510 Q520 585.25 735.0 510 Q563.0 763.27 498.5 743.2750000000001 Q369.5 696.62 305.0 510Z" fill="#E2002B" stroke="#E2002B" stroke-width="18" stroke-linejoin="round"/><g clip-path="url(#c520)"><rect x="308.0" y="500" width="65.66666666666667" height="119.97000000000001" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="308.0" y="619.306" width="65.66666666666667" height="93.31" rx="8" fill="#F5C518" stroke="#E2002B" stroke-width="5"/><rect x="379.6666666666667" y="500" width="65.66666666666667" height="119.97000000000001" rx="8" fill="#F5C518" stroke="#E2002B" stroke-width="5"/><rect x="379.6666666666667" y="619.306" width="65.66666666666667" height="93.31" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="451.33333333333337" y="500" width="65.66666666666667" height="119.97000000000001" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="451.33333333333337" y="619.306" width="65.66666666666667" height="93.31" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="523.0" y="500" width="65.66666666666667" height="119.97000000000001" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="523.0" y="619.306" width="65.66666666666667" height="93.31" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="594.6666666666667" y="500" width="65.66666666666667" height="119.97000000000001" rx="8" fill="#F5C518" stroke="#E2002B" stroke-width="5"/><rect x="594.6666666666667" y="619.306" width="65.66666666666667" height="93.31" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="666.3333333333334" y="500" width="65.66666666666667" height="119.97000000000001" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/><rect x="666.3333333333334" y="619.306" width="65.66666666666667" height="93.31" rx="8" fill="#fff" stroke="#E2002B" stroke-width="5"/></g><path d="M555.8333333333334 486.655 l16 54 l54 16 l-54 16 l-16 54 l-16 -54 l-54 -16 l54 -16z" fill="#fff" stroke="#E2002B" stroke-width="4"/><path d="M281.0 476 Q313.0 504 285.0 540" fill="none" stroke="#E2002B" stroke-width="16" stroke-linecap="round"/><path d="M759.0 476 Q727.0 504 755.0 540" fill="none" stroke="#E2002B" stroke-width="16" stroke-linecap="round"/></svg>`;
const KICK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00E5FF"/><stop offset=".5" stop-color="#B400FF"/><stop offset="1" stop-color="#FF8A00"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g fill="#53FC18"><rect x="180" y="120" width="190" height="760"/><polygon points="370,520 640,120 880,120 590,540"/><polygon points="430,580 620,500 880,880 640,880"/></g><rect x="200" y="260" width="270.0" height="170" rx="59.49999999999999" fill="url(#g)" stroke="#fff" stroke-width="14"/><polygon points="240.5,404.5 294.5,277.0 335.0,277.0 281.0,404.5" fill="url(#s)" opacity=".8"/><rect x="530.0" y="260" width="270.0" height="170" rx="59.49999999999999" fill="url(#g)" stroke="#fff" stroke-width="14"/><polygon points="570.5,404.5 624.5,277.0 665.0,277.0 611.0,404.5" fill="url(#s)" opacity=".8"/><rect x="464.0" y="290.6" width="72" height="16" fill="#fff"/><rect x="150" y="277.0" width="56" height="16" fill="#fff"/><rect x="794" y="277.0" width="56" height="16" fill="#fff"/><rect x="110" y="277.0" width="100" height="20" rx="6" fill="#fff"/><rect x="790" y="277.0" width="100" height="20" rx="6" fill="#fff"/><clipPath id="c500"><path d="M310.0 560 Q500 626.5 690.0 520 Q538.0 783.8199999999999 481.0 766.15 Q367.0 724.92 310.0 560Z"/></clipPath><path d="M310.0 560 Q500 626.5 690.0 520 Q538.0 783.8199999999999 481.0 766.15 Q367.0 724.92 310.0 560Z" fill="#111" stroke="#111" stroke-width="18" stroke-linejoin="round"/><g clip-path="url(#c500)"><rect x="313.0" y="550" width="70.0" height="106.02" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="313.0" y="656.596" width="70.0" height="82.46" rx="8" fill="#F5C518" stroke="#111" stroke-width="5"/><rect x="389.0" y="550" width="70.0" height="106.02" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="389.0" y="656.596" width="70.0" height="82.46" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="465.0" y="550" width="70.0" height="106.02" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="465.0" y="656.596" width="70.0" height="82.46" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="541.0" y="550" width="70.0" height="106.02" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="541.0" y="656.596" width="70.0" height="82.46" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="617.0" y="550" width="70.0" height="106.02" rx="8" fill="#fff" stroke="#111" stroke-width="5"/><rect x="617.0" y="656.596" width="70.0" height="82.46" rx="8" fill="#fff" stroke="#111" stroke-width="5"/></g><path d="M652.0 531.23 l16 54 l54 16 l-54 16 l-16 54 l-16 -54 l-54 -16 l54 -16z" fill="#fff" stroke="#111" stroke-width="4"/><path d="M286.0 526 Q318.0 554 290.0 590" fill="none" stroke="#111" stroke-width="16" stroke-linecap="round"/><path d="M714.0 486 Q682.0 514 710.0 550" fill="none" stroke="#111" stroke-width="16" stroke-linecap="round"/></svg>`;
const svgImg = sv => '<img alt="" style="width:100%;height:100%;object-fit:contain;display:block" src="data:image/svg+xml,' + encodeURIComponent(sv) + '">';
const builtinLogo = () => svgImg(PLAT === 'kick' ? KICK_SVG : INL_SVG);
function logoInner() { return builtinLogo(); }
let brandEl = null, boxEl = null;
function refreshBrand() { if (brandEl) brandEl.innerHTML = '<img class="pg" alt="" src="' + PEEPO + '"><b>PogLink ' + VER + '</b>'; }
let kCache = null, kAt = 0;
function findKicks() {
  if (kCache && kCache.isConnected) return kCache;
  if (Date.now() - kAt < 1500) return null;
  kAt = Date.now();
  const okRect = (e, minL, minT) => { const r = e.getBoundingClientRect(); return r.width > 8 && r.width < 140 && r.height > 8 && r.height < 70 && r.left > window.innerWidth * minL && r.top > window.innerHeight * minT; };
  let c = [...document.querySelectorAll('[aria-label*="kicks" i],[data-testid*="kicks" i],[title*="kicks" i]')].filter(e => e !== inl && okRect(e, 0.5, 0.4));
  if (!c.length) {
    const num = /^\s*\d[\d.,]*\s*[KkMm]?\s*$/, seen = new Set();
    for (let x = 0.6; x < 0.99; x += 0.04) for (let y = 0.6; y < 0.99; y += 0.04) {
      for (const e of document.elementsFromPoint(window.innerWidth * x, window.innerHeight * y)) {
        if (seen.has(e) || e === host) continue; seen.add(e);
        if (e.children.length <= 3 && num.test(e.textContent || '') && e.querySelector('svg') && okRect(e, 0.5, 0.5)) c.push(e);
      }
    }
  }
  c = c.filter(e => !(inl && e.contains(inl)));
  c.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
  kCache = c[0] || null;
  return kCache;
}
function findDrops() {
  const sel = '[data-a-target*="drops" i],[data-test-selector*="drops" i],[aria-label*="drops" i],[aria-label*="drop" i]';
  const c = [...document.querySelectorAll(sel)].filter(e => {
    if (e === inl) return false;
    const r = e.getBoundingClientRect();
    return r.width > 8 && r.width < 90 && r.height > 8 && r.height < 90;
  });
  return c.find(e => e.closest('.chat-room, [data-test-selector="chat-room-component-layout"], .stream-chat, aside')) || c[0] || null;
}
const ICON_PX = v => (v <= 0.5 ? 22 : v <= 0.67 ? 26 : v <= 0.85 ? 30 : 34);
function ensureInline(a, pf) {
  let tg = a.closest('button') || a;
  for (let i = 0; i < 5; i++) {
    const pe = tg.parentElement;
    if (!pe || pe === document.body) break;
    const cs = getComputedStyle(pe);
    const row = cs.display.indexOf('flex') >= 0 && cs.flexDirection.indexOf('row') === 0;
    if (row && pe.children.length > 1) break;
    if (pe.getBoundingClientRect().width > 700) break;
    tg = pe;
  }
  const r = tg.getBoundingClientRect();
  const s = ICON_PX(db.cfg.iconScale);
  if (!inl) {
    inl = document.createElement('button');
    inl.id = 'tlt-inline'; inl.title = 'PogLink'; inl.innerHTML = logoInner();
    inl.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openPanel(); });
  }
  inl.style.cssText = 'width:' + s + 'px;height:' + s + 'px;min-width:' + s + 'px;border:0;padding:0;margin:0 4px;border-radius:4px;background:' +
    'none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:none;vertical-align:middle;opacity:.9';
  const left = pf.side === 'left';
  const ok = inl.parentNode === tg.parentNode && (left ? inl.nextSibling === tg : inl.previousSibling === tg);
  if (!ok) tg.parentNode.insertBefore(inl, left ? tg : tg.nextSibling);
}
function removeInline() { if (inl && inl.parentNode) inl.remove(); }
function place() {
  if (!host) return;
  const fs = document.fullscreenElement;
  const par = fs || document.body;
  if (par && host.parentNode !== par) par.appendChild(host);
  const pf = (routeVod() && db.cfg.p2 && db.cfg.p2.on) ? db.cfg.p2 : db.cfg.p1;
  if (pf.anchor === 'drops') {
    const d = PLAT === 'kick' ? findKicks() : findDrops();
    if (d) { logo.style.display = 'none'; ensureInline(d, pf); return; }
  }
  removeInline();
  const c = db.cfg, s = c.size;
  const a = $('[data-a-target="video-player"]') || $('.video-player') || $('.persistent-player') || ($('video') || {}).parentElement;
  const r = a && a.getBoundingClientRect();
  logo.style.width = logo.style.height = s + 'px';
  if (!r || r.width < 200 || r.height < 120) {
    if (routeChannel() || routeVod()) {
      logo.style.display = 'block';
      logo.style.left = (pf.pos[1] === 'l' ? 12 : window.innerWidth - s - 12) + 'px';
      logo.style.top = (pf.pos[0] === 't' ? 70 : window.innerHeight - s - 12 - (c.ctrl !== false ? 56 : 0)) + 'px';
    } else logo.style.display = 'none';
    return;
  }
  logo.style.display = 'block';
  logo.style.left = (pf.pos[1] === 'l' ? r.left + c.ox : r.right - s - c.ox) + 'px';
  logo.style.top = (pf.pos[0] === 't' ? r.top + c.oy : r.bottom - s - c.oy - (c.ctrl !== false ? 56 : 0)) + 'px';
}
function init() {
  host = document.createElement('div');
  host.style.cssText = 'position:fixed;top:0;left:0;z-index:2147483647';
  applyTheme(host);
  if (PLAT === 'kick') { host.style.setProperty('--pa', '#53FC18'); host.style.setProperty('--ps', '#0b0e0f'); host.style.setProperty('--pt', '#000'); }
  else { host.style.setProperty('--pa', '#351F65'); host.style.setProperty('--ps', '#E2002B'); host.style.setProperty('--pt', '#fff'); }
  sh = host.attachShadow({ mode: 'open' });
  sh.innerHTML = '<style>' + CSS + '</style><button id="logo" title="PogLink"><svg viewBox="0 0 36 36" width="100%" height="100%"><path d="M13 9l14 9-14 9z" fill="#fff"/></svg></button>' +
    '<div id="ov"><div id="box"><div id="drag"></div><button id="xbtn" title="Close">✕</button><div id="tabs"></div><div id="main"></div><div id="brand"></div></div></div><div id="toast"></div>';
  logo = sh.getElementById('logo'); ov = sh.getElementById('ov'); tEl = sh.getElementById('toast');
  ui.tabs = sh.getElementById('tabs'); ui.main = sh.getElementById('main');
  brandEl = sh.getElementById('brand'); boxEl = sh.getElementById('box'); wirePanel(); logo.innerHTML = logoInner(); refreshBrand();
  logo.addEventListener('click', openPanel);
  ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('on'); });
  document.body.appendChild(host);
  buildDock(); loadDir();
  try { GM_registerMenuCommand('PogLink', openPanel); } catch (e) {}
  setInterval(place, 500); setInterval(updateDock, 500); setInterval(pollQueue, 60000); setTimeout(pollQueue, 8000);
  setInterval(autoPoll, 300000); setTimeout(autoPoll, 25000);
  setInterval(autoLivePoll, 60000); setTimeout(autoLivePoll, 15000); setInterval(dqTick, 6000); setTimeout(dqTick, 5000);
  window.addEventListener('resize', place);
  window.addEventListener('beforeunload', e => { if (JOBS.some(isActive)) { e.preventDefault(); e.returnValue = ''; } });
  place();
}

/* ---------- Entry point ---------- */
const hm = location.hash.match(/^#tlt=(.+)$/);
if (hm) {
  try {
    const p = JSON.parse(decodeURIComponent(escape(atob(hm[1]))));
    window.stop();
    document.open();
    document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(p.t) +
      '</title><style>html,body{margin:0;height:100%;background:#000}</style></head><body></body></html>');
    document.close();
    const sEl = document.createElement('style'); sEl.textContent = CSS; document.head.appendChild(sEl);
    applyTheme(document.documentElement);
    const ic = document.createElement('link'); ic.rel = 'icon';
    ic.href = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'><rect width='36' height='36' rx='8' fill='" + themeVars().ac + "'/><path d='M13 9l14 9-14 9z' fill='white'/></svg>");
    document.head.appendChild(ic);
    const root = h('div', { class: 'pl' }); document.body.appendChild(root);
    playerUI(root, p.u, p.t, { live: p.l, r: p.r, m: p.m, bg: p.b, q: p.q });
    return;
  } catch (e) { /* fall through */ }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
