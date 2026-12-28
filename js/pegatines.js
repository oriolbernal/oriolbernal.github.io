// Pegatines del portàtil de index.html. Edita aquesta llista per canviar-les.
// La pàgina les barreja i les amuntega fins a tapar tota la tapa. Cada pegatina
// surt un sol cop: si en treus moltes, potser es veurà alumini.
//
// Pegatina d'imatge:
//   src   ruta de la imatge (SVG, PNG o WebP amb fons transparent).
//         Posa les teves a img/pegatines/ i escriu aquí la ruta.
//   w     amplada, en % de l'amplada de la tapa (13 ≈ un logo mitjà).
//   cut   false si la imatge ja és una pegatina retallada amb la vora blanca;
//         si no, la pàgina dibuixa la vora seguint el contorn.
//
// Pegatina de text:
//   text  el text (accepta <br> per partir línies).
//   style lletra: 'bang' (còmic), 'shri' (retro), 'arch' (pal sec), 'mono' (codi), 'play' (cursiva)
//         més forma opcional: 'blk' (rectangle), 'round' (cercle), 'key' (tecla), 'tape' (cinta).
//   fs    mida de la lletra, en % de l'amplada de la tapa.
//   c, bg color del text i del fons.
//   icon  imatge petita davant del text.
//
// Per a totes:
//   t     nom (el llegeixen els lectors de pantalla).
//   foil  true → hologràfica, brilla quan inclines el portàtil.
window.PEGATINES = [
  // Tecnologies
  { src: 'assets/logos/react.svg', w: 13, t: 'React' },
  { src: 'assets/logos/typescript.svg', w: 11.5, t: 'TypeScript' },
  { src: 'assets/logos/javascript.svg', w: 11.5, t: 'JavaScript' },
  { src: 'assets/logos/html5.svg', w: 13, t: 'HTML5' },
  { src: 'assets/logos/python.svg', w: 13, t: 'Python' },
  { src: 'assets/logos/flutter.svg', w: 13, t: 'Flutter' },
  { src: 'assets/logos/dart.svg', w: 13, t: 'Dart' },
  { src: 'assets/logos/docker.svg', w: 16, t: 'Docker' },
  { src: 'assets/logos/postgresql.svg', w: 13, t: 'PostgreSQL' },
  { src: 'assets/logos/supabase.svg', w: 13, t: 'Supabase' },
  { src: 'assets/logos/vercel.svg', w: 11, t: 'Vercel' },
  { src: 'assets/logos/git.svg', w: 13, t: 'Git' },
  { src: 'assets/logos/github.svg', w: 13, t: 'GitHub' },
  { src: 'assets/logos/java.svg', w: 13, t: 'Java' },

  // Eines d'operacions (feina)
  { src: 'assets/logos/dynatrace.svg', w: 15, t: 'Dynatrace' },
  { src: 'assets/logos/grafana.svg', w: 13, t: 'Grafana' },
  { src: 'assets/logos/elasticsearch.svg', w: 13, t: 'Elasticsearch' },
  { src: 'assets/logos/prometheus.svg', w: 13, t: 'Prometheus' },
  { src: 'assets/logos/kubernetes.svg', w: 13, t: 'Kubernetes' },
  { src: 'assets/logos/terraform.svg', w: 12, t: 'Terraform' },
  { src: 'assets/logos/amazonwebservices.svg', w: 15, t: 'AWS' },
  { src: 'assets/logos/jenkins.svg', w: 12, t: 'Jenkins' },
  { src: 'assets/logos/linux.svg', w: 12, t: 'Linux' },
  { src: 'assets/logos/spring.svg', w: 12, t: 'Spring' },
  { src: 'assets/logos/oracle.svg', w: 13, t: 'Oracle' },
  { src: 'assets/logos/mongodb.svg', w: 12, t: 'MongoDB' },
  { src: 'assets/logos/nginx.svg', w: 13, t: 'Nginx' },

  // Més tecnologies i eines
  { src: 'assets/logos/jira.svg', w: 12, t: 'Jira' },
  { src: 'assets/logos/microsoft.svg', w: 11, t: 'Microsoft' },
  { src: 'assets/logos/letsencrypt.svg', w: 12, t: 'Let’s Encrypt' },
  { src: 'assets/logos/php.svg', w: 14, t: 'PHP' },
  { src: 'assets/logos/rust.svg', w: 12, t: 'Rust' },
  { src: 'assets/logos/azure.svg', w: 12, t: 'Azure' },
  { src: 'assets/logos/nextjs.svg', w: 12, t: 'Next.js' },
  { src: 'assets/logos/slack.svg', w: 12, t: 'Slack' },
  { src: 'assets/logos/vscode.svg', w: 12, t: 'VS Code' },
  { src: 'assets/logos/intellij.svg', w: 12, t: 'IntelliJ IDEA' },
  { src: 'assets/logos/gradle.svg', w: 13, t: 'Gradle' },
  { src: 'assets/logos/maven.svg', w: 15, t: 'Maven' },
  { src: 'assets/logos/apple.svg', w: 11, t: 'Apple' },
  { src: 'assets/logos/notion.svg', w: 11, t: 'Notion' },
  { src: 'assets/logos/discord.svg', w: 12, t: 'Discord' },
  { src: 'assets/logos/android.svg', w: 12, t: 'Android' },
  { src: 'assets/logos/ruby.svg', w: 12, t: 'Ruby' },
  { src: 'assets/logos/stackoverflow.svg', w: 12, t: 'Stack Overflow' },
  { src: 'assets/logos/claude.svg', w: 12, t: 'Claude Code' },
  { src: 'assets/logos/ollama.svg', w: 11, t: 'Ollama' },
  { src: 'assets/logos/obsidian.svg', w: 11, t: 'Obsidian' },
  { src: 'assets/logos/scala.svg', w: 11, t: 'Scala' },
  { src: 'assets/logos/matlab.svg', w: 12, t: 'MATLAB' },
  { src: 'assets/logos/nodejs.svg', w: 13, t: 'Node.js' },
  { src: 'assets/logos/tensorflow.svg', w: 12, t: 'TensorFlow' },
  { src: 'assets/logos/keras.svg', w: 11, t: 'Keras' },
  { src: 'assets/logos/angular.svg', w: 12, t: 'Angular' },
  { src: 'assets/logos/bootstrap.svg', w: 12, t: 'Bootstrap' },
  { src: 'assets/logos/dino.svg', w: 13, t: 'Offline dinosaur' },
  { src: 'assets/logos/gpt.svg', w: 11, t: 'GPT' },

  // Acudits de guàrdia
  { text: 'IT’S ALWAYS<br>DNS', style: 'bang blk', c: '#08131d', bg: '#ffc857', fs: 4, t: 'It’s always DNS' },
  { text: 'DON’T TOUCH<br>PROD', style: 'bang blk', c: '#fff4e0', bg: '#c8452a', fs: 4, t: 'Don’t touch prod' },
  { text: 'No deploys<br>on Fridays!', style: 'shri', c: '#c8452a', fs: 3.3, t: 'No deploys on Fridays' },
  { text: 'Works on<br>my machine', style: 'shri blk', c: '#fff4e0', bg: '#12445a', fs: 3, t: 'Works on my machine' },
  { text: '200 OK', style: 'arch blk', c: '#fff4e0', bg: '#19a39a', fs: 4, foil: true, t: '200 OK' },
  { text: 'SELECT *<br>FROM coffee;', style: 'mono blk', c: '#ffc857', bg: '#08131d', fs: 2.8, t: 'SELECT * FROM coffee;' },
  { text: 'I’ll look<br>into it', style: 'shri', c: '#2f6fe4', fs: 3.6, t: 'I’ll look into it' },
  { text: '24×7', style: 'arch blk', c: '#ffc857', bg: '#7a2f45', fs: 4.6, foil: true, t: '24×7' },
  { text: 'RCA or it<br>didn’t happen', style: 'bang', c: '#ff7a3d', fs: 3.9, t: 'RCA or it didn’t happen' },
  { text: 'Ctrl+Z', style: 'arch blk key', c: '#08131d', bg: '#fff4e0', fs: 3.5, t: 'Ctrl+Z' },
  { text: 'esc', style: 'arch blk key', c: '#08131d', bg: '#e8edf0', fs: 3.8, t: 'esc' },
  { text: 'ESCALATING<br>TO L2', style: 'bang blk', c: '#fff', bg: '#2f6fe4', fs: 3.9, t: 'Escalating to L2' },
  { text: 'Tried turning it<br>off and on?', style: 'shri', c: '#19a39a', fs: 3.6, t: 'Tried turning it off and on?' },
  { text: 'P1', style: 'arch blk round', c: '#fff', bg: '#c8452a', fs: 4.9, foil: true, t: 'P1' },
  { text: 'TICKET<br>CLOSED', style: 'bang blk', c: '#08131d', bg: '#19e3c5', fs: 3.8, t: 'Ticket closed' },
  { text: 'sudo make me<br>a coffee', style: 'mono blk', c: '#19e3c5', bg: '#08131d', fs: 2.8, t: 'sudo make me a coffee' },
  { text: 'There’s no place<br>like 127.0.0.1', style: 'mono blk', c: '#08131d', bg: '#fff4e0', fs: 2.5, t: 'There’s no place like 127.0.0.1' },
  { text: 'ON CALL', style: 'bang blk tape', c: '#08131d', fs: 3.8, t: 'On call' },
  { text: 'Ping?<br>Pong.', style: 'shri', c: '#ff4f9a', fs: 3.5, t: 'Ping? Pong.' },
  { text: '404', style: 'arch blk', c: '#ffc857', bg: '#08131d', fs: 4.9, t: '404' },
  { text: 'It works.<br>Don’t touch it.', style: 'bang blk', c: '#fff4e0', bg: '#7a2f45', fs: 3.5, t: 'It works. Don’t touch it.' },
  { text: 'Probably<br>the cache', style: 'shri blk', c: '#2f6fe4', bg: '#fff4e0', fs: 2.9, t: 'Probably the cache' },

  // Exemple d'una pegatina real ja retallada (treu les // per fer-la servir):
  // { src: 'img/pegatines/la-meva-pegatina.png', w: 15, cut: false, t: 'La meva pegatina' },
];
