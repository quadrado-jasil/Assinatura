# Gerador de Assinaturas JASIL

Página: https://quadrado-jasil.github.io/Assinatura/

Cada pessoa escolhe a empresa (Industrial, Commercial ou Group), preenche nome, departamento, e-mail e contacto (opcional), carrega em **Copiar assinatura** e cola nas assinaturas do Outlook.

## Mudar imagens para toda a equipa

- **Mesmo nome:** substitua o ficheiro no repositório (ex.: `industrial.jpg`) por um novo com o mesmo nome.
- **Outro nome / outra empresa:** altere `config.js` (`logo`, `banner`, `cor`, `tagline`).
- **Sem banner:** em `config.js`, ponha `banner: null`.

A altura das imagens é calculada automaticamente; a largura está em `config.js` (`larguraLogo`, `larguraBanner`).

> No Outlook na Web/novo Outlook as imagens são carregadas a partir do repositório. O Outlook clássico guarda uma cópia, por isso quem o usa deve gerar e colar a assinatura outra vez quando o banner mudar.
