// Roda dentro do programa: abre, confere o que depende do Windows e usa a atualização como uma pessoa
const fs = require('fs'); const path = require('path'); const esp = (ms) => new Promise((r) => setTimeout(r, ms)); const D = process.env.TESTE_DIR; const log = (x) => fs.appendFileSync(path.join(D, 'log.txt'), x + '\n')
module.exports = async (a) => {
  const modo = fs.readFileSync(path.join(D, 'modo'), 'utf8').trim(); const pasta = path.dirname(process.execPath); const velha = fs.existsSync(path.join(process.resourcesPath, 'sou-a-velha.txt')); log(`ABRIU ${velha ? 'velha' : 'nova'}`)
  const w = a.planejar.webContents; const js = (s) => w.executeJavaScript(s)
  try {
    await esp(6000); const ja = path.join(D, 'ja'); if (fs.existsSync(ja)) { await esp(12000); log('LIMPO ' + !fs.existsSync(path.join(process.env.OVERLAY_DADOS, 'atualizacao'))); log(`FINAL ${velha ? 'velha' : 'nova'} liga=${a.dados().perfil().liga} anterior=${fs.existsSync(path.join(pasta, '_anterior'))} meu=${fs.existsSync(path.join(pasta, 'meu.txt'))}`); log('AVISO ' + await js("(document.querySelector('.atu') || { innerText: '' }).innerText.replace(/\\n+/g, ' | ')")); log('SAIR'); a.app.quit(); return }
    fs.writeFileSync(ja, ''); const J = require(path.join(process.resourcesPath, 'app.asar', 'lib', 'jogo.js')); log('WINDOWS ' + (J.erro() || 'ok'))
    if (modo === 'teclas') { // a cópia do Ctrl+D: C apertado até chegar, solto no fim, nada de Alt. Só aperta com a janela do programa na frente
      const { clipboard, app } = require('electron'); a.planejar.show(); a.planejar.moveTop(); app.focus({ steal: true }); a.planejar.focus(); await esp(1500); const titulo = J.tituloNaFrente(); log('NA FRENTE ' + titulo)
      if (titulo !== a.planejar.getTitle()) { log('SEM FOCO'); a.app.quit(); return }
      a.M.liga('Standard'); await js("document.getElementById('dlg').close()"); await esp(800); await clipboard.writeText(''); await js("(() => { const i = document.createElement('textarea'); i.value = 'copiou de verdade'; document.body.appendChild(i); i.focus(); i.select(); window.__t = []; for (const t of ['keydown', 'keyup', 'copy']) document.addEventListener(t, (e) => window.__t.push(t + (e.key ? ':' + e.key + (e.ctrlKey ? '+ctrl' : '') + (e.altKey ? '+alt' : '') : '')), true) })()"); w.focus(); await esp(400); log('ANTES ' + await js("document.hasFocus() + ' ' + document.activeElement.tagName + ' ' + getSelection().toString().length"))
      const st = () => [J.apertada(0x43), J.apertada(0x11), J.apertada(0x12)]; const s = J.apertarCopia(false); await esp(80); const d = st(); s(); await esp(80); const f = st(); let txt = await clipboard.readText(); for (let i = 0; i < 20 && !txt; i++) { await esp(50); txt = await clipboard.readText() } log('VIU ' + await js('window.__t.join()')); J.apertarCopia(false); await esp(600); const semSoltar = st()
      log('TECLAS ' + JSON.stringify([d, f, semSoltar]) + ' ' + txt); a.app.quit(); return
    }
    a.M.liga('Standard'); await esp(300)
    a.motor.ligar(); await esp(12000); log('MOTOR ' + (a.motor.f && a.motor.f.exitCode == null ? 'aberto' : 'fechado')) // o motor aberto segura arquivos da pasta: é o caso difícil
    const texto = () => js("(document.querySelector('.atu') || { innerText: '' }).innerText.replace(/\\n+/g, ' | ')"); for (let i = 0; i < 60 && !await texto(); i++) await esp(500); log('FAIXA ' + await texto())
    await js("document.querySelector('[data-a=atuBaixa]').click()"); if (modo === 'fechar') { await esp(150); a.M.atFechar(); log('SÓ AO FECHAR') } for (let i = 0; i < 360 && !/ pronta/.test(await texto()); i++) { await esp(500); if (await js("!!document.querySelector('.atu .nao')")) break } log('DEPOIS ' + await texto())
    if (!/ pronta/.test(await texto())) { a.app.exit(1); return }
    if (modo === 'fechar') { await esp(4000); log('NÃO REABRIU SOZINHO'); a.app.quit() } // nos outros modos, o programa fecha e reabre sem mais nenhum clique (0.54)
  } catch (e) { log('ERRO ' + e.stack); a.app.exit(1) }
}
