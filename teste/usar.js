// Roda dentro do programa: abre, confere o que depende do Windows e usa a atualização como uma pessoa
const fs = require('fs'); const path = require('path'); const esp = (ms) => new Promise((r) => setTimeout(r, ms)); const D = process.env.TESTE_DIR; const log = (x) => fs.appendFileSync(path.join(D, 'log.txt'), x + '\n')
module.exports = async (a) => {
  const modo = fs.readFileSync(path.join(D, 'modo'), 'utf8').trim(); const pasta = path.dirname(process.execPath); const velha = fs.existsSync(path.join(process.resourcesPath, 'sou-a-velha.txt')); log(`ABRIU ${velha ? 'velha' : 'nova'}`)
  const w = a.planejar.webContents; const js = (s) => w.executeJavaScript(s)
  try {
    await esp(6000); const ja = path.join(D, 'ja'); if (fs.existsSync(ja)) { log(`FINAL ${velha ? 'velha' : 'nova'} liga=${a.dados().perfil().liga} anterior=${fs.existsSync(path.join(pasta, '_anterior'))} meu=${fs.existsSync(path.join(pasta, 'meu.txt'))}`); log('SAIR'); a.app.quit(); return }
    fs.writeFileSync(ja, ''); const J = require(path.join(process.resourcesPath, 'app.asar', 'lib', 'jogo.js')); log('WINDOWS ' + (J.erro() || 'ok'))
    if (modo === 'teclas') { // as teclas da cópia: C apertado e solto, e nada de Alt
const C = () => J.apertada(0x43); const alt = () => J.apertada(0x12); const s = J.apertarCopia(false); await esp(80); const d = [C(), J.apertada(0x11), alt()]; s(); await esp(80); const f = [C(), J.apertada(0x11), alt()]; const s2 = J.apertarCopia(false); await esp(600); s2(); log('TECLAS ' + JSON.stringify([d, f, [C(), J.apertada(0x11), alt()]]))
      a.app.quit(); return
    }
    a.M.liga('Standard'); await esp(300)
    a.motor.ligar(); await esp(12000); log('MOTOR ' + (a.motor.f && a.motor.f.exitCode == null ? 'aberto' : 'fechado')) // o motor aberto segura arquivos da pasta: é o caso difícil
    const texto = () => js("(document.querySelector('.atu') || { innerText: '' }).innerText.replace(/\\n+/g, ' | ')"); for (let i = 0; i < 60 && !await texto(); i++) await esp(500); log('FAIXA ' + await texto())
    await js("document.querySelector('[data-a=atuBaixa]').click()"); for (let i = 0; i < 360 && !/ pronta/.test(await texto()); i++) { await esp(500); if (await js("!!document.querySelector('.atu .nao')")) break } log('DEPOIS ' + await texto())
    if (!/ pronta/.test(await texto())) { a.app.exit(1); return }
    if (modo === 'fechar') { await js("document.querySelector('[data-a=atuFechar]').click()"); await esp(500); a.app.quit() } else await js("document.querySelector('[data-a=atuReabre]').click()")
  } catch (e) { log('ERRO ' + e.stack); a.app.exit(1) }
}
