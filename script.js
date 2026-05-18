const schedule = [];

const phase1Days = [
  { day: 1, phase: 'fase1', weight: 'Ética', light: 'ECA', description: 'Prerrogativas, impedimentos, honorários, atuação do advogado; Direitos da criança, abuso e negligência.' },
  { day: 2, phase: 'fase1', weight: 'Constitucional', light: 'LGPD', description: 'Direitos fundamentais, controle de constitucionalidade, poderes da República; direitos dos titulares, consentimento.' },
  { day: 3, phase: 'fase1', weight: 'Civil', light: 'Direito do Consumidor', description: 'Contratos, responsabilidade civil, pessoa natural; direitos básicos, relação de consumo.' },
  { day: 4, phase: 'fase1', weight: 'Penal', light: 'Lei de Acesso à Informação', description: 'Teoria do crime, culpa, crime doloso/culposo; direito de acesso, sigilo, exceções.' },
  { day: 5, phase: 'fase1', weight: 'Trabalho', light: 'Legislação Penal Especial', description: 'Contrato de trabalho, jornada, FGTS; crimes contra administração pública.' },
  { day: 6, phase: 'fase1', weight: 'Empresarial', light: 'Revisão semanal', description: 'Sociedade, falência, recuperação judicial; revisar erros da semana com questões mistas.' },
  { day: 7, phase: 'fase1', weight: 'Revisão', light: 'Simulado', description: 'Revisão leve com simulado de 15-20 questões e correção de erros.' },
  { day: 8, phase: 'fase1', weight: 'Ética', light: 'Direito Ambiental', description: 'Estatuto da OAB, infrações, publicidade, criminalidade; princípios ambientais e responsabilidade.' },
  { day: 9, phase: 'fase1', weight: 'Constitucional', light: 'Direito Eleitoral', description: 'Organização do Estado, federação, separação de poderes; direito de voto, elegibilidade.' },
  { day: 10, phase: 'fase1', weight: 'Tributário', light: 'ECA', description: 'Princípios tributários, crédito tributário, lançamento; guarda, adoção, destituição do pátrio poder.' },
  { day: 11, phase: 'fase1', weight: 'Processo Civil', light: 'LGPD', description: 'Competência, tutela provisória, recursos; tratamento de dados e sanções.' },
  { day: 12, phase: 'fase1', weight: 'Processo Penal', light: 'Direito do Consumidor', description: 'Inquérito, prisões, medidas cautelares; garantia, vício e publicidade.' },
  { day: 13, phase: 'fase1', weight: 'Administrativo', light: 'Lei de Combate à Lavagem de Dinheiro', description: 'Atos administrativos, poderes, licitação; obrigações de compliance.' },
  { day: 14, phase: 'fase1', weight: 'Trabalho', light: 'Direito Eleitoral', description: 'Estabilidade, rescisão, férias, adicional; inelegibilidades e registro eleitoral.' },
  { day: 15, phase: 'fase1', weight: 'Ética', light: 'Direito do Consumidor', description: 'Advocacia dativa, honorários contratuais e sucumbenciais; práticas abusivas e publicidade.' },
  { day: 16, phase: 'fase1', weight: 'Constitucional', light: 'Legislação Penal Especial', description: 'Direitos sociais, controle difuso e concentrado; crimes contra a fé pública.' },
  { day: 17, phase: 'fase1', weight: 'Civil', light: 'Lei de Acesso à Informação', description: 'Direitos reais, posse e usucapião; exceções ao direito de acesso.' },
  { day: 18, phase: 'fase1', weight: 'Penal', light: 'Direito Ambiental', description: 'Crimes contra a pessoa e patrimônio; danos ambientais e medidas reparatórias.' },
  { day: 19, phase: 'fase1', weight: 'Trabalho', light: 'LGPD', description: 'Jornada, contrato intermitente, acidente do trabalho; direitos de menores e dados pessoais.' },
  { day: 20, phase: 'fase1', weight: 'Empresarial', light: 'Revisão semanal', description: 'Recuperação judicial, falência, dissociação societária; revisão de temas fracos.' },
  { day: 21, phase: 'fase1', weight: 'Revisão', light: 'Simulado', description: 'Revisão leve com questões de erro e simulado de 20 questões.' },
  { day: 22, phase: 'fase1', weight: 'Ética', light: 'Direito Eleitoral', description: 'Sigilo profissional, relação com cliente; mandado de segurança e inelegibilidades.' },
  { day: 23, phase: 'fase1', weight: 'Constitucional', light: 'ECA', description: 'Ação direta, mandado de segurança, tribunais superiores; responsabilidade dos pais.' },
  { day: 24, phase: 'fase1', weight: 'Tributário', light: 'Lei de Combate à Lavagem de Dinheiro', description: 'Tributos federais, estaduais e municipais; comunicação de operações suspeitas.' },
  { day: 25, phase: 'fase1', weight: 'Processo Civil', light: 'Direito do Consumidor', description: 'Execução, embargos, cumprimento de sentença; garantia e vício do produto.' },
  { day: 26, phase: 'fase1', weight: 'Processo Penal', light: 'Legislação Penal Especial', description: 'Concurso de pessoas, crime continuado; crimes contra administração tributária.' },
  { day: 27, phase: 'fase1', weight: 'Administrativo', light: 'Revisão semanal', description: 'Licitação, contratos, concessões; revisão mista de assuntos e erros.' },
  { day: 28, phase: 'fase1', weight: 'Revisão', light: 'Simulado', description: 'Simulado parcial de 30 questões FGV e correção detalhada.' },
  { day: 29, phase: 'fase1', weight: 'Revisão', light: 'Retomar erros', description: 'Refazer 15 questões erradas e consolidar comentários.' },
  { day: 30, phase: 'fase1', weight: 'Revisão', light: 'Choque final', description: 'Revisão estratégica de Constitucional e Ética antes da fase 2.' }
];

const phase2Patterns = [
  { weight: 'Ética', light: 'ECA', description: 'Estatuto da OAB, deveres, infrações; direitos da criança e adolescente.' },
  { weight: 'Constitucional', light: 'LGPD', description: 'Direitos fundamentais e remédios constitucionais; tratamento de dados.' },
  { weight: 'Tributário', light: 'Direito Ambiental', description: 'Princípios tributários, lançamento, execução fiscal; responsabilidade ambiental.' },
  { weight: 'Administrativo', light: 'Direito Eleitoral', description: 'Licitação, atos administrativos, improbidade; inelegibilidades e voto.' },
  { weight: 'Civil', light: 'Direito do Consumidor', description: 'Contratos, responsabilidade civil, direitos reais; relação de consumo.' },
  { weight: 'Processo Civil', light: 'Lei de Acesso à Informação', description: 'Competência, recursos, execução; direito de acesso, sigilo.' },
  { weight: 'Penal', light: 'Legislação Penal Especial', description: 'Teoria do crime, crimes em espécie; crimes contra a administração pública.' },
  { weight: 'Processo Penal', light: 'Lei de Combate à Lavagem de Dinheiro', description: 'Inquérito, prisões, recursos; compliance e operações suspeitas.' },
  { weight: 'Trabalho', light: 'Direito do Consumidor', description: 'Contrato de trabalho, jornada, FGTS, estabilidade; direitos do consumidor.' },
  { weight: 'Processo do Trabalho', light: 'LGPD', description: 'Petição inicial, audiência, execução trabalhista; proteção de dados no trabalho.' },
  { weight: 'Empresarial', light: 'Direito Ambiental', description: 'Sociedade empresária, falência, recuperação judicial; dever ambiental.' },
  { weight: '´`Revisão semanal', light: 'Simulado', description: 'Revisão mista de todos os temas e correção de erros da semana.' }
];

for (let i = 0; i < phase1Days.length; i += 1) {
  schedule.push(phase1Days[i]);
}

for (let day = 31; day <= 70; day += 1) {
  const index = (day - 31) % 10;
  const pattern = phase2Patterns[index];
  if (!pattern) continue;
  schedule.push({
    day,
    phase: 'fase2',
    weight: pattern.weight,
    light: pattern.light,
    description: pattern.description
  });
}

const phase3Days = [
  { weight: 'Ética', light: 'ECA', description: 'Revisão de honorários, impedimentos e prerrogativas; estudo leve do ECA.' },
  { weight: 'Constitucional', light: 'LGPD', description: 'Revisão de controle de constitucionalidade e direitos fundamentais; LGPD para OAB.' },
  { weight: 'Civil', light: 'Direito do Consumidor', description: 'Revisão de contratos, responsabilidade civil, direitos reais.' },
  { weight: 'Processo Civil', light: 'Lei de Acesso à Informação', description: 'Revisão de recursos e execução; direito de acesso.' },
  { weight: 'Penal', light: 'Legislação Penal Especial', description: 'Revisão de crimes em espécie e concurso de pessoas.' },
  { weight: 'Processo Penal', light: 'Direito Eleitoral', description: 'Revisão de prisões, nulidades e recursos.' },
  { weight: 'Trabalho', light: 'Direito Ambiental', description: 'Revisão de rescisão, estabilidade, FGTS; responsabilidade ambiental.' },
  { weight: 'Processo do Trabalho', light: 'Lei de Combate à Lavagem de Dinheiro', description: 'Revisão de recursos trabalhistas e compliance.' },
];

for (let day = 71; day <= 90; day += 1) {
  const index = (day - 71) % phase3Days.length;
  const entry = phase3Days[index];
  schedule.push({
    day,
    phase: 'fase3',
    weight: entry.weight,
    light: entry.light,
    description: entry.description
  });
}

const completedKey = 'oab-study-completed-days';
const completedDays = new Set(JSON.parse(localStorage.getItem(completedKey) || '[]'));
const scheduleContainer = document.getElementById('schedule');
const completedCountElement = document.getElementById('completed-count');
const subjectFilter = document.getElementById('subject-filter');
const phaseFilter = document.getElementById('phase-filter');

const subjects = Array.from(new Set(schedule.map(item => item.weight).concat(schedule.map(item => item.light))));
subjects.sort((a, b) => a.localeCompare(b, 'pt-BR'));
subjects.forEach(subject => {
  const option = document.createElement('option');
  option.value = subject;
  option.textContent = subject;
  subjectFilter.appendChild(option);
});

function saveCompleted() {
  localStorage.setItem(completedKey, JSON.stringify([...completedDays]));
}

function updateCompletedCount() {
  completedCountElement.textContent = completedDays.size;
}

function createDayCard(item) {
  const card = document.createElement('article');
  card.className = 'day-card';
  card.dataset.subject = item.weight;
  card.dataset.light = item.light;
  card.dataset.phase = item.phase;

  const header = document.createElement('div');
  header.className = 'card-header';
  const title = document.createElement('div');
  title.innerHTML = `<h2 class="day-title">Dia ${item.day}</h2><p class="subtitle">${item.weight} + ${item.light}</p>`;
  const chip = document.createElement('span');
  chip.className = 'phase-chip';
  chip.textContent = item.phase.replace('fase', 'Fase ');
  header.appendChild(title);
  header.appendChild(chip);

  const body = document.createElement('div');
  body.className = 'card-body';
  const weightSection = document.createElement('section');
  weightSection.className = 'card-section';
  weightSection.innerHTML = `<h3>Matéria de peso</h3><p><strong>${item.weight}</strong><br>${item.description.split(';')[0].trim()}</p>`;
  const lightSection = document.createElement('section');
  lightSection.className = 'card-section';
  lightSection.innerHTML = `<h3>Matéria leve</h3><p><strong>${item.light}</strong><br>${item.description.split(';')[1]?.trim() || 'Revisão ou simulado leve.'}</p>`;
  body.appendChild(weightSection);
  body.appendChild(lightSection);

  const footer = document.createElement('div');
  footer.className = 'card-footer';
  const checkboxWrapper = document.createElement('label');
  checkboxWrapper.className = 'checkbox-wrapper';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completedDays.has(item.day);
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      completedDays.add(item.day);
    } else {
      completedDays.delete(item.day);
    }
    saveCompleted();
    updateCompletedCount();
  });
  const span = document.createElement('span');
  span.textContent = 'Concluído';
  checkboxWrapper.appendChild(checkbox);
  checkboxWrapper.appendChild(span);
  footer.appendChild(checkboxWrapper);

  card.appendChild(header);
  card.appendChild(body);
  card.appendChild(footer);
  return card;
}

function renderSchedule() {
  scheduleContainer.innerHTML = '';
  const filterValue = subjectFilter.value;
  const phaseValue = phaseFilter.value;
  const visible = schedule.filter(item => {
    const matchesPhase = phaseValue === 'all' || item.phase === phaseValue;
    const matchesSubject = filterValue === 'all' || item.weight === filterValue || item.light === filterValue;
    return matchesPhase && matchesSubject;
  });
  visible.forEach(item => scheduleContainer.appendChild(createDayCard(item)));
}

subjectFilter.addEventListener('change', renderSchedule);
phaseFilter.addEventListener('change', renderSchedule);

updateCompletedCount();
renderSchedule();
