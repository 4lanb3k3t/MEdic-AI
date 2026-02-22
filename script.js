const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const symptomsInput = document.querySelector('#symptoms');
const errorDiv = document.querySelector('#error-message');
const resultDiv = document.querySelector('#result');
const historyDiv = document.querySelector('#history');

let patients = [];

// 🔥 ОГРОМНАЯ БАЗА БОЛЕЗНЕЙ
const diseases = [

{name:"Простуда",keywords:["кашель","насморк","чихание"],urgency:"Medium",doctor:"Терапевт",description:"Лёгкая инфекция"},
{name:"Грипп",keywords:["температура","озноб","ломота"],urgency:"High",doctor:"Терапевт",description:"Вирусная инфекция"},
{name:"Пневмония",keywords:["боль в груди","кашель","дыхание"],urgency:"High",doctor:"Пульмонолог",description:"Воспаление лёгких"},
{name:"Ангина",keywords:["горло","глотать","боль"],urgency:"Medium",doctor:"Лор",description:"Воспаление миндалин"},
{name:"Бронхит",keywords:["кашель","грудь"],urgency:"Medium",doctor:"Пульмонолог",description:"Воспаление бронхов"},
{name:"Астма",keywords:["одышка","хрипы"],urgency:"High",doctor:"Пульмонолог",description:"Хроническое дыхание"},

{name:"Инфаркт",keywords:["боль в груди","давит","одышка"],urgency:"High",doctor:"Кардиолог",description:"Сердечный приступ"},
{name:"Инсульт",keywords:["онемение","речь","голова"],urgency:"High",doctor:"Невролог",description:"Проблема мозга"},
{name:"Гипертония",keywords:["давление","голова"],urgency:"Medium",doctor:"Терапевт",description:"Высокое давление"},
{name:"Аритмия",keywords:["сердце","ритм"],urgency:"Medium",doctor:"Кардиолог",description:"Сбой сердечного ритма"},

{name:"Мигрень",keywords:["головная боль","свет","тошнота"],urgency:"Low",doctor:"Невролог",description:"Сильная головная боль"},
{name:"Остеохондроз",keywords:["спина","боль","шея"],urgency:"Low",doctor:"Невролог",description:"Проблемы позвоночника"},
{name:"Артрит",keywords:["сустав","отек","боль"],urgency:"Medium",doctor:"Ревматолог",description:"Воспаление суставов"},
{name:"Артроз",keywords:["сустав","скованность"],urgency:"Low",doctor:"Ортопед",description:"Износ суставов"},

{name:"Гастрит",keywords:["живот","изжога","желудок"],urgency:"Medium",doctor:"Гастроэнтеролог",description:"Воспаление желудка"},
{name:"Язва",keywords:["живот","рвота","боль"],urgency:"High",doctor:"Гастроэнтеролог",description:"Язва желудка"},
{name:"Аппендицит",keywords:["правый бок","живот"],urgency:"High",doctor:"Хирург",description:"Срочная операция"},
{name:"Панкреатит",keywords:["поджелудочная","боль"],urgency:"High",doctor:"Гастроэнтеролог",description:"Воспаление органа"},

{name:"Диабет",keywords:["жажда","сахар","мочеиспускание"],urgency:"Medium",doctor:"Эндокринолог",description:"Повышенный сахар"},
{name:"Ожирение",keywords:["вес","ожирение"],urgency:"Low",doctor:"Диетолог",description:"Избыточный вес"},
{name:"Гипотиреоз",keywords:["усталость","щитовидка"],urgency:"Medium",doctor:"Эндокринолог",description:"Гормональный сбой"},

{name:"Аллергия",keywords:["сыпь","зуд","чихание"],urgency:"Low",doctor:"Аллерголог",description:"Реакция организма"},
{name:"Дерматит",keywords:["кожа","покраснение"],urgency:"Low",doctor:"Дерматолог",description:"Кожное воспаление"},
{name:"Герпес",keywords:["пузырьки","губы"],urgency:"Low",doctor:"Дерматолог",description:"Вирус кожи"},
{name:"Экзема",keywords:["кожа","зуд"],urgency:"Low",doctor:"Дерматолог",description:"Хроническая кожа"},

{name:"Цистит",keywords:["мочеиспускание","жжение"],urgency:"Medium",doctor:"Уролог",description:"Воспаление мочевого"},
{name:"Пиелонефрит",keywords:["почки","боль","температура"],urgency:"High",doctor:"Нефролог",description:"Инфекция почек"},

{name:"Синусит",keywords:["нос","давление"],urgency:"Medium",doctor:"Лор",description:"Воспаление пазух"},
{name:"Отит",keywords:["ухо","боль"],urgency:"Medium",doctor:"Лор",description:"Воспаление уха"},

{name:"Депрессия",keywords:["грусть","усталость"],urgency:"Low",doctor:"Психолог",description:"Психическое состояние"},
{name:"Тревога",keywords:["паника","страх"],urgency:"Low",doctor:"Психотерапевт",description:"Тревожное состояние"},
{name:"Бессонница",keywords:["сон","не сплю"],urgency:"Low",doctor:"Невролог",description:"Нарушение сна"},

{name:"Анемия",keywords:["слабость","головокружение"],urgency:"Medium",doctor:"Гематолог",description:"Низкий гемоглобин"},
{name:"Онкология",keywords:["опухоль","слабость"],urgency:"High",doctor:"Онколог",description:"Опасное заболевание"},

{name:"Перелом",keywords:["кость","травма"],urgency:"High",doctor:"Травматолог",description:"Повреждение кости"},
{name:"Ушиб",keywords:["синяк","удар"],urgency:"Low",doctor:"Травматолог",description:"Мягкая травма"},

{name:"Отравление",keywords:["рвота","тошнота","еда"],urgency:"High",doctor:"Терапевт",description:"Интоксикация"},
{name:"Обезвоживание",keywords:["жажда","слабость"],urgency:"Medium",doctor:"Терапевт",description:"Недостаток воды"},

{name:"Ковид-19",keywords:["потеря запаха","кашель","температура"],urgency:"High",doctor:"Терапевт",description:"Вирусная инфекция"},

{name:"Сколиоз",keywords:["спина","искривление"],urgency:"Low",doctor:"Ортопед",description:"Искривление позвоночника"},
{name:"Головокружение",keywords:["кружится","голова"],urgency:"Low",doctor:"Невролог",description:"Проблемы равновесия"}

];

form.addEventListener('submit', (e) => {
e.preventDefault();

if (!nameInput.value || !symptomsInput.value) {
errorDiv.textContent = "Заполни все поля";
return;
}

errorDiv.textContent = "";
resultDiv.textContent = "🧠 MedAI анализирует...";

const text = symptomsInput.value.toLowerCase();
let bestMatch = null;
let maxMatches = 0;

// 🔥 умный поиск
for (let disease of diseases) {
let count = 0;
for (let key of disease.keywords) {
if (text.includes(key)) count++;
}
if (count > maxMatches) {
maxMatches = count;
bestMatch = disease;
}
}

let result;

if (bestMatch) {
let confidence = Math.min(100, maxMatches * 30);
result = `Болезнь: ${bestMatch.name} | Срочность: ${bestMatch.urgency} | Врач: ${bestMatch.doctor} | Уверенность: ${confidence}% | ${bestMatch.description}`;
} else {
result = "Не удалось определить болезнь. Обратитесь к врачу.";
}

resultDiv.textContent = result;

patients.push({
name: nameInput.value,
symptoms: symptomsInput.value,
result: result
});

renderHistory();
});

function getColor(text){
text=text.toLowerCase();
if(text.includes("high")) return "danger";
if(text.includes("medium")) return "warning";
return "success";
}

function renderHistory(){
historyDiv.innerHTML = "";

patients.forEach(p => {
const color = getColor(p.result);

const div = document.createElement('div');
div.className = `col-md-6`;

div.innerHTML = `
<div class="card border-${color} shadow mb-3">
<div class="card-body">
<h5>${p.name}</h5>
<p>${p.symptoms}</p>
<p><strong>${p.result}</strong></p>
</div>
</div>
`;

historyDiv.appendChild(div);
});
}