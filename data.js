// Alimentos por porção caseira. [nome, porção, gramas, kcal, proteína, carbo, gordura, tags]
// Valores aproximados, para estimar sem balança.
const FOODS = {
  arroz: ['Arroz branco', '2 colheres de servir', 90, 115, 2, 25, 0, 'carbo'],
  feijao: ['Feijão', '1 concha', 100, 77, 5, 14, 0.5, 'feijao'],
  frango: ['Frango grelhado', '1 palma da mão', 110, 175, 35, 0, 3, 'prot'],
  patinho: ['Patinho grelhado', '1 palma da mão', 110, 240, 39, 0, 8, 'prot carne'],
  moida: ['Carne moída magra', '1 palma da mão', 110, 233, 29, 0, 12, 'prot carne'],
  tilapia: ['Tilápia', '1 filé', 120, 155, 31, 0, 3, 'prot peixe'],
  salmao: ['Salmão', '1 palma da mão', 110, 225, 25, 0, 14, 'prot peixe'],
  atum: ['Atum em água', '1 lata', 120, 130, 29, 0, 1, 'prot peixe'],
  ovo: ['Ovo', '1 unidade', 50, 73, 6, 0.5, 5, 'prot ovo'],
  clara: ['Claras', '3 unidades', 100, 50, 11, 1, 0, 'prot ovo'],
  whey: ['Whey', '1 scoop', 30, 120, 24, 3, 2, 'prot lactose'],
  iogp: ['Iogurte proteico', '1 pote', 250, 135, 15, 18, 0, 'prot lactose'],
  iogn: ['Iogurte natural', '1 pote', 170, 105, 7, 10, 4, 'lactose'],
  minas: ['Queijo minas', '2 fatias', 60, 145, 10, 2, 11, 'lactose'],
  muca: ['Muçarela', '2 fatias', 40, 130, 9, 1, 10, 'lactose'],
  leite: ['Leite semidesnatado', '1 copo', 200, 90, 6, 10, 2, 'lactose'],
  paofr: ['Pão francês', '1 unidade', 50, 150, 4, 29, 1.5, 'carbo gluten'],
  paoint: ['Pão integral', '2 fatias', 50, 125, 5, 25, 2, 'carbo gluten'],
  tapioca: ['Tapioca', '1 média', 70, 170, 0, 42, 0, 'carbo'],
  cuscuz: ['Cuscuz de milho', '1 fatia', 135, 153, 3, 34, 1, 'carbo'],
  aveia: ['Aveia', '3 colheres de sopa', 45, 177, 6, 30, 4, 'gluten'],
  batatad: ['Batata-doce', '1 punho', 150, 115, 1, 28, 0, 'carbo'],
  batata: ['Batata cozida', '1 punho', 150, 80, 2, 18, 0, 'carbo'],
  mandioca: ['Mandioca', '1 punho', 100, 125, 1, 30, 0, 'carbo'],
  macarrao: ['Macarrão', '1 punho', 140, 215, 7, 43, 1, 'carbo gluten'],
  banana: ['Banana', '1 unidade', 90, 90, 1, 23, 0, 'fruta'],
  mamao: ['Mamão', 'meio papaia', 150, 60, 1, 15, 0, 'fruta'],
  maca: ['Maçã', '1 unidade', 130, 75, 0, 20, 0, 'fruta'],
  morango: ['Morangos', '1 xícara', 150, 45, 1, 10, 0, 'fruta'],
  legumes: ['Legumes cozidos', '1 punho', 120, 40, 2, 8, 0, 'verde'],
  salada: ['Salada', 'à vontade', 80, 20, 1, 4, 0, 'verde'],
  azeite: ['Azeite', '1 colher de sopa', 8, 70, 0, 0, 8, 'gord'],
  amendoim: ['Pasta de amendoim', '1 colher de sopa', 15, 90, 4, 3, 7, 'gord'],
  castanha: ['Castanhas', '1 punhado', 20, 125, 3, 4, 11, 'gord'],
  abacate: ['Abacate', '2 colheres de sopa', 45, 45, 1, 3, 4, 'gord'],
  cafe: ['Café sem açúcar', '1 xícara', 100, 2, 0, 0, 0, 'bebida'],
  suco: ['Suco de laranja', '1 copo grande', 300, 135, 2, 31, 0, 'bebida'],
  acai: ['Açaí na tigela', '300 ml', 300, 360, 3, 60, 12, 'livre'],
  pizza: ['Pizza', '1 fatia', 110, 290, 13, 31, 13, 'livre gluten lactose'],
  burger: ['Hambúrguer artesanal', '1 unidade', 280, 650, 35, 45, 36, 'livre gluten carne'],
  fritas: ['Batata frita', 'porção pequena', 100, 290, 4, 37, 14, 'livre'],
  sushi: ['Sushi', '10 peças', 280, 380, 18, 60, 6, 'livre peixe'],
  coxinha: ['Coxinha', '1 média', 100, 285, 10, 34, 12, 'livre gluten'],
  paoq: ['Pão de queijo', '1 médio', 50, 160, 3, 19, 8, 'livre lactose'],
  choco: ['Chocolate', '3 quadradinhos', 25, 135, 2, 14, 8, 'livre'],
  strog: ['Strogonoff', '1 concha', 150, 255, 20, 6, 16, 'prot lactose carne'],
  bolo: ['Bolo caseiro', '1 fatia fina', 60, 200, 3, 31, 7, 'livre gluten lactose'],
  docel: ['Doce de leite', '1 colher de sopa', 20, 62, 1, 11, 1.5, 'livre lactose'],
  cerveja: ['Cerveja', '1 lata', 350, 150, 1, 12, 0, 'livre gluten']
};

const SLOTS = {
  cafe: ['Café da manhã', [
    { paoint: 1, ovo: 4, banana: 1, cafe: 1 },
    { paoq: 2, ovo: 3, mamao: 1, cafe: 1 },
    { tapioca: 1, ovo: 3, minas: 1, cafe: 1 },
    { cuscuz: 1, ovo: 4, mamao: 1, cafe: 1 }]],
  almoco: ['Almoço', [
    { arroz: 2, feijao: 1, patinho: 1.25, legumes: 1, salada: 1 },
    { arroz: 1.5, strog: 1.25, salada: 1, legumes: 1 },
    { arroz: 2, feijao: 1, frango: 1.5, legumes: 1, azeite: 1 },
    { macarrao: 1.5, moida: 1.25, salada: 1 }]],
  lanche: ['Whey com morango', [
    { whey: 1, morango: 1, banana: 1, aveia: 1 },
    { whey: 1, morango: 1.5, leite: 1, aveia: 1 },
    { whey: 1, morango: 1, paoint: 1, amendoim: 1 },
    { whey: 1, morango: 1, iogn: 1, banana: 1 }]],
  jantar: ['Jantar', [
    { patinho: 1.25, feijao: 1.5, arroz: 1.5, salada: 1 },
    { batatad: 2, frango: 1.5, legumes: 1, azeite: 1 },
    { arroz: 1.5, feijao: 1, moida: 1.25, legumes: 1 },
    { mandioca: 1.5, frango: 1.5, salada: 1, azeite: 1 }]],
  doce: ['Doce do dia', [{ docel: 1 }, { choco: 1 }, { iogn: 1, docel: 1 }, { bolo: 1 }]]
};
const AVOID = { lactose: 'Lactose', gluten: 'Glúten', peixe: 'Peixe', ovo: 'Ovo', carne: 'Carne vermelha', feijao: 'Feijão' };

// Meta de séries efetivas por semana
const MUSC = {
  ombro: ['Ombros', 16], peito: ['Peito', 14], gluteo: ['Glúteos', 14], biceps: ['Bíceps', 10], triceps: ['Tríceps', 10],
  panturrilha: ['Panturrilhas', 10], abdome: ['Abdome', 9], costas: ['Costas', 12], quad: ['Quadríceps', 6], posterior: ['Posterior', 6]
};

// [nome, {músculo: peso da série}, rep mín, rep máx, descanso s, aumento kg, dica]
const EX = {
  supinc: ['Supino inclinado com halteres', { peito: 1, ombro: .5, triceps: .5 }, 6, 10, 120, 2, 'Banco a 30°. Escápulas para trás e para baixo, sem tirar o ombro do banco.'],
  supmaq: ['Supino na máquina', { peito: 1, triceps: .5 }, 8, 12, 90, 5, 'Última série perto da falha: a máquina deixa isso seguro.'],
  supreto: ['Supino reto com barra', { peito: 1, triceps: .5, ombro: .5 }, 6, 10, 150, 2.5, 'Desça controlando em 2 a 3 segundos.'],
  cruzbx: ['Crossover de baixo para cima', { peito: 1 }, 10, 15, 75, 2.5, 'Foco na parte de cima do peito. Termine com as mãos na altura do queixo.'],
  cross: ['Crossover', { peito: 1 }, 12, 15, 75, 2.5, 'Alongue bem no começo, feche sem bater as mãos.'],
  latcabo: ['Elevação lateral no cabo', { ombro: 1 }, 12, 20, 60, 1, 'Cabo na altura do punho. É o exercício que mais alarga o ombro.'],
  lathalt: ['Elevação lateral com halteres', { ombro: 1 }, 12, 20, 60, 1, 'Leve o cotovelo para longe do corpo, sem encolher o trapézio.'],
  latinc: ['Elevação lateral no banco inclinado', { ombro: 1 }, 12, 20, 60, 1, 'De lado no banco. Carga leve, movimento limpo.'],
  desenv: ['Desenvolvimento com halteres', { ombro: 1, triceps: .5 }, 8, 10, 120, 2, 'Costelas para baixo, sem arquear a lombar.'],
  crinv: ['Crucifixo inverso', { ombro: 1, costas: .5 }, 12, 20, 60, 2.5, 'Ombro de trás abre a postura e dá volume de perfil.'],
  facep: ['Face pull', { ombro: 1, costas: .5 }, 12, 20, 60, 2.5, 'Puxe para a testa e termine com as mãos para trás.'],
  tricorda: ['Tríceps na corda', { triceps: 1 }, 10, 15, 60, 2.5, 'Cotovelo parado. Abra a corda no final.'],
  trifr: ['Tríceps francês no cabo', { triceps: 1 }, 10, 12, 75, 2.5, 'Alonga a cabeça longa, a maior parte do braço.'],
  roscinc: ['Rosca inclinada', { biceps: 1 }, 8, 12, 75, 1, 'Braço atrás do corpo, sem balançar.'],
  roscmar: ['Rosca martelo', { biceps: 1 }, 10, 12, 60, 1, 'Dá espessura ao braço e ajuda na pegada do cross.'],
  roscsc: ['Rosca Scott', { biceps: 1 }, 8, 12, 75, 2.5, 'Desça até quase estender.'],
  puxada: ['Puxada na frente', { costas: 1, biceps: .5 }, 8, 12, 90, 5, 'Cotovelos em direção ao bolso. Costas largas afinam a cintura no visual.'],
  remada: ['Remada com peito apoiado', { costas: 1, biceps: .5 }, 8, 12, 90, 2.5, 'O apoio poupa a lombar para o cross e o hyrox.'],
  hipt: ['Hip thrust', { gluteo: 1, posterior: .5 }, 8, 12, 120, 5, 'Queixo para dentro, segure 1 segundo em cima.'],
  bulg: ['Agachamento búlgaro', { gluteo: 1, quad: 1 }, 8, 12, 90, 2, 'Tronco levemente à frente para carregar mais o glúteo.'],
  romeno: ['Levantamento romeno', { posterior: 1, gluteo: 1 }, 8, 10, 120, 5, 'Quadril para trás. Pare quando a lombar quiser arredondar.'],
  abdu: ['Cadeira abdutora', { gluteo: 1 }, 15, 20, 60, 5, 'Tronco à frente, sem usar impulso.'],
  legp: ['Leg press', { quad: 1, gluteo: .5 }, 8, 12, 120, 10, 'Pés mais altos dão mais glúteo.'],
  mesaf: ['Mesa flexora', { posterior: 1 }, 10, 15, 75, 2.5, 'Quadril colado no banco.'],
  pantpe: ['Panturrilha em pé', { panturrilha: 1 }, 8, 12, 75, 5, 'Pare 2 segundos embaixo, no alongamento.'],
  pantse: ['Panturrilha sentado', { panturrilha: 1 }, 12, 20, 60, 5, 'Use toda a amplitude e segure 1 segundo em cima.'],
  pantleg: ['Panturrilha no leg press', { panturrilha: 1 }, 10, 15, 60, 10, 'Joelho quase estendido, sem travar.'],
  abcabo: ['Abdominal no cabo', { abdome: 1 }, 10, 15, 60, 2.5, 'Enrole a coluna, não puxe com o braço.'],
  abperna: ['Elevação de pernas', { abdome: 1 }, 8, 15, 60, 1, 'Suba a pelve, não só as pernas.'],
  barrafx: ['Barra fixa', { costas: 1, biceps: .5 }, 5, 10, 120, 2.5, 'Peito em direção à barra. Use o elástico se não fizer 5 limpas.'],
  remcur: ['Remada curvada com barra', { costas: 1, biceps: .5 }, 6, 10, 120, 2.5, 'Tronco firme. Evite na véspera de cross com muito levantamento.'],
  rembx: ['Remada baixa no cabo', { costas: 1, biceps: .5 }, 8, 12, 90, 5, 'Puxe para o umbigo sem jogar o tronco.'],
  agach: ['Agachamento livre', { quad: 1, gluteo: 1 }, 5, 8, 180, 5, 'Desça até onde a lombar fica neutra.'],
  extens: ['Cadeira extensora', { quad: 1 }, 10, 15, 75, 5, 'Segure 1 segundo em cima.'],
  stiff: ['Stiff', { posterior: 1, gluteo: 1 }, 8, 12, 120, 5, 'Joelho quase estendido, sinta alongar atrás da coxa.'],
  coice: ['Coice no cabo', { gluteo: 1 }, 12, 15, 60, 2.5, 'Quadril parado, a perna vai para trás sem girar.'],
  supincb: ['Supino inclinado com barra', { peito: 1, ombro: .5, triceps: .5 }, 6, 10, 150, 2.5, 'Barra na altura da clavícula, cotovelos a uns 60°.'],
  crucif: ['Crucifixo na máquina', { peito: 1 }, 10, 15, 75, 5, 'Abra até sentir alongar, sem forçar o ombro.'],
  desmaq: ['Desenvolvimento na máquina', { ombro: 1, triceps: .5 }, 8, 12, 90, 5, 'Boa opção para chegar perto da falha com segurança.'],
  paralela: ['Paralela', { triceps: 1, peito: .5 }, 6, 12, 120, 2.5, 'Tronco reto para tríceps. Pare se o ombro incomodar.'],
  testa: ['Tríceps testa', { triceps: 1 }, 8, 12, 90, 2.5, 'Desça atrás da testa, com o cotovelo parado.'],
  roscdir: ['Rosca direta', { biceps: 1 }, 8, 12, 75, 2.5, 'Sem jogar o quadril.'],
  prancha: ['Abdominal na roda', { abdome: 1 }, 6, 12, 75, 1, 'Costelas para baixo. Vá só até onde a lombar aguenta.']
};

const SESS = {
  A: ['Peito e ombros', [['supinc', 4], ['cruzbx', 3], ['supmaq', 3], ['latcabo', 4], ['crinv', 3], ['tricorda', 3]]],
  B: ['Glúteos e panturrilha', [['hipt', 4], ['bulg', 3], ['romeno', 3], ['abdu', 3], ['pantpe', 4], ['pantse', 3], ['abcabo', 3]]],
  C: ['Costas, ombros e bíceps', [['puxada', 4], ['remada', 3], ['facep', 3], ['lathalt', 4], ['roscinc', 3], ['roscmar', 3], ['abperna', 3]]],
  D: ['Peito, braços e abdome', [['supreto', 3], ['cross', 3], ['desenv', 3], ['latinc', 3], ['trifr', 3], ['roscsc', 3], ['pantleg', 3], ['abcabo', 3]]]
};
const TYPES = {
  A: 'Peito e ombros', B: 'Glúteos e panturrilha', C: 'Costas, ombros e bíceps', D: 'Peito, braços e abdome',
  cross: 'CrossFit', hyrox: 'HYROX', livre: 'Treino livre', cardio: 'Cardio leve', off: 'Descanso'
};
const SHORT = { A: 'Peito', B: 'Glúteo', C: 'Costas', D: 'Braços', cross: 'Cross', hyrox: 'Hyrox', livre: 'Livre', cardio: 'Cardio', off: 'Folga' };
const WEEK = ['off', 'A', 'B', 'cross', 'C', 'D', 'hyrox']; // domingo primeiro
const STATIONS = ['SkiErg 1000 m', 'Sled push 50 m', 'Sled pull 50 m', 'Burpee broad jump 80 m', 'Remo 1000 m', 'Farmers carry 200 m', 'Sandbag lunges 100 m', 'Wall balls 100'];
const LIFTS = ['Back squat', 'Front squat', 'Deadlift', 'Clean', 'Clean and jerk', 'Snatch', 'Thruster', 'Push press', 'Strict press', 'Overhead squat'];
const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// Metade direita do corpo; a esquerda é espelhada
const BODY = 'M100 50L110 52C111 64 118 68 134 72C150 74 158 84 161 98C165 118 169 134 173 152C178 172 182 188 184 206C185 217 176 219 172 208C167 190 160 172 155 154C151 140 147 128 144 118C143 140 138 158 134 172C132 186 138 200 141 218C145 250 140 276 134 296C138 320 134 350 126 384L131 398L108 398L110 380C106 350 104 320 108 298C106 270 103 245 100 226Z';
const DELT = 'M134 74C150 74 160 86 161 102C154 106 146 100 142 92C138 86 134 82 134 74Z';
const ARM = 'M146 106C154 109 160 108 162 112C166 126 168 138 166 148C160 152 155 146 153 138C150 128 146 118 146 106Z';
const FRONT = [
  ['ombro', DELT], ['peito', 'M102 82C114 76 128 78 138 88C144 98 142 110 134 116C122 122 108 118 102 112Z'], ['biceps', ARM],
  ['abdome', 'M102 121L117 123L118 137L102 137ZM102 140L118 140L118 155L102 155ZM102 158L118 158L118 173L102 173ZM102 176L118 176C116 192 109 206 102 214Z'],
  ['abdome', 'M121 124C130 122 138 118 141 118C140 138 135 156 131 172C126 178 121 176 121 168Z'],
  ['quad', 'M108 224C118 210 132 206 137 214C142 240 140 268 132 288C124 296 114 294 110 284C106 262 106 240 108 224Z'],
  ['panturrilha', 'M111 302C120 298 130 300 132 304C134 326 130 350 123 372C117 374 113 370 112 360C108 340 108 320 111 302Z']];
const BACK = [
  ['ombro', DELT], ['costas', 'M101 56L109 56C112 68 122 72 132 75C122 84 112 96 102 124Z'], ['triceps', ARM],
  ['costas', 'M104 128C112 104 122 90 136 90C143 100 144 112 143 120C141 138 136 152 130 164C118 160 108 148 104 128Z'],
  ['gluteo', 'M102 190C114 180 130 180 137 192C143 208 140 224 130 230C118 234 106 230 102 222Z'],
  ['posterior', 'M108 236C118 238 130 236 140 230C142 254 138 274 132 290C124 294 114 292 110 286C106 268 106 250 108 236Z'],
  ['panturrilha', 'M110 302C116 296 128 296 133 302C138 320 134 338 126 346C118 350 111 344 109 334C106 322 107 310 110 302Z']];
