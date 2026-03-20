var questions = []
var i = 0
var count = 0
var score = 0
var Ansgiven = [] // Store answers given by the user
var previousQuestionIndex = null // Track the previously displayed question
var topicName = '' // Variable to store the topic name
const submitSound = document.getElementById('submit-sound')

const uniqueKey = 'G4M1Math_homework'



function buildAdditionGridHTML(question, resultValues, mode) {
  const layout = question.layout;
  const cols = Math.max(
    (layout.carry  || []).length,
    (layout.top    || []).length,
    (layout.bottom || []).length,
    (layout.result || []).length
  );

  const normalize = (arr = []) => {
    const copy = [...arr];
    while (copy.length < cols) copy.unshift(null);
    return copy;
  };

  const carry  = normalize(layout.carry  || new Array(cols).fill(null));
  const place  = layout.place ? normalize(layout.place) : null;
  const top    = normalize(layout.top);
  const bottom = normalize(layout.bottom);
  const result = normalize(layout.result);

  const colColors = ["#e53935","#7b1fa2","#212121","#e65100","#1565c0","#2e7d32"];
  const getColor  = idx => colColors[idx % colColors.length];

  let resultIdx = 0;

  const gridStyle = `
    display:grid;
    grid-template-columns: 36px repeat(${cols}, 52px);
    gap:4px 2px;
    align-items:center;
    justify-items:center;
    font-size:1.4rem;
    font-weight:bold;
    padding:16px;
    background:#fff;
    border-radius:10px;
    border:1px solid #ddd;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  `;

  const cellStyle = (extra='') =>
    `display:flex;align-items:center;justify-content:center;
     min-width:44px;min-height:44px;${extra}`;

  let html = `<div style="${gridStyle}">`;

  /* ===== Carry Row ===== */
  html += `<div></div>`;
  carry.forEach(val => {
    if (val === '_') {
      html += `<div style="${cellStyle('font-size:0.9rem;color:#888;align-items:flex-end;padding-bottom:2px;')}">
                 <span style="border:1px solid #ccc;border-radius:4px;
                              padding:2px 8px;min-width:28px;text-align:center;
                              background:#f9f9f9;">&nbsp;</span>
               </div>`;
    } else {
      html += `<div style="${cellStyle('font-size:0.9rem;color:#888;align-items:flex-end;padding-bottom:2px;')}">${val ?? ''}</div>`;
    }
  });

  /* ===== Place Row ===== */
  if (place) {
    html += `<div></div>`;
    place.forEach((val, ci) => {
      html += `<div style="${cellStyle(`color:${getColor(ci)};font-size:1rem;font-weight:700;`)}">${val ?? ''}</div>`;
    });
  }

  /* ===== Top Row ===== */
  /* ===== Top Row ===== */
  html += `<div></div>`;
  top.forEach((val, ci) => {
    if (val === '_') {
      const filled  = (resultValues[resultIdx] || '').trim().toLowerCase();
      const correct = (question.answer[resultIdx] || '').trim().toLowerCase();
      const isRight = filled === correct;
      const display = mode === 'student'
        ? (resultValues[resultIdx] || '')
        : (question.answer[resultIdx] || '');

      const bgColor  = mode === 'correct'
        ? '#d4edda'
        : (isRight ? '#d4edda' : '#f8d7da');
      const txtColor = mode === 'correct'
        ? '#155724'
        : (isRight ? '#155724' : '#721c24');

      resultIdx++;
      html += `<div style="${cellStyle()}">
                 <span style="
                   background:${bgColor};
                   color:${txtColor};
                   border-radius:6px;
                   min-width:44px;
                   height:44px;
                   display:flex;
                   align-items:center;
                   justify-content:center;
                   font-size:1.5rem;
                   font-weight:bold;
                 ">${display || '?'}</span>
               </div>`;
    } else {
      html += `<div style="${cellStyle(`color:${getColor(ci)};font-size:1.6rem;`)}">${val ?? ''}</div>`;
    }
  });

  /* ===== Bottom Row ===== */
  /* ===== Bottom Row ===== */
  html += `<div style="${cellStyle('justify-content:flex-end;padding-right:4px;font-size:1.6rem;')}">${layout.sign || '+'}</div>`;
  bottom.forEach((val, ci) => {
    if (val === '_') {
      const filled  = (resultValues[resultIdx] || '').trim().toLowerCase();
      const correct = (question.answer[resultIdx] || '').trim().toLowerCase();
      const isRight = filled === correct;
      const display = mode === 'student'
        ? (resultValues[resultIdx] || '')
        : (question.answer[resultIdx] || '');

      const bgColor  = mode === 'correct'
        ? '#d4edda'
        : (isRight ? '#d4edda' : '#f8d7da');
      const txtColor = mode === 'correct'
        ? '#155724'
        : (isRight ? '#155724' : '#721c24');

      resultIdx++;
      html += `<div style="${cellStyle()}">
                 <span style="
                   background:${bgColor};
                   color:${txtColor};
                   border-radius:6px;
                   min-width:44px;
                   height:44px;
                   display:flex;
                   align-items:center;
                   justify-content:center;
                   font-size:1.5rem;
                   font-weight:bold;
                 ">${display || '?'}</span>
               </div>`;
    } else {
      html += `<div style="${cellStyle(`color:${getColor(ci)};font-size:1.6rem;`)}">${val ?? ''}</div>`;
    }
  });

  /* ===== Line ===== */
  html += `<div style="grid-column:1/span ${cols+1};height:3px;
                        background:#333;width:100%;margin:2px 0;"></div>`;

  /* ===== Result Row ===== */
  html += `<div></div>`;
  result.forEach((val, ci) => {
    if (val === '_') {
      const filled  = (resultValues[resultIdx] || '').trim().toLowerCase();
      const correct = (question.answer[resultIdx] || '').trim().toLowerCase();
      const isRight = filled === correct;
      const display = mode === 'student' ? (resultValues[resultIdx] || '') : (question.answer[resultIdx] || '');

      // RED BACKGROUND for wrong, GREEN for correct, always green in correct grid
      const bgColor  = mode === 'correct'
        ? '#d4edda'                          // always green bg in correct grid
        : (isRight ? '#d4edda' : '#f8d7da'); // green or RED bg in student grid
      const txtColor = mode === 'correct'
        ? '#155724'
        : (isRight ? '#155724' : '#721c24');

      resultIdx++;
      html += `<div style="${cellStyle()}">
                 <span style="
                   background:${bgColor};
                   color:${txtColor};
                   border-radius:6px;
                   min-width:44px;
                   height:44px;
                   display:flex;
                   align-items:center;
                   justify-content:center;
                   font-size:1.5rem;
                   font-weight:bold;
                 ">${display || '?'}</span>
               </div>`;
    } else {
      html += `<div style="${cellStyle(`color:${getColor(ci)};font-size:1.6rem;`)}">${val ?? ''}</div>`;
    }
  });

  html += `</div>`;
  return html;
}


function buildTableHTML(question, studentValues, mode) {
  const structure = question.tableStructure;
  const correctAnswers = question.answer || [];

  // figure out total columns from the widest row
  const totalCols = Math.max(...structure.map(r => r.length));

  let answerIdx = 0;

  const tableStyle = `
    border-collapse: collapse;
    border: 2px solid black;
    font-size: 1.1em;
    width: auto;
    min-width: 250px;
  `;

  const wrapStyle = `
    display: block;
    background: #fff;
    border-radius: 10px;
    padding: 12px;
    border: 1px solid #ddd;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  `;

  let html = `<div style="${wrapStyle}"><table style="${tableStyle}">`;

  structure.forEach((row, rowIndex) => {
    html += `<tr>`;

    // single cell row = colspan
    if (row.length === 1) {
      html += `<td colspan="${totalCols}"
        style="border:2px solid black;padding:8px 16px;
               text-align:center;font-weight:bold;
               background:#f0f0f0;">
        ${row[0]}
      </td>`;
      html += `</tr>`;
      return;
    }

    row.forEach((cell, cellIndex) => {
      const isHeader = rowIndex === 0 || cellIndex === 0;

      if (cell === 'INPUT') {
        const filled   = (studentValues[answerIdx] || '').trim().toLowerCase();
        const correct  = (correctAnswers[answerIdx] || '').trim().toLowerCase();
        const isRight  = filled === correct;
        const display  = mode === 'correct'
          ? (correctAnswers[answerIdx] || '')
          : (studentValues[answerIdx] || '');

        const bgColor  = mode === 'correct'
          ? '#d4edda'
          : (isRight ? '#d4edda' : '#f8d7da');
        const txtColor = mode === 'correct'
          ? '#155724'
          : (isRight ? '#155724' : '#721c24');

        answerIdx++;

        html += `<td style="border:2px solid black;padding:8px;text-align:center;min-width:70px;">
                   <span style="
                     display:inline-flex;
                     align-items:center;
                     justify-content:center;
                     min-width:55px;
                     height:36px;
                     background:${bgColor};
                     color:${txtColor};
                     border-radius:6px;
                     font-weight:bold;
                     font-size:1em;
                   ">${display || '?'}</span>
                 </td>`;
      } else if (cell === '' && rowIndex > 0 && cellIndex > 0) {
        // green empty cell
        html += `<td style="border:2px solid black;padding:8px;
                             text-align:center;background:#81D486;
                             min-width:60px;">&nbsp;</td>`;
      } else {
        // normal or header cell
        html += `<td style="border:2px solid black;padding:8px;
                             text-align:center;min-width:60px;
                             ${isHeader ? 'background:#f0f0f0;font-weight:bold;' : ''}">
                   ${cell}
                 </td>`;
      }
    });

    html += `</tr>`;
  });

  html += `</table></div>`;
  return html;
}
// Helper function to save data in local storage under the unique key
function saveToLocalStorage (key, value) {
  let storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {}
  storageData[key] = value
  localStorage.setItem(uniqueKey, JSON.stringify(storageData))
}

// Helper function to get data from local storage under the unique key
function getFromLocalStorage (key) {
  let storageData = JSON.parse(localStorage.getItem(uniqueKey)) || {}
  return storageData[key]
}

// Fetch the questions from the JSON file
fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    // Get the selected topic from the URL
    const urlParams = new URLSearchParams(window.location.search)
    topicName = urlParams.get('topic') // Store topic name for later use

    // Find the questions for the selected topic
    const selectedTopic = data.topics.find(t => t.heading === topicName)

    if (selectedTopic) {
      questions = selectedTopic.questions // Access the questions array for the selected topic
      count = questions.length

      // Store total number of questions
      saveToLocalStorage(topicName + '_totalQuestions', count)

      // Load the heading from the selected topic
      const headingElement = document.getElementById('heading')
      if (headingElement) {
        headingElement.innerText = topicName || 'PS' // Set default heading if not provided
      }
      loadButtons()
      loadQuestion(i)

      // FIXED: Store ALL topics from the JSON file, not just the selected one
      saveToLocalStorage('topics', data.topics)
      
      // Also store the current topic data for reference
      saveToLocalStorage(topicName + '_topicData', selectedTopic)
    } else {
      const headingElement = document.getElementById('heading')
      const buttonContainer = document.getElementById('buttonContainer')
      if (headingElement) {
        headingElement.innerText = 'Topic not found'
      }
      if (buttonContainer) {
        buttonContainer.innerHTML = 'No questions available for this topic.'
      }
    }
  })

function loadButtons () {
  var buttonContainer = document.getElementById('buttonContainer')
  if (!buttonContainer) {
    console.error('buttonContainer element not found')
    return
  }
  
  buttonContainer.innerHTML = '' // Clear previous buttons
  for (var j = 0; j < questions.length; j++) {
    var btn = document.createElement('button')
    btn.className = 'btnButton btn smallbtn'
    btn.innerHTML = 'Q' + (j + 1)
    btn.setAttribute('onclick', 'abc(' + (j + 1) + ')')

    // Check if the topic has been completed and disable the button if necessary
    if (getFromLocalStorage(topicName + '_completed')) {
      btn.classList.add('disabled-btn')
      btn.disabled = true
    }

    buttonContainer.appendChild(btn)
  }
  // Update button styles based on answered questions
  updateButtonStyles()
}

//////////////for rendering fraction inputs//////////////////
function createDropdown(optionsArray) {
  const select = document.createElement('select');
  select.className = 'answer-input dropdown-input';

  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = 'Select';
  select.appendChild(defaultOption);

  optionsArray.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt;
    option.textContent = opt;
    select.appendChild(option);
  });

  select.addEventListener('change', () => {
    handleInputAnswerChange();
  });

  return select;
}

function renderQuestionText (questionParts, questionElement) {
  if (!questionElement) {
    console.error('questionElement is null')
    return
  }
  
  questionElement.innerHTML = '' // Clear old content

  questionParts.forEach(part => {
    if (typeof part === 'string') {
      // Create a temporary div to parse HTML content
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = part

      // If the string contains HTML tags, append as HTML
      if (part.includes('<') && part.includes('>')) {
        // Append all child nodes from the temporary div
        while (tempDiv.firstChild) {
          questionElement.appendChild(tempDiv.firstChild)
        }
      } else {
        // Plain text, append as text node
        questionElement.appendChild(document.createTextNode(part))
      }
    } else if (part.fraction) {
      const { whole, numerator, denominator } = part.fraction

      const span = document.createElement('span')
      span.className = 'mixed-fraction'

      if (whole !== undefined && whole !== '') {
        span.innerHTML = `
          <span class="whole">${whole}</span>
          <span class="fraction">
            <span class="numerator">${numerator}</span>
            <span class="denominator">${denominator}</span>
          </span>
        `
      } else {
        // Simple fraction only
        span.innerHTML = `
            <span class="whole">&nbsp;</span>

          <span class="fraction">
            <span class="numerator">${numerator}</span>
            <span class="denominator">${denominator}</span>
          </span>
        `
      }
      questionElement.appendChild(span)
    }
  })
}

function loadTableQuestion(randomQuestion, optionsElement, index) {
  // Clear and set up the options element for table display
  optionsElement.innerHTML = '';
  optionsElement.style.display = 'flex';
  optionsElement.style.flexDirection = 'column';
  optionsElement.style.alignItems = 'center';
  optionsElement.style.gap = '15px';
  optionsElement.classList.add('table-question');

  // Create main container — vertical layout
  var mainContainer = document.createElement('div');
  mainContainer.style.display = 'flex';
  mainContainer.style.flexDirection = 'column';
  mainContainer.style.width = '100%';
  mainContainer.style.alignItems = 'center';
  mainContainer.style.gap = '15px';

  // Question text on TOP
  var questionContainer = document.createElement('div');
  questionContainer.className = 'question-container';
  questionContainer.style.width = '100%';
  questionContainer.style.display = 'flex';
  questionContainer.style.flexWrap = 'wrap';
  questionContainer.style.justifyContent = 'center';
  questionContainer.style.alignItems = 'center';
  questionContainer.style.gap = '5px';
  questionContainer.style.fontSize = '1.5em';
  questionContainer.style.textAlign = 'center';
  questionContainer.style.padding = '0';

  // Display the question text
  if (randomQuestion.question) {
    // Handle question text formatting (for fractions and regular text)
    if (Array.isArray(randomQuestion.question)) {
      renderQuestionText(randomQuestion.question, questionContainer);
    } else {
      questionContainer.innerHTML = randomQuestion.question;
    }
  }

  // Create table container (right side - 45%)
 var tableContainer = document.createElement('div');
  tableContainer.className = 'table-container';
  tableContainer.style.width = '50%';
  tableContainer.style.display = 'flex';
  tableContainer.style.justifyContent = 'center';
  tableContainer.style.alignItems = 'center';

  // Create the table element
  var table = document.createElement('table');
  table.style.borderCollapse = 'collapse';
  table.style.border = '2px solid black';
  table.style.fontSize = '1.1em';
  table.style.width = '100%';
  table.style.maxWidth = '90%';

  let inputIndex = 0;

  // Process each row in the table structure
  randomQuestion.tableStructure.forEach((row, rowIndex) => {
    var tr = document.createElement('tr');

    // If row has only 1 cell, span it across all columns
     const totalCols = randomQuestion.tableStructure[1]
      ? randomQuestion.tableStructure[1].length
      : row.length;

    if (row.length === 1) {
      var td = document.createElement('td');
      td.setAttribute('colspan', totalCols);
      td.style.border = '2px solid black';
      td.style.padding = '2%';
      td.style.textAlign = 'center';
      td.style.fontWeight = 'bold';
      td.style.backgroundColor = '#f0f0f0';
      td.innerHTML = row[0];
      tr.appendChild(td);
      table.appendChild(tr);
      return; // skip the forEach below
    }
    row.forEach((cell, cellIndex) => {
      var td = document.createElement('td');
      td.style.border = '2px solid black';
      td.style.padding = '2%';
      td.style.textAlign = 'center';
      td.style.minWidth = '60px';
      td.style.minHeight = '45px';
      
      // Style header row and column differently
      if (rowIndex === 0 || cellIndex === 0) {
        td.style.backgroundColor = '#f0f0f0';
        td.style.fontWeight = 'bold';
      }

      if (cell === 'INPUT') {
        // Create input field for table cell
        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'answer-input table-input';
        input.style.width = '55px';
        input.style.height = '35px';
        input.style.textAlign = 'center';
        input.style.border = '1px solid #007bff';
        input.style.borderRadius = '6px';
        // input.style.border = '1px solid #007bff';
        // input.style.borderRadius = '4px';
        input.style.fontSize = '1.1em';
        input.style.backgroundColor = 'white';
        
        // Add event listener for input changes
        input.addEventListener('input', function() {
          handleInputAnswerChange();
        });

        td.appendChild(input);
        inputIndex++;
      } else if (cell === '' && rowIndex > 0 && cellIndex > 0) {
        // Empty cells that are not headers - style them as gray/disabled
        td.style.backgroundColor = '#81D486';
        td.style.color = '';
        td.innerHTML = '&nbsp;'; // Non-breaking space to maintain cell structure
      } else {
        // Regular text cell (headers or filled cells)
        td.innerHTML = cell;
      }
      
      tr.appendChild(td);
    });
    
    table.appendChild(tr);
  });

  tableContainer.appendChild(table);

  // Add both containers to main container
  mainContainer.appendChild(questionContainer);
  mainContainer.appendChild(tableContainer);

  // Add main container to options element
  optionsElement.appendChild(mainContainer);

  // Restore previous answers for table inputs
  var previouslyEntered = Ansgiven[index];
  if (previouslyEntered && Array.isArray(previouslyEntered)) {
    let inputs = tableContainer.querySelectorAll('.table-input');
    inputs.forEach((input, idx) => {
      if (previouslyEntered[idx] !== undefined && previouslyEntered[idx] !== '') {
        input.value = previouslyEntered[idx];
      }
    });
  }
}


function renderAdditionQuestion(question, optionsElement, index) {
  optionsElement.innerHTML = "";
  optionsElement.style.display = "flex";
  optionsElement.style.justifyContent = "center";
  optionsElement.style.alignItems = "center";
  optionsElement.style.gridTemplateColumns = "";

  const cols = Math.max(
    (question.layout.carry || []).length,
    question.layout.top.length,
    question.layout.bottom.length,
    question.layout.result.length
  );

  const grid = document.createElement("div");
  grid.className = "addition-grid";
  grid.style.setProperty("--cols", cols);

  let inputIndex = 0;

  const normalize = (arr = []) => {
    const copy = [...arr];
    while (copy.length < cols) copy.unshift(null);
    return copy;
  };

  const carry  = normalize(question.layout.carry  || new Array(cols).fill(null));
  const place  = question.layout.place ? normalize(question.layout.place) : null;
  const top    = normalize(question.layout.top);
  const bottom = normalize(question.layout.bottom);
  const result = normalize(question.layout.result);

  // Column colors (cycles: red, purple, black, orange, blue...)
  const colColors = ["#e53935","#7b1fa2","#212121","#e65100","#1565c0","#2e7d32"];

  function getColor(colIndex) {
    return colColors[colIndex % colColors.length];
  }

  /* ===== Carry Row ===== */
  grid.appendChild(document.createElement("div")); // sign placeholder

  carry.forEach((val, colIdx) => {
    const cell = document.createElement("div");
    cell.className = "cell carry";
    if (val === "_") {
      const input = document.createElement("input");
      input.className = "addition-input carry-input answer-input";
      input.maxLength = 2;
      input.addEventListener("input", handleInputAnswerChange);
      cell.appendChild(input);
    } else {
      cell.innerText = val ?? "";
    }
    grid.appendChild(cell);
  });

  /* ===== Place Value Row ===== */
  if (place) {
    grid.appendChild(document.createElement("div")); // sign placeholder
    place.forEach((val, colIdx) => {
      const cell = document.createElement("div");
      cell.className = "cell place";
      cell.innerText = val ?? "";
      cell.style.color = getColor(colIdx);
      grid.appendChild(cell);
    });
  }

  /* ===== Top Row ===== */
  grid.appendChild(document.createElement("div")); // sign placeholder

  top.forEach((val, colIdx) => {
    const cell = document.createElement("div");
    cell.className = "cell digit";
    cell.style.color = getColor(colIdx);
    if (val === "_") {
      const input = document.createElement("input");
      input.className = "addition-input answer-input";
      input.maxLength = 1;
      input.addEventListener("input", handleInputAnswerChange);
      cell.appendChild(input);
    } else {
      cell.innerText = val ?? "";
    }
    grid.appendChild(cell);
  });

  /* ===== Bottom Row ===== */
  const signCell = document.createElement("div");
  signCell.className = "cell plus";
  signCell.innerText = question.layout.sign || "+";
  grid.appendChild(signCell);

  bottom.forEach((val, colIdx) => {
    const cell = document.createElement("div");
    cell.className = "cell digit";
    cell.style.color = getColor(colIdx);
    if (val === "_") {
      const input = document.createElement("input");
      input.className = "addition-input answer-input";
      input.maxLength = 1;
      input.addEventListener("input", handleInputAnswerChange);
      cell.appendChild(input);
    } else {
      cell.innerText = val ?? "";
    }
    grid.appendChild(cell);
  });

  /* ===== Separator Line ===== */
  const line = document.createElement("div");
  line.className = "addition-line";
  line.style.gridColumn = `1 / span ${cols + 1}`;
  grid.appendChild(line);

  /* ===== Result Row ===== */
  grid.appendChild(document.createElement("div")); // sign placeholder

  result.forEach((val, colIdx) => {
    const cell = document.createElement("div");
    cell.className = "cell result";
    if (val === "_") {
      const input = document.createElement("input");
      input.className = "addition-input answer-input";
      input.maxLength = 1;
      input.addEventListener("input", handleInputAnswerChange);
      cell.appendChild(input);
    } else {
      cell.innerText = val ?? "";
      cell.style.color = getColor(colIdx);
    }
    grid.appendChild(cell);
  });

  optionsElement.appendChild(grid);

  /* ===== Restore saved answers ===== */
  const saved = Ansgiven[index];
  if (saved && Array.isArray(saved)) {
    grid.querySelectorAll('.addition-input:not(.carry-input)').forEach((inp, i) => {
      inp.value = saved[i] || '';
    });
  }
}

function loadQuestion (index) {
  var randomQuestion = questions[index]

  if (!randomQuestion) {
    console.error('No question found at index:', index)
    return
  }

  // Set question text - but handle input and table questions differently
  var questionElement = document.getElementById('question')
  if (!questionElement) {
    console.error('question element not found')
    return
  }

  // For input questions and table questions, clear the question element since question will be shown in the input area
  if ((randomQuestion.input && Array.isArray(randomQuestion.input)) || randomQuestion.displayType === 'table') {
    questionElement.innerHTML = '';
  } else {
    // Regular question handling for option-based questions only
    if (Array.isArray(randomQuestion.question)) {
      renderQuestionText(randomQuestion.question, questionElement)
    } else {
      questionElement.innerHTML = randomQuestion.question
    }
  }

  // Display question image in picdiv
  var picDiv = document.getElementById('picdiv')
  if (picDiv) {
    picDiv.innerHTML = '' // Clear previous content

    if (randomQuestion.image) {
      const element = document.querySelector('.question-image-area')
      if (element) element.style.display = 'block'
      picDiv.style.display = 'flex'
      const questionQuentent = document.querySelector('.question-content')
      if (questionQuentent) questionQuentent.style.display = 'flex'
      var questionImage = document.createElement('img')
      questionImage.src = randomQuestion.image
      questionImage.alt = 'Question Image'
      questionImage.style.maxWidth = '90%'
      questionImage.style.maxHeight = '250px'
      questionImage.style.objectFit = 'contain'
      questionImage.style.borderRadius = '8px'
      picDiv.appendChild(questionImage)
    } else {
      // Display placeholder text if no image
      picDiv.style.display = 'none'
      const element = document.querySelector('.question-image-area')
      if (element) element.style.display = 'none'

      const questionQuentent = document.querySelector('.question-content')
      if (questionQuentent) questionQuentent.style.display = 'block'
    }
  }

  // Check if there is a sound associated with the question
  if (randomQuestion.questionSound) {
    var soundButton = document.createElement('button')
    soundButton.className = 'btn btn-sound'
    soundButton.innerText = '🔊 Play Sound'
    soundButton.onclick = function () {
      var sound = new Audio(randomQuestion.questionSound)
      sound.play()
    }
    // Only add sound button for non-input questions
    if (!((randomQuestion.input && Array.isArray(randomQuestion.input)) || randomQuestion.displayType === 'table')) {
      questionElement.appendChild(soundButton)
    }
  }

  // Get options element
  var optionsElement = document.getElementById('options')
  if (!optionsElement) {
    console.error('options element not found')
    return
  }
  
  optionsElement.innerHTML = '' // Clear existing options
  if (randomQuestion.type === "addition") {
    renderAdditionQuestion(randomQuestion, optionsElement, index);
    updateButtonVisibility();
    updateButtonStyles();
    updateButtonText();
    return;
  }

  // Check if this question has input fields instead of options
  if (randomQuestion.input && Array.isArray(randomQuestion.input)) {
    // Handle input type questions (including tables)
    loadInputQuestion(randomQuestion, optionsElement, index)
  } else if (randomQuestion.options) {
    // Handle regular option-based questions
    loadOptionQuestion(randomQuestion, optionsElement, index)
  }

  // Update button visibility based on whether an answer is selected
  updateButtonVisibility()
  // Update button styles
  updateButtonStyles()
  // Update the Next button or Submit Answers button
  updateButtonText()
}

function loadInputQuestion(randomQuestion, optionsElement, index) {

  /* ---------- TABLE QUESTIONS ---------- */
  if (randomQuestion.displayType === 'table' && randomQuestion.tableStructure) {
    loadTableQuestion(randomQuestion, optionsElement, index);
    return;
  }

  optionsElement.innerHTML = '';
  optionsElement.style.display = 'flex';
  optionsElement.style.flexDirection = 'column';
  optionsElement.style.alignItems = 'center';
  optionsElement.classList.add('input-question');

  const questionContainer = document.createElement('div');
  questionContainer.className = 'question-container';
  questionContainer.style.display = 'flex';
  questionContainer.style.flexWrap = 'wrap';
  questionContainer.style.justifyContent = 'center';
  questionContainer.style.alignItems = 'center';
  questionContainer.style.gap = '6px';
  questionContainer.style.fontSize = '1.4em';
  questionContainer.style.fontWeight = 'bold';
  questionContainer.style.marginBottom = '20px';

  let inputIndex = 0;

  /* =========================================================
     STRING QUESTION (simple inputs + dropdowns)
  ========================================================= */
  if (typeof randomQuestion.question === 'string') {

    const brParts = randomQuestion.question.split('<br>');

    brParts.forEach((line, lineIdx) => {

      // Split by BOTH dropdown and input placeholders
      const tokenRegex = /(<sup>______<\/sup>|<drop>______<\/drop>|______)/g;

      const parts = line.split(tokenRegex);

      parts.forEach(part => {

        // ---------- DROPDOWN ----------
        if (
          part === '<drop>______</drop>' &&
          randomQuestion.type === 'drop-down' &&
          Array.isArray(randomQuestion.operators)
        ) {
          const select = document.createElement('select');
          select.className = 'answer-input dropdown-input';

          const def = document.createElement('option');
          def.value = '';
          def.textContent = 'Select';
          select.appendChild(def);

          randomQuestion.operators.forEach(op => {
            const opt = document.createElement('option');
            opt.value = op;
            opt.textContent = op;
            select.appendChild(opt);
          });

          select.addEventListener('change', handleInputAnswerChange);
          questionContainer.appendChild(select);
          inputIndex++;
        }

        // ---------- SUPERSCRIPT INPUT ----------
else if (part === '<sup>______</sup>') {

  const supWrapper = document.createElement('sup');

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'answer-input sup-input';

  input.style.width = '45px';
  input.style.height = '30px';
  input.style.fontSize = '0.8em';
  input.style.textAlign = 'center';
  input.style.border = '1px solid blue';
  input.style.borderRadius = '4px';
  input.style.padding = '2px';

  input.addEventListener('input', handleInputAnswerChange);

  supWrapper.appendChild(input);
  questionContainer.appendChild(supWrapper);

  inputIndex++;
}


        // ---------- NORMAL INPUT ----------
        else if (part === '______') {
          if (inputIndex < randomQuestion.input.length) {
            addInputField(questionContainer, randomQuestion.input[inputIndex]);
            inputIndex++;
          }
        }

        // ---------- TEXT ----------
        else if (part.trim()) {
          const span = document.createElement('span');
          span.innerHTML = part;
          questionContainer.appendChild(span);
        }
      });

      // Line break
      if (lineIdx < brParts.length - 1) {
        questionContainer.appendChild(document.createElement('br'));
        const lb = document.createElement('div');
        lb.style.flexBasis = '100%';
        questionContainer.appendChild(lb);
      }
    });
  }

  /* =========================================================
     ARRAY QUESTION (fractions etc.)
  ========================================================= */
  else if (Array.isArray(randomQuestion.question)) {

    randomQuestion.question.forEach(part => {

      if (typeof part === 'string') {
        const pieces = part.split('______');

        pieces.forEach((txt, idx) => {
          if (txt) {
            const span = document.createElement('span');
            span.innerHTML = txt;
            questionContainer.appendChild(span);
          }

          if (idx < pieces.length - 1 && inputIndex < randomQuestion.input.length) {
            addInputField(questionContainer, randomQuestion.input[inputIndex]);
            inputIndex++;
          }
        });
      }

      else if (part.fraction) {
        const { whole, numerator, denominator } = part.fraction;
        const span = document.createElement('span');
        span.className = 'mixed-fraction';
        span.innerHTML = `
          <span class="whole">${whole || '&nbsp;'}</span>
          <span class="fraction">
            <span class="numerator">${numerator}</span>
            <span class="denominator">${denominator}</span>
          </span>
        `;
        questionContainer.appendChild(span);
      }
    });
  }

  optionsElement.appendChild(questionContainer);

  /* =========================================================
     RESTORE PREVIOUS ANSWERS
  ========================================================= */
  const previous = Ansgiven[index];
  if (Array.isArray(previous)) {
    const inputs = questionContainer.querySelectorAll('.answer-input');
    inputs.forEach((el, i) => {
      if (previous[i] !== undefined) {
        el.value = previous[i];
      }
    });
  }
}




function addInputField(container, inputField) {
  let inputElement = createInputElement(inputField);
  container.appendChild(inputElement);
}

// Helper function to create input element
function createInputElement(inputField) {
  let inputElement = document.createElement('input');
  inputElement.type = 'text';
  inputElement.className = 'answer-input';
  // inputElement.placeholder = inputField.operand; 
  inputElement.style.padding = '8px';
  inputElement.style.fontSize = '1em';
  inputElement.style.border = '2px solid #ccc';
  inputElement.style.borderRadius = '6px';
  inputElement.style.textAlign = 'center';
  inputElement.style.width = '200px';
  inputElement.style.maxWidth = '100px';

  // Event listener to capture changes
  inputElement.addEventListener('input', function() {
    handleInputAnswerChange();
  });

  return inputElement;
}

function loadOptionQuestion (randomQuestion, optionsElement, index) {
  // Check if any option has an image
  var hasImageOptions = randomQuestion.options.some(option => option.image)
  var hasTextOnlyOptions = randomQuestion.options.every(option => !option.image)

  // Apply layout based on content
  if (hasImageOptions) {
    optionsElement.style.display = 'grid'
    optionsElement.style.gridTemplateColumns = 'repeat(2, 1fr)' // Two columns per row
    optionsElement.style.gap = '1rem' // Space between grid items
    optionsElement.style.justifyContent = 'center'
    optionsElement.classList.remove('text-only')
  } else if (hasTextOnlyOptions) {
    optionsElement.classList.add('text-only')
    optionsElement.classList.remove('input-question')
  }

  var selectedLi = null
  var defaultBackgroundColor = '#699e19'

  // Iterate through the options and display them
  randomQuestion.options.forEach(function (option, idx) {
    var li = document.createElement('li')
    li.classList.add('option-container')
    li.setAttribute('onclick', 'optionContainer()')
    li.onclick = function () {
      // If there is already a selected li, remove its style
      if (selectedLi) {
        selectedLi.style.border = ''
      }

      // Add the border to the clicked li
      // li.style.border = "3px solid #007bff";
      // li.style.borderRadius = "8px";

      // Update the selectedLi variable to the currently clicked li
      selectedLi = li
    }

    // Create the radio button for the option
    var radioButton = document.createElement('input')
    radioButton.type = 'radio'
    radioButton.name = 'answer'
    radioButton.value = idx
    radioButton.style.display = 'none' // Hide the radio button

    if (option.image) {
      // Create the image element for the option
      var optionWithImage = document.getElementById('options')
      if (optionWithImage) {
        optionWithImage.style.gap = '1rem'
      }
      var optionImage = document.createElement('img')
      optionImage.src = option.image
      optionImage.alt = 'Option Image'
      optionImage.style.width = '100%'
      // optionImage.style.maxWidth = '250px'
      optionImage.style.maxHeight = '100px'
      // optionImage.style.borderRadius = "12px";
      optionImage.style.cursor = 'pointer'

      optionImage.onclick = function () {
        radioButton.checked = true
        optionImage.style.border = '3px solid #007bff'
        handleAnswerChange() // Call the answer change handler
      }

      optionImage.onmouseover = function () {
        if (option.sound) {
          playOptionSound(option.sound)
        }
      }

      optionImage.onmouseout = function () {
        if (!radioButton.checked) {
          optionImage.style.border = 'none'
        }
      }

      // Append the image to the list item
      li.appendChild(optionImage)
    } else {
      var selectedButton = null
      var defaultBackgroundColor = '#699e19'

      var optionWithText = document.getElementById('options')
      if (optionWithText) {
        optionWithText.style.display = 'grid'
        // optionWithText.style.flexDirection = "column";
      }

      var optionTextButton = document.createElement('button')

      optionTextButton.className = 'btnOption'
      // optionTextButton.innerHTML = option.text

      //////////////// for Inserting fraction in options ///////////////
      if (option.fraction) {
        const { whole, numerator, denominator } = option.fraction
        optionTextButton.innerHTML = `
    <span class="mixed-fraction">
      <span class="whole">${whole}</span>
      <span class="fraction">
        <span class="numerator">${numerator}</span>
        <span class="denominator">${denominator}</span>
      </span>
    </span>
  `
      } else {
        optionTextButton.innerHTML = option.text
      }
      // optionTextButton.style.marginBottom = "20px";
      optionTextButton.onclick = function () {
        radioButton.checked = true // Select the corresponding radio button

        // Reset all option buttons
        var allOptionButtons = document.querySelectorAll('.btnOption')
        allOptionButtons.forEach(btn => {
          btn.style.backgroundColor = ''
          btn.style.border = ''
        })

        // Highlight selected button
        optionTextButton.style.backgroundColor = '#e3f2fd'
        optionTextButton.style.border = '2px solid #007bff'
        optionTextButton.style.color = 'black'

        selectedButton = optionTextButton
        handleAnswerChange() // Call the answer change handler
      }

      // Append the text button to the list item
      li.appendChild(optionTextButton)
    }

    // Append the radio button to the list item
    li.appendChild(radioButton)

    // Append the list item to the options container
    optionsElement.appendChild(li)
  })

  // Restore previously selected answer if exists
  var previouslySelected = Ansgiven[index]
  if (previouslySelected !== null && previouslySelected !== undefined) {
    var previouslySelectedElement = optionsElement.querySelector(
      'input[name="answer"][value="' + previouslySelected + '"]'
    )
    if (previouslySelectedElement) {
      previouslySelectedElement.checked = true

      // Find the corresponding button or image based on the index
      var previouslySelectedLi = previouslySelectedElement.closest('li')

      // Apply styling to the previously selected option
      if (previouslySelectedLi) {
        previouslySelectedLi.style.border = '3px solid #007bff'
        previouslySelectedLi.style.borderRadius = '8px'
        selectedLi = previouslySelectedLi // Update selectedLi with the previously selected element

        // If it's a text option, highlight the button
        var textButton = previouslySelectedLi.querySelector('.btnOption')
        if (textButton) {
          textButton.style.backgroundColor = '#e3f2fd'
          textButton.style.border = '2px solid #007bff'
          textButton.style.color = 'black'
        }
      }
    }
  }
}

function handleInputAnswerChange () {
  // Show the Submit Answer button and hide the Next button when input is entered
  const subbtn = document.getElementById('subbtn')
  const nextbtn = document.getElementById('nextbtn')
  if (subbtn) subbtn.style.display = 'inline-block'
  if (nextbtn) nextbtn.style.display = 'none'
}

function playOptionSound (option) {
  var sound = new Audio(option)
  sound.play()
}

function capitalizeFirstLetter (string) {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

function getOptionLabel (option) {
  if (option.endsWith && option.endsWith('.mp3')) {
    var label = option.split('/').pop().replace('.mp3', '')
    return capitalizeFirstLetter(label)
  }
  return option.text || option
}

function handleAnswerChange () {
  // Show the Submit Answer button and hide the Next button when an answer is selected
  const subbtn = document.getElementById('subbtn')
  const nextbtn = document.getElementById('nextbtn')
  if (subbtn) subbtn.style.display = 'inline-block'
  if (nextbtn) nextbtn.style.display = 'none'
}

function newques () {
  // Save the answer for the current question
  saveCurrentAnswer()

  if (i === count - 1) {
    const questiondiv = document.getElementById('questiondiv')
    if (questiondiv) {
      questiondiv.style.textAlign = 'center'
    }

    // Display results
    displayResults()

    // Hide buttonContainer
    const buttonContainer = document.getElementById('buttonContainer')
    if (buttonContainer) {
      buttonContainer.style.display = 'none'
    }
  } else {
    // Move to the next question
    i++
    loadQuestion(i)
    const result = document.getElementById('result')
    const subbtn = document.getElementById('subbtn')
    const nextbtn = document.getElementById('nextbtn')
    
    if (result) result.innerHTML = ''
    if (subbtn) subbtn.style.display = 'inline-block'
    if (nextbtn) nextbtn.style.display = 'none'

    // Update button visibility and styles
    updateButtonVisibility()
    updateButtonStyles()
  }
}

// Save the answer for the current question
function saveCurrentAnswer() {
  var currentQuestion = questions[i];

  if (currentQuestion.type === "addition") {
    var inputs = document.querySelectorAll('.addition-input:not(.carry-input)');
    var inputAnswers = [];
    var hasAnswer = false;
    inputs.forEach(function(input) {
      var value = input.value.trim();
      inputAnswers.push(value);
      if (value !== '') hasAnswer = true;
    });
    Ansgiven[i] = hasAnswer ? inputAnswers : null;
    saveToLocalStorage('Ansgiven', Ansgiven);
    return;
  }

  if (currentQuestion.input && Array.isArray(currentQuestion.input)) {
    // Handle input type questions
    var inputs = document.querySelectorAll('.answer-input, .dropdown-input');
    var inputAnswers = [];
    var hasAnswer = false;

    inputs.forEach(function(input) {
      var value = input.value.trim().toLowerCase().replace(/,/g, ''); // strip commas
      inputAnswers.push(value);
      if (value !== '') {
        hasAnswer = true;
      }
    });

    Ansgiven[i] = hasAnswer ? inputAnswers : null;
  } else {
    // Handle regular option-based questions
    var selectedAnswer = document.querySelector('input[name="answer"]:checked');
    if (selectedAnswer) {
      Ansgiven[i] = parseInt(selectedAnswer.value); // Store answer as an index
    } else {
      Ansgiven[i] = null; // Mark as not answered
    }
  }

  console.log('score', score);
  saveToLocalStorage('Ansgiven', Ansgiven); // Save the updated answers array to local storage
}

// Add this helper function at the top of your file, after the existing helper functions
// Replace the existing formatFractionForDisplay function with this updated version
function formatFractionForDisplay(option) {
  if (option && option.fraction) {
    const { whole, numerator, denominator } = option.fraction;
    
    // Create HTML structure for visual fraction display
    let fractionHTML = '<span class="display-fraction">';
    
    if (whole !== undefined && whole !== '' && whole !== null) {
      // Mixed fraction: whole number + fraction
      fractionHTML += `
        <span class="whole-part">${whole}</span>
        <span class="fraction-part">
          <span class="numerator">${numerator}</span>
         
          <span class="denominator">${denominator}</span>
        </span>
      `;
    } else {
      // Simple fraction only
      fractionHTML += `
        <span class="fraction-part">
          <span class="numerator">${numerator}</span>

          <span class="denominator">${denominator}</span>
        </span>
      `;
    }
    
    fractionHTML += '</span>';
    return fractionHTML;
  }
  return option.text || option;
}

// Also update the displayResults function to properly handle HTML content
// Replace the section where you build the pageDiv content with this:

function displayResults() {
  // Calculate the score based on saved answers
  score = Ansgiven.reduce((total, answer, index) => {
    const q = questions[index];
    if (q.options) {
      return answer === q.answer ? total + 1 : total;
    } else if (q.displayType === "table") {
      if (!answer || !Array.isArray(answer)) return total;
      const norm = v => String(v).replace(/,/g, '').toLowerCase().trim();
      const allCorrect = q.answer.every((correct, idx) =>
        norm(answer[idx] || '') === norm(correct)
      );
      return allCorrect ? total + 1 : total;
    } else if (q.type === "addition") {
      // Only check result row — answer array has only result digits
      if (!answer || !Array.isArray(answer)) return total;
      const allCorrect = q.answer.every((correct, idx) =>
        (answer[idx] || '').trim().toLowerCase() === correct.trim().toLowerCase()
      );
      return allCorrect ? total + 1 : total;
    } else {
      const normalizedAnswer = Array.isArray(answer) ? answer.map(a => String(a).replace(/,/g, '').toLowerCase()) : answer;
      const normalizedCorrect = Array.isArray(q.answer) ? q.answer.map(a => String(a).replace(/,/g, '').toLowerCase()) : q.answer;
      return (JSON.stringify(normalizedAnswer) === JSON.stringify(normalizedCorrect)) ? total + 1 : total;
    }
  }, 0);

  console.log("score", score);

  // Save score and completion status to local storage
  saveToLocalStorage(topicName + '_score', score);
  saveToLocalStorage(topicName + '_completed', 'true'); // Mark topic as completed

  // Hide certain elements with null checks
  const questionBackground = document.getElementById("question_background");
  const question = document.getElementById("question");
  const nextbtn = document.getElementById("nextbtn");
  const result = document.getElementById("result");
  const options = document.getElementById("options");
  const head = document.getElementById("head");
  
  if (questionBackground) questionBackground.style.display = "none";
  if (question) question.style.display = "none";
  if (nextbtn) nextbtn.style.display = "none";
  if (result) result.style.display = "none";
  if (options) options.style.display = "none";
  if (head) head.innerHTML = "Check Your Answers";
  const element = document.querySelector('.question-content');
  element.style.display= 'flex';
  const element1 = document.querySelector('.question-image-area');
  element1.style.display= 'block';


  // Calculate percentage and feedback message
  var percentage = Math.round((score / questions.length) * 100); // Round percentage for cleaner display
  var progressBarColor = "";
  var feedbackMessage = "";
  
  if (percentage <= 40) {
    progressBarColor = "#F28D8D"; /* Dark Pastel Red */
    feedbackMessage = "You may need more practice.";
  } else if (percentage > 40 && percentage <= 70) {
    progressBarColor = "#6C8EBF"; /* Dark Pastel Blue */
    feedbackMessage = "Well done!";
  } else if (percentage > 70) {
    progressBarColor = "#B5E7A0"; /* Dark Pastel Green */
    feedbackMessage = "Excellent job!";
  }

  // Set up feedback section
  var mainDiv = document.getElementsByClassName("maindiv")[0];

  if (mainDiv) {
    mainDiv.style.display = 'flex';
  } else {
    console.error('No element with class "maindiv" found');
  }

  const picdiv = document.getElementById("picdiv");
  if (picdiv) {
    picdiv.classList.remove("col-md-12");
    picdiv.classList.remove("col-lg-12");
    picdiv.classList.remove("col-sm-12");
    picdiv.classList.remove("col-xs-12");
    picdiv.classList.add("col-md-7");
    picdiv.classList.add("col-lg-7");
    picdiv.classList.add("col-sm-7");
    picdiv.classList.add("col-xs-7");
    picdiv.style.backgroundColor = "#B7A0D0"; /* Dark Pastel Lavender */
    picdiv.style.fontSize = "1.8rem"; /* Larger font size for feedback */
    picdiv.style.textAlign = "center";
    picdiv.style.color = "#333"; /* Darker color for text */
    picdiv.style.display = "block";
  }

  var Dis = "<br><br><br><br><br>Thank you for participating.<br><br>Score: " + score + "/" + questions.length + "<br><br>";
  
  // Updated home link to redirect to index.html instead of just showing "Next"
  var home = "<a href='index.html'><b class='btn btn-success next-btn-progress'>Next</b></a><br>";
  
  // FIXED: Properly structured progress bar HTML with correct Bootstrap classes
  var progressBarHTML = `
    <div class="progress" style="margin: 20px 0; height: 30px; background-color: #e9ecef; border-radius: 15px; overflow: hidden;">
      <div class="progress-bar" 
           role="progressbar" 
           aria-valuenow="${percentage}" 
           aria-valuemin="0" 
           aria-valuemax="100" 
           style="width: ${percentage}%; 
                  background-color: ${progressBarColor}; 
                  height: 100%; 
                  display: flex; 
                  align-items: center; 
                  justify-content: center; 
                  color: white; 
                  font-weight: bold; 
                  font-size: 16px;
                  transition: width 0.6s ease;">
        ${percentage}%
      </div>
    </div>
  `;
  
  // var content = Dis + feedbackMessage + "<br>" + progressBarHTML + home;
   var content = Dis + feedbackMessage + "<br><div class='progress'> <div class='progress-bar' role='progressbar' aria-valuenow='" + percentage + "' aria-valuemin='0' aria-valuemax='100' style='width:" + percentage + "%;background-color:" + progressBarColor + ";'> </div></div>" + home;

  // Store the results content in local storage with a unique key
  saveToLocalStorage(topicName + '_results_content', content);

  // Display the feedback content in picdiv
  if (picdiv) {
    picdiv.innerHTML = content;
  }

  // Prepare question and answer details for review
  var questionContent = "";
  const questiondiv = document.getElementById("questiondiv");
  if (questiondiv) {
    questiondiv.classList.remove("input");
    questiondiv.style.textAlign = "left";
    questiondiv.style.color = "black";
    questiondiv.style.fontSize = "18px";
    questiondiv.innerHTML = ""; // Clear previous content
  }

  // Build detailed question review
  for (var j = 0; j < questions.length; j++) {
    var ques = questions[j].question;
    var questionText = "";
    
    // Handle question text formatting (for fractions and regular text)
    if (Array.isArray(ques)) {
      questionText = ques.map(part => {
        if (typeof part === 'string') {
          return part;
        } else if (part.fraction) {
          return formatFractionForDisplay(part);
        }
        return '';
      }).join('');
    } else {
      questionText = ques;
    }

    // Determine correct answer
    var correctAnswer = "";
    if (questions[j].options) {
      // Multiple choice question
      var correctOption = questions[j].options[questions[j].answer];
      if (correctOption) {
        if (correctOption.image) {
          // Handle image option
          correctAnswer = `<img src="${correctOption.image}" alt="Correct Answer" style="max-width: 150px; max-height: 100px; border-radius: 5px; border: 2px solid #28a745;">`;
        } else if (correctOption.fraction) {
          // Handle fraction option
          correctAnswer = formatFractionForDisplay(correctOption);
        } else {
          // Handle text option
          correctAnswer = correctOption.text || correctOption;
        }
      }
    } else {
      // Input question
      correctAnswer = Array.isArray(questions[j].answer) ? 
        questions[j].answer.join(', ') : 
        questions[j].answer;
    }

    // Determine user's answer
    var userAnswer = "";
    var isCorrect = false;
    
    if (Ansgiven[j] !== null && Ansgiven[j] !== undefined) {
      if (questions[j].options) {
        // Multiple choice
        var selectedOption = questions[j].options[Ansgiven[j]];
        if (selectedOption) {
          if (selectedOption.image) {
            // Handle image option
            var borderColor = (Ansgiven[j] === questions[j].answer) ? "#28a745" : "#dc3545";
            userAnswer = `<img src="${selectedOption.image}" alt="Your Answer" style="max-width: 150px; max-height: 100px; border-radius: 5px; border: 2px solid ${borderColor};">`;
          } else if (selectedOption.fraction) {
            // Handle fraction option
            userAnswer = formatFractionForDisplay(selectedOption);
          } else {
            // Handle text option
            userAnswer = selectedOption.text || selectedOption;
          }
        }
        isCorrect = Ansgiven[j] === questions[j].answer;
      } else {
        // Input question
        userAnswer = Array.isArray(Ansgiven[j]) ? 
          Ansgiven[j].join(', ') : 
          Ansgiven[j];
        isCorrect = JSON.stringify(Ansgiven[j]) === JSON.stringify(questions[j].answer);
      }
    } else {
      userAnswer = "Not answered";
    }

    // Color coding for correct/incorrect answers (only for text answers)
    var answerColor = isCorrect ? "#28a745" : "#dc3545"; // Green for correct, red for incorrect
   
    // Build the question review HTML
    // ── ADDITION GRID QUESTION ──
    if (questions[j].displayType === "table") {
      var studentAnswers = (Ansgiven[j] && Array.isArray(Ansgiven[j]))
        ? Ansgiven[j]
        : new Array(questions[j].answer.length).fill('');

      var studentTable = buildTableHTML(questions[j], studentAnswers, 'student');
      var correctTable = buildTableHTML(questions[j], questions[j].answer, 'correct');

      questionContent += `
        <div class="question-review" style="padding:15px;margin-bottom:15px;border-bottom:1px solid #eee;">
          <div style="font-weight:bold;margin-bottom:10px;">
            Question ${j + 1}: ${questionText}
          </div>
          ${questions[j].image
            ? `<div style="margin:10px 0;">
                 <img src="${questions[j].image}" alt="Question Image"
                   style="max-width:300px;max-height:200px;border-radius:5px;">
               </div>`
            : ''}
          <div style="display:flex;flex-direction:row;flex-wrap:nowrap;gap:20px;align-items:flex-start;margin-top:10px;width:100%;">
            <div style="text-align:center;flex:1;">
              <div style="font-weight:bold;margin-bottom:6px;color:#555;font-size:13px;">Correct Answer</div>
              ${correctTable}
            </div>
            <div style="text-align:center;flex:1;">
              <div style="font-weight:bold;margin-bottom:6px;color:#555;font-size:13px;">Your Answer</div>
              ${studentTable}
            </div>
          </div>
          ${questions[j].explanation
            ? `<div style="margin-top:10px;font-style:italic;color:#666;">
                 <strong>Explanation:</strong> ${questions[j].explanation}
               </div>`
            : ''}
        </div>
      `;

    } else if (questions[j].type === "addition") {
      var studentAnswers = (Ansgiven[j] && Array.isArray(Ansgiven[j]))
        ? Ansgiven[j]
        : new Array(questions[j].answer.length).fill('');

      var studentGrid  = buildAdditionGridHTML(questions[j], studentAnswers, 'student');
      var correctGrid  = buildAdditionGridHTML(questions[j], questions[j].answer, 'correct');

      questionContent += `
        <div class="question-review" style="padding:15px;margin-bottom:15px;border-bottom:1px solid #eee;">
          <div style="font-weight:bold;margin-bottom:10px;">
            Question ${j + 1}: ${questionText}
          </div>
          ${questions[j].image
            ? `<div style="margin:10px 0;">
                 <img src="${questions[j].image}" alt="Question Image"
                   style="max-width:300px;max-height:200px;border-radius:5px;">
               </div>`
            : ''}
          <div style="display:flex;flex-direction:row;flex-wrap:nowrap;gap:20px;align-items:flex-start;margin-top:10px;width:100%;">
            <div style="text-align:center;flex:1;">
              <div style="font-weight:bold;margin-bottom:6px;color:#555;font-size:13px;">Correct Answer</div>
              ${correctGrid}
            </div>
            <div style="text-align:center;flex:1;">
              <div style="font-weight:bold;margin-bottom:6px;color:#555;font-size:13px;">Your Answer</div>
              ${studentGrid}
            </div>
          </div>
          ${questions[j].explanation
            ? `<div style="margin-top:10px;font-style:italic;color:#666;">
                 <strong>Explanation:</strong> ${questions[j].explanation}
               </div>`
            : ''}
        </div>
      `;

    } else {
      // ── ALL OTHER QUESTIONS (MCQ, input, table) — your existing code unchanged ──
      questionContent += `
        <div class="question-review" style="padding: 15px; margin-bottom: 15px;">
          <div style="font-weight: bold; margin-bottom: 10px;">
            Question ${j + 1}: ${questionText}
          </div>
          
          ${questions[j].image ? `<div style="margin: 10px 0;"><img src="${questions[j].image}" alt="Question Image" style="max-width: 300px; max-height: 200px; border-radius: 5px;"></div>` : ''}
          
          <div style="margin: 8px 0;">
            <strong>Your Answer:</strong> 
            ${userAnswer.includes('<img') ? userAnswer : `<span style="color: ${answerColor};">${userAnswer}</span>`}
          </div>
          
          <div style="margin: 8px 0;">
            <strong>Correct Answer:</strong> 
            ${correctAnswer.includes('<img') ? correctAnswer : `<span style="color: #28a745;">${correctAnswer}</span>`}
          </div>
          
          ${questions[j].explanation ? `<div style="margin: 8px 0; font-style: italic; color: #666;"><strong>Explanation:</strong> ${questions[j].explanation}</div>` : ''}
        </div>
      `;
    }}

  saveToLocalStorage(topicName + '_question_content', questionContent);

  // Display the question review
  if (questiondiv) {
    picdiv.innerHTML = content;
    questiondiv.innerHTML = questionContent + home;
  }

  // Update button styles to show completion
  updateButtonStyles();
  
  // Disable all question navigation buttons
  var buttons = document.querySelectorAll('.btnButton');
  buttons.forEach(button => {
    button.classList.add('disabled-btn');
    button.disabled = true;
  });
}

function checkAnswer() {
  submitSound.play();

  // Save the answer for the current question
  saveCurrentAnswer();
  
  // Hide submit button and show next button
  document.getElementById("subbtn").style.display = "none";
  document.getElementById("nextbtn").style.display = "inline-block";

  // Update the button styles to mark this question as answered
  updateButtonStyles();
}


function abc(x) {
  // Save the current answer before changing questions
  saveCurrentAnswer();
  i = x - 1;
  loadQuestion(i);
  document.getElementById("result").innerHTML = "";
  document.getElementById("subbtn").style.display = "inline-block";
  document.getElementById("nextbtn").style.display = "none";

  // Update button styles and visibility
  highlightButton(i);
  updateButtonStyles();
}
var isSubmitted = false; 

function updateButtonVisibility() {
  var selectedAnswer = document.querySelector('input[name="answer"]:checked');
  var textAreaAnswer = document.getElementById("answerTextArea");
  var submitButton = document.getElementById("subbtn");
  var nextButton = document.getElementById("nextbtn");

  if (!isSubmitted) {
    // Show Submit button when question loads
    submitButton.style.display = "inline-block";
    nextButton.style.display = "none";
  } else {
    // After submission, hide Submit and show Next button
    submitButton.style.display = "none";
    nextButton.style.display = "inline-block";
  }
}

function submitAnswer() {
  isSubmitted = true; // Mark as submitted
  updateButtonVisibility(); // Update buttons
}

function highlightButton(index) {
  var buttonContainer = document.getElementById("buttonContainer");
  var buttons = buttonContainer.getElementsByTagName("button");

  // Remove highlight from all buttons
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("highlighted-btn");
  }

  // Add highlight to the current button
  if (index >= 0 && index < buttons.length) {
    buttons[index].classList.add("highlighted-btn");
  }
}

function updateButtonStyles() {
  var buttonContainer = document.getElementById("buttonContainer");
  var buttons = buttonContainer.getElementsByTagName("button");

  // Remove "answered-btn" class from all buttons
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("answered-btn");
  }

  // Add "answered-btn" class only after the submit button is clicked
 // Add "answered-btn" class only after the submit button is clicked and input is not empty
 Ansgiven.forEach((answer, index) => {
  console.log("answer", answer)
  if (answer !== null && answer[0] !== null) {  // Ensure the answer is not null or empty
    console.log("not ")
    if (index >= 0 && index < buttons.length) {
      buttons[index].classList.add("answered-btn");
      console.log("added")
    }
  }
});
}


function updateButtonText() {
  var nextButton = document.getElementById("nextbtn");
  if (i === count - 1) {
    nextButton.innerHTML = "FINISH TEST";
    nextButton.onclick = function() {
      newques(); // Calls newques which will hide buttonContainer
    };
  } else {
    nextButton.innerHTML = "Next";
   
  }
}


