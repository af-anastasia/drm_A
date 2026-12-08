/*********************** 
 * False_Memories *
 ***********************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.4.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'false_memories';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: false,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(instructionRoutineBegin());
flowScheduler.add(instructionRoutineEachFrame());
flowScheduler.add(instructionRoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);



flowScheduler.add(instr_fillerRoutineBegin());
flowScheduler.add(instr_fillerRoutineEachFrame());
flowScheduler.add(instr_fillerRoutineEnd());
const trials_5LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_5LoopBegin(trials_5LoopScheduler));
flowScheduler.add(trials_5LoopScheduler);
flowScheduler.add(trials_5LoopEnd);


flowScheduler.add(instr_recogRoutineBegin());
flowScheduler.add(instr_recogRoutineEachFrame());
flowScheduler.add(instr_recogRoutineEnd());
const trials_3LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_3LoopBegin(trials_3LoopScheduler));
flowScheduler.add(trials_3LoopScheduler);
flowScheduler.add(trials_3LoopEnd);


flowScheduler.add(instruction_secondRoutineBegin());
flowScheduler.add(instruction_secondRoutineEachFrame());
flowScheduler.add(instruction_secondRoutineEnd());
const trials_2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_2LoopBegin(trials_2LoopScheduler));
flowScheduler.add(trials_2LoopScheduler);
flowScheduler.add(trials_2LoopEnd);





flowScheduler.add(instr_fillerRoutineBegin());
flowScheduler.add(instr_fillerRoutineEachFrame());
flowScheduler.add(instr_fillerRoutineEnd());
const trials_6LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_6LoopBegin(trials_6LoopScheduler));
flowScheduler.add(trials_6LoopScheduler);
flowScheduler.add(trials_6LoopEnd);


flowScheduler.add(instr_recogRoutineBegin());
flowScheduler.add(instr_recogRoutineEachFrame());
flowScheduler.add(instr_recogRoutineEnd());
const trials_4LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_4LoopBegin(trials_4LoopScheduler));
flowScheduler.add(trials_4LoopScheduler);
flowScheduler.add(trials_4LoopEnd);


flowScheduler.add(endRoutineBegin());
flowScheduler.add(endRoutineEachFrame());
flowScheduler.add(endRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'stimuli_drm_main_first.csv', 'path': 'stimuli_drm_main_first.csv'},
    {'name': 'filler task.csv', 'path': 'filler task.csv'},
    {'name': 'recog_first.csv', 'path': 'recog_first.csv'},
    {'name': 'stimuli_drm_main_second.csv', 'path': 'stimuli_drm_main_second.csv'},
    {'name': 'filler task.csv', 'path': 'filler task.csv'},
    {'name': 'recog_second.csv', 'path': 'recog_second.csv'},
    {'name': 'stimuli_drm_main_second.csv', 'path': 'stimuli_drm_main_second.csv'},
    {'name': 'stimuli_drm_main_first.csv', 'path': 'stimuli_drm_main_first.csv'},
    {'name': 'recog_second.csv', 'path': 'recog_second.csv'},
    {'name': 'recog_first.csv', 'path': 'recog_first.csv'},
    {'name': 'filler task.csv', 'path': 'filler task.csv'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var instructionClock;
var instr;
var key_resp_instr;
var WordPresentationClock;
var stimText;
var InterListPauseClock;
var pauseText;
var instr_fillerClock;
var text;
var key_resp_2;
var DistractorTaskClock;
var text_filler;
var key_resp_filler;
var instr_recogClock;
var prerecog_text;
var RecognitionTestClock;
var recog_text;
var recog_words;
var recog_resp;
var instruction_secondClock;
var instr_2;
var key_resp_instr_2;
var DigitPresentationClock;
var digitText;
var digits_text_intro;
var DigitRecallClock;
var recallText;
var recallInput;
var key_resp;
var endClock;
var text_2;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "instruction"
  instructionClock = new util.Clock();
  instr = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr',
    text: 'Здравствуйте!\n\nСейчас на экране будут появляться слова: последовательно, по одному слову. Ваша задача - постараться запомнить как можно больше слов. Каждое слово будет появляться на 2 секунды. Всего в блоке 120 слов. В процессе предъявления слов мы иногда будем делать перерывы на 5 секунд, о чем будет сообщать надпись #Перерыв#. После перерыва слова снова начнут предъявляться. Старайтесь не отвлекаться и запоминать все предъявленные слова.\n\nНажмите ПРОБЕЛ, чтобы начать',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_instr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "WordPresentation"
  WordPresentationClock = new util.Clock();
  stimText = new visual.TextStim({
    win: psychoJS.window,
    name: 'stimText',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.07,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "InterListPause"
  InterListPauseClock = new util.Clock();
  pauseText = new visual.TextStim({
    win: psychoJS.window,
    name: 'pauseText',
    text: 'перерыв',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.07,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "instr_filler"
  instr_fillerClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'Сейчас мы сделаем перерыв на маленькую задачку, она займет пару минут\n\nБудут предъявляться ряды из стрелок. Нужно обращать внимание только на стрелку ПОСЕРЕДИНЕ\n\nНажимайте стрелку ВПРАВО в случае, если стрелка посередине смотрит вправо, как здесь:\n→ → → → →\n← ← → ← ←\n\nНажимате стрелку ВЛЕВО в случае, если стрелка посередине смотрит влево, как здесь:\n← ← ← ← ← \n→ → ← → → \n\nНужно дать ответ как можно быстрее – отвечайте сразу, как только увидите стимул\n\nНажмите ПРОБЕЛ, чтобы начать',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "DistractorTask"
  DistractorTaskClock = new util.Clock();
  text_filler = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_filler',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_filler = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instr_recog"
  instr_recogClock = new util.Clock();
  prerecog_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'prerecog_text',
    text: 'Сейчас вам нужно будет вспомнить слова, которые вы запоминали ранее',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "RecognitionTest"
  RecognitionTestClock = new util.Clock();
  recog_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'recog_text',
    text: 'Предъявлялось ли это слово в списке?\n\nНажмите кнопку ВПРАВО, если ДА\nНажмите кнопку ВЛЕВО, если НЕТ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  recog_words = new visual.TextStim({
    win: psychoJS.window,
    name: 'recog_words',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  recog_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instruction_second"
  instruction_secondClock = new util.Clock();
  instr_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr_2',
    text: 'Сейчас опять будет задание на запоминание слов, но также нужно будет запоминать цифры. \nПеред каждым списком из слов вам будет предъявляться ряд из 5 чисел, который затем нужно будет ввести, потом будет перерыв, и начнется новый список слов. Слов будет такое же количество, как в первом блоке\n\nНажмите ПРОБЕЛ, чтобы продолжить',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_instr_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "DigitPresentation"
  DigitPresentationClock = new util.Clock();
  digitText = new visual.TextStim({
    win: psychoJS.window,
    name: 'digitText',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  digits_text_intro = new visual.TextStim({
    win: psychoJS.window,
    name: 'digits_text_intro',
    text: 'Запомните число:',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "DigitRecall"
  DigitRecallClock = new util.Clock();
  recallText = new visual.TextStim({
    win: psychoJS.window,
    name: 'recallText',
    text: 'Введите последовательность цифр\n\nНажмите пробел, чтобы продолжить',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  recallInput = new visual.TextBox({
    win: psychoJS.window,
    name: 'recallInput',
    text: '',
    placeholder: 'Введите...',
    font: 'Arial',
    pos: [0, (- 0.3)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "end"
  endClock = new util.Clock();
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: 'Не закрывайте пока страницу, данные сохраняются...',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var instructionMaxDurationReached;
var _key_resp_instr_allKeys;
var instructionMaxDuration;
var instructionComponents;
function instructionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instruction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructionClock.reset();
    routineTimer.reset();
    instructionMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_instr.keys = undefined;
    key_resp_instr.rt = undefined;
    _key_resp_instr_allKeys = [];
    psychoJS.experiment.addData('instruction.started', globalClock.getTime());
    instructionMaxDuration = null
    // keep track of which components have finished
    instructionComponents = [];
    instructionComponents.push(instr);
    instructionComponents.push(key_resp_instr);
    
    for (const thisComponent of instructionComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instructionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instruction' ---
    // get current time
    t = instructionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr* updates
    if (t >= 0.0 && instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr.tStart = t;  // (not accounting for frame time here)
      instr.frameNStart = frameN;  // exact frame index
      
      instr.setAutoDraw(true);
    }
    
    
    // if instr is active this frame...
    if (instr.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_instr* updates
    if (t >= 0.0 && key_resp_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_instr.tStart = t;  // (not accounting for frame time here)
      key_resp_instr.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_instr.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_instr.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_instr.clearEvents(); });
    }
    
    // if key_resp_instr is active this frame...
    if (key_resp_instr.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_instr.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_instr_allKeys = _key_resp_instr_allKeys.concat(theseKeys);
      if (_key_resp_instr_allKeys.length > 0) {
        key_resp_instr.keys = _key_resp_instr_allKeys[_key_resp_instr_allKeys.length - 1].name;  // just the last key pressed
        key_resp_instr.rt = _key_resp_instr_allKeys[_key_resp_instr_allKeys.length - 1].rt;
        key_resp_instr.duration = _key_resp_instr_allKeys[_key_resp_instr_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instructionComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instruction' ---
    for (const thisComponent of instructionComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instruction.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_instr.corr, level);
    }
    psychoJS.experiment.addData('key_resp_instr.keys', key_resp_instr.keys);
    if (typeof key_resp_instr.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_instr.rt', key_resp_instr.rt);
        psychoJS.experiment.addData('key_resp_instr.duration', key_resp_instr.duration);
        routineTimer.reset();
        }
    
    key_resp_instr.stop();
    // the Routine "instruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'stimuli_drm_main_first.csv',
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(WordPresentationRoutineBegin(snapshot));
      trialsLoopScheduler.add(WordPresentationRoutineEachFrame());
      trialsLoopScheduler.add(WordPresentationRoutineEnd(snapshot));
      trialsLoopScheduler.add(InterListPauseRoutineBegin(snapshot));
      trialsLoopScheduler.add(InterListPauseRoutineEachFrame());
      trialsLoopScheduler.add(InterListPauseRoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_5;
function trials_5LoopBegin(trials_5LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_5 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 10, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filler task.csv',
      seed: undefined, name: 'trials_5'
    });
    psychoJS.experiment.addLoop(trials_5); // add the loop to the experiment
    currentLoop = trials_5;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_5 of trials_5) {
      snapshot = trials_5.getSnapshot();
      trials_5LoopScheduler.add(importConditions(snapshot));
      trials_5LoopScheduler.add(DistractorTaskRoutineBegin(snapshot));
      trials_5LoopScheduler.add(DistractorTaskRoutineEachFrame());
      trials_5LoopScheduler.add(DistractorTaskRoutineEnd(snapshot));
      trials_5LoopScheduler.add(trials_5LoopEndIteration(trials_5LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_5LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_5);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_5LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_3;
function trials_3LoopBegin(trials_3LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_3 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'recog_first.csv',
      seed: undefined, name: 'trials_3'
    });
    psychoJS.experiment.addLoop(trials_3); // add the loop to the experiment
    currentLoop = trials_3;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_3 of trials_3) {
      snapshot = trials_3.getSnapshot();
      trials_3LoopScheduler.add(importConditions(snapshot));
      trials_3LoopScheduler.add(RecognitionTestRoutineBegin(snapshot));
      trials_3LoopScheduler.add(RecognitionTestRoutineEachFrame());
      trials_3LoopScheduler.add(RecognitionTestRoutineEnd(snapshot));
      trials_3LoopScheduler.add(trials_3LoopEndIteration(trials_3LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_3LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_3);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_3LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_2;
function trials_2LoopBegin(trials_2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'stimuli_drm_main_second.csv',
      seed: undefined, name: 'trials_2'
    });
    psychoJS.experiment.addLoop(trials_2); // add the loop to the experiment
    currentLoop = trials_2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_2 of trials_2) {
      snapshot = trials_2.getSnapshot();
      trials_2LoopScheduler.add(importConditions(snapshot));
      trials_2LoopScheduler.add(DigitPresentationRoutineBegin(snapshot));
      trials_2LoopScheduler.add(DigitPresentationRoutineEachFrame());
      trials_2LoopScheduler.add(DigitPresentationRoutineEnd(snapshot));
      trials_2LoopScheduler.add(WordPresentationRoutineBegin(snapshot));
      trials_2LoopScheduler.add(WordPresentationRoutineEachFrame());
      trials_2LoopScheduler.add(WordPresentationRoutineEnd(snapshot));
      trials_2LoopScheduler.add(InterListPauseRoutineBegin(snapshot));
      trials_2LoopScheduler.add(InterListPauseRoutineEachFrame());
      trials_2LoopScheduler.add(InterListPauseRoutineEnd(snapshot));
      trials_2LoopScheduler.add(DigitRecallRoutineBegin(snapshot));
      trials_2LoopScheduler.add(DigitRecallRoutineEachFrame());
      trials_2LoopScheduler.add(DigitRecallRoutineEnd(snapshot));
      trials_2LoopScheduler.add(trials_2LoopEndIteration(trials_2LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_6;
function trials_6LoopBegin(trials_6LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_6 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 6, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filler task.csv',
      seed: undefined, name: 'trials_6'
    });
    psychoJS.experiment.addLoop(trials_6); // add the loop to the experiment
    currentLoop = trials_6;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_6 of trials_6) {
      snapshot = trials_6.getSnapshot();
      trials_6LoopScheduler.add(importConditions(snapshot));
      trials_6LoopScheduler.add(DistractorTaskRoutineBegin(snapshot));
      trials_6LoopScheduler.add(DistractorTaskRoutineEachFrame());
      trials_6LoopScheduler.add(DistractorTaskRoutineEnd(snapshot));
      trials_6LoopScheduler.add(trials_6LoopEndIteration(trials_6LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_6LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_6);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_6LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_4;
function trials_4LoopBegin(trials_4LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_4 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'recog_second.csv',
      seed: undefined, name: 'trials_4'
    });
    psychoJS.experiment.addLoop(trials_4); // add the loop to the experiment
    currentLoop = trials_4;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_4 of trials_4) {
      snapshot = trials_4.getSnapshot();
      trials_4LoopScheduler.add(importConditions(snapshot));
      trials_4LoopScheduler.add(RecognitionTestRoutineBegin(snapshot));
      trials_4LoopScheduler.add(RecognitionTestRoutineEachFrame());
      trials_4LoopScheduler.add(RecognitionTestRoutineEnd(snapshot));
      trials_4LoopScheduler.add(trials_4LoopEndIteration(trials_4LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_4LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_4);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_4LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var WordPresentationMaxDurationReached;
var words;
var schedule;
var stimClock;
var WordPresentationMaxDuration;
var WordPresentationComponents;
function WordPresentationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'WordPresentation' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    WordPresentationClock.reset(routineTimer.getTime());
    routineTimer.add(38.000000);
    WordPresentationMaxDurationReached = false;
    // update component parameters for each repeat
    words = [word1, word2, word3, word4, word5, word6, word7, word8, word9, word10, word11, word12, word13, word14, word15];
    
    schedule = [];
    
    for (let i = 0; i < words.length; i++) {
        let start = i * 2.5;
    
        schedule.push([start, start + 2.0, String(words[i])]);
    
        if (i < words.length - 1) {
            schedule.push([start + 2.0, start + 2.5, "+"]);
        }
    }
    
    stimClock = new util.Clock();
    stimText.setText('');
    psychoJS.experiment.addData('WordPresentation.started', globalClock.getTime());
    WordPresentationMaxDuration = null
    // keep track of which components have finished
    WordPresentationComponents = [];
    WordPresentationComponents.push(stimText);
    
    for (const thisComponent of WordPresentationComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function WordPresentationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'WordPresentation' ---
    // get current time
    t = WordPresentationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    let t_stim = stimClock.getTime();
    let current_text = "";
    
    for (let item of schedule) {
        if (item[0] <= t_stim && t_stim < item[1]) {
            current_text = item[2];
            break;
        }
    }
    
    stimText.setText(current_text);
    
    // *stimText* updates
    if (t >= 0.0 && stimText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stimText.tStart = t;  // (not accounting for frame time here)
      stimText.frameNStart = frameN;  // exact frame index
      
      stimText.setAutoDraw(true);
    }
    
    
    // if stimText is active this frame...
    if (stimText.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 38.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (stimText.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      stimText.tStop = t;  // not accounting for scr refresh
      stimText.frameNStop = frameN;  // exact frame index
      // update status
      stimText.status = PsychoJS.Status.FINISHED;
      stimText.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of WordPresentationComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function WordPresentationRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'WordPresentation' ---
    for (const thisComponent of WordPresentationComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('WordPresentation.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (WordPresentationMaxDurationReached) {
        WordPresentationClock.add(WordPresentationMaxDuration);
    } else {
        WordPresentationClock.add(38.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var InterListPauseMaxDurationReached;
var InterListPauseMaxDuration;
var InterListPauseComponents;
function InterListPauseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'InterListPause' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    InterListPauseClock.reset(routineTimer.getTime());
    routineTimer.add(3.000000);
    InterListPauseMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('InterListPause.started', globalClock.getTime());
    InterListPauseMaxDuration = null
    // keep track of which components have finished
    InterListPauseComponents = [];
    InterListPauseComponents.push(pauseText);
    
    for (const thisComponent of InterListPauseComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function InterListPauseRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'InterListPause' ---
    // get current time
    t = InterListPauseClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *pauseText* updates
    if (t >= 0.0 && pauseText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      pauseText.tStart = t;  // (not accounting for frame time here)
      pauseText.frameNStart = frameN;  // exact frame index
      
      pauseText.setAutoDraw(true);
    }
    
    
    // if pauseText is active this frame...
    if (pauseText.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (pauseText.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      pauseText.tStop = t;  // not accounting for scr refresh
      pauseText.frameNStop = frameN;  // exact frame index
      // update status
      pauseText.status = PsychoJS.Status.FINISHED;
      pauseText.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of InterListPauseComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function InterListPauseRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'InterListPause' ---
    for (const thisComponent of InterListPauseComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('InterListPause.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (InterListPauseMaxDurationReached) {
        InterListPauseClock.add(InterListPauseMaxDuration);
    } else {
        InterListPauseClock.add(3.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instr_fillerMaxDurationReached;
var _key_resp_2_allKeys;
var instr_fillerMaxDuration;
var instr_fillerComponents;
function instr_fillerRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr_filler' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instr_fillerClock.reset();
    routineTimer.reset();
    instr_fillerMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_2.keys = undefined;
    key_resp_2.rt = undefined;
    _key_resp_2_allKeys = [];
    psychoJS.experiment.addData('instr_filler.started', globalClock.getTime());
    instr_fillerMaxDuration = null
    // keep track of which components have finished
    instr_fillerComponents = [];
    instr_fillerComponents.push(text);
    instr_fillerComponents.push(key_resp_2);
    
    for (const thisComponent of instr_fillerComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instr_fillerRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr_filler' ---
    // get current time
    t = instr_fillerClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_2* updates
    if (t >= 0.0 && key_resp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_2.tStart = t;  // (not accounting for frame time here)
      key_resp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.clearEvents(); });
    }
    
    // if key_resp_2 is active this frame...
    if (key_resp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_2_allKeys = _key_resp_2_allKeys.concat(theseKeys);
      if (_key_resp_2_allKeys.length > 0) {
        key_resp_2.keys = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_2.rt = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].rt;
        key_resp_2.duration = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instr_fillerComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instr_fillerRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr_filler' ---
    for (const thisComponent of instr_fillerComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instr_filler.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_2.keys', key_resp_2.keys);
    if (typeof key_resp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_2.rt', key_resp_2.rt);
        psychoJS.experiment.addData('key_resp_2.duration', key_resp_2.duration);
        routineTimer.reset();
        }
    
    key_resp_2.stop();
    // the Routine "instr_filler" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var DistractorTaskMaxDurationReached;
var _key_resp_filler_allKeys;
var DistractorTaskMaxDuration;
var DistractorTaskComponents;
function DistractorTaskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'DistractorTask' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    DistractorTaskClock.reset();
    routineTimer.reset();
    DistractorTaskMaxDurationReached = false;
    // update component parameters for each repeat
    text_filler.setText(flanker);
    key_resp_filler.keys = undefined;
    key_resp_filler.rt = undefined;
    _key_resp_filler_allKeys = [];
    psychoJS.experiment.addData('DistractorTask.started', globalClock.getTime());
    DistractorTaskMaxDuration = null
    // keep track of which components have finished
    DistractorTaskComponents = [];
    DistractorTaskComponents.push(text_filler);
    DistractorTaskComponents.push(key_resp_filler);
    
    for (const thisComponent of DistractorTaskComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function DistractorTaskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'DistractorTask' ---
    // get current time
    t = DistractorTaskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_filler* updates
    if (t >= 0.0 && text_filler.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_filler.tStart = t;  // (not accounting for frame time here)
      text_filler.frameNStart = frameN;  // exact frame index
      
      text_filler.setAutoDraw(true);
    }
    
    
    // if text_filler is active this frame...
    if (text_filler.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_filler* updates
    if (t >= 0.0 && key_resp_filler.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_filler.tStart = t;  // (not accounting for frame time here)
      key_resp_filler.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_filler.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_filler.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_filler.clearEvents(); });
    }
    
    // if key_resp_filler is active this frame...
    if (key_resp_filler.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_filler.getKeys({
        keyList: typeof ['right','left'] === 'string' ? [['right','left']] : ['right','left'], 
        waitRelease: false
      });
      _key_resp_filler_allKeys = _key_resp_filler_allKeys.concat(theseKeys);
      if (_key_resp_filler_allKeys.length > 0) {
        key_resp_filler.keys = _key_resp_filler_allKeys[_key_resp_filler_allKeys.length - 1].name;  // just the last key pressed
        key_resp_filler.rt = _key_resp_filler_allKeys[_key_resp_filler_allKeys.length - 1].rt;
        key_resp_filler.duration = _key_resp_filler_allKeys[_key_resp_filler_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of DistractorTaskComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function DistractorTaskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'DistractorTask' ---
    for (const thisComponent of DistractorTaskComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('DistractorTask.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_filler.corr, level);
    }
    psychoJS.experiment.addData('key_resp_filler.keys', key_resp_filler.keys);
    if (typeof key_resp_filler.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_filler.rt', key_resp_filler.rt);
        psychoJS.experiment.addData('key_resp_filler.duration', key_resp_filler.duration);
        routineTimer.reset();
        }
    
    key_resp_filler.stop();
    // the Routine "DistractorTask" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instr_recogMaxDurationReached;
var instr_recogMaxDuration;
var instr_recogComponents;
function instr_recogRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instr_recog' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instr_recogClock.reset(routineTimer.getTime());
    routineTimer.add(5.000000);
    instr_recogMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('instr_recog.started', globalClock.getTime());
    instr_recogMaxDuration = null
    // keep track of which components have finished
    instr_recogComponents = [];
    instr_recogComponents.push(prerecog_text);
    
    for (const thisComponent of instr_recogComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instr_recogRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instr_recog' ---
    // get current time
    t = instr_recogClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *prerecog_text* updates
    if (t >= 0.0 && prerecog_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prerecog_text.tStart = t;  // (not accounting for frame time here)
      prerecog_text.frameNStart = frameN;  // exact frame index
      
      prerecog_text.setAutoDraw(true);
    }
    
    
    // if prerecog_text is active this frame...
    if (prerecog_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 5.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (prerecog_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      prerecog_text.tStop = t;  // not accounting for scr refresh
      prerecog_text.frameNStop = frameN;  // exact frame index
      // update status
      prerecog_text.status = PsychoJS.Status.FINISHED;
      prerecog_text.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instr_recogComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instr_recogRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instr_recog' ---
    for (const thisComponent of instr_recogComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instr_recog.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (instr_recogMaxDurationReached) {
        instr_recogClock.add(instr_recogMaxDuration);
    } else {
        instr_recogClock.add(5.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var RecognitionTestMaxDurationReached;
var _recog_resp_allKeys;
var RecognitionTestMaxDuration;
var RecognitionTestComponents;
function RecognitionTestRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'RecognitionTest' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    RecognitionTestClock.reset();
    routineTimer.reset();
    RecognitionTestMaxDurationReached = false;
    // update component parameters for each repeat
    recog_words.setText(word);
    recog_resp.keys = undefined;
    recog_resp.rt = undefined;
    _recog_resp_allKeys = [];
    psychoJS.experiment.addData('RecognitionTest.started', globalClock.getTime());
    RecognitionTestMaxDuration = null
    // keep track of which components have finished
    RecognitionTestComponents = [];
    RecognitionTestComponents.push(recog_text);
    RecognitionTestComponents.push(recog_words);
    RecognitionTestComponents.push(recog_resp);
    
    for (const thisComponent of RecognitionTestComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function RecognitionTestRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'RecognitionTest' ---
    // get current time
    t = RecognitionTestClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *recog_text* updates
    if (t >= 0.0 && recog_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recog_text.tStart = t;  // (not accounting for frame time here)
      recog_text.frameNStart = frameN;  // exact frame index
      
      recog_text.setAutoDraw(true);
    }
    
    
    // if recog_text is active this frame...
    if (recog_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *recog_words* updates
    if (t >= 0.0 && recog_words.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recog_words.tStart = t;  // (not accounting for frame time here)
      recog_words.frameNStart = frameN;  // exact frame index
      
      recog_words.setAutoDraw(true);
    }
    
    
    // if recog_words is active this frame...
    if (recog_words.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *recog_resp* updates
    if (t >= 0.0 && recog_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recog_resp.tStart = t;  // (not accounting for frame time here)
      recog_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { recog_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { recog_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { recog_resp.clearEvents(); });
    }
    
    // if recog_resp is active this frame...
    if (recog_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = recog_resp.getKeys({
        keyList: typeof ['right','left'] === 'string' ? [['right','left']] : ['right','left'], 
        waitRelease: false
      });
      _recog_resp_allKeys = _recog_resp_allKeys.concat(theseKeys);
      if (_recog_resp_allKeys.length > 0) {
        recog_resp.keys = _recog_resp_allKeys[_recog_resp_allKeys.length - 1].name;  // just the last key pressed
        recog_resp.rt = _recog_resp_allKeys[_recog_resp_allKeys.length - 1].rt;
        recog_resp.duration = _recog_resp_allKeys[_recog_resp_allKeys.length - 1].duration;
        // was this correct?
        if (recog_resp.keys == corr_word) {
            recog_resp.corr = 1;
        } else {
            recog_resp.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of RecognitionTestComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function RecognitionTestRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'RecognitionTest' ---
    for (const thisComponent of RecognitionTestComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('RecognitionTest.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (recog_resp.keys === undefined) {
      if (['None','none',undefined].includes(corr_word)) {
         recog_resp.corr = 1;  // correct non-response
      } else {
         recog_resp.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(recog_resp.corr, level);
    }
    psychoJS.experiment.addData('recog_resp.keys', recog_resp.keys);
    psychoJS.experiment.addData('recog_resp.corr', recog_resp.corr);
    if (typeof recog_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('recog_resp.rt', recog_resp.rt);
        psychoJS.experiment.addData('recog_resp.duration', recog_resp.duration);
        routineTimer.reset();
        }
    
    recog_resp.stop();
    // the Routine "RecognitionTest" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instruction_secondMaxDurationReached;
var _key_resp_instr_2_allKeys;
var instruction_secondMaxDuration;
var instruction_secondComponents;
function instruction_secondRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instruction_second' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instruction_secondClock.reset();
    routineTimer.reset();
    instruction_secondMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_instr_2.keys = undefined;
    key_resp_instr_2.rt = undefined;
    _key_resp_instr_2_allKeys = [];
    psychoJS.experiment.addData('instruction_second.started', globalClock.getTime());
    instruction_secondMaxDuration = null
    // keep track of which components have finished
    instruction_secondComponents = [];
    instruction_secondComponents.push(instr_2);
    instruction_secondComponents.push(key_resp_instr_2);
    
    for (const thisComponent of instruction_secondComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instruction_secondRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instruction_second' ---
    // get current time
    t = instruction_secondClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr_2* updates
    if (t >= 0.0 && instr_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_2.tStart = t;  // (not accounting for frame time here)
      instr_2.frameNStart = frameN;  // exact frame index
      
      instr_2.setAutoDraw(true);
    }
    
    
    // if instr_2 is active this frame...
    if (instr_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_instr_2* updates
    if (t >= 0.0 && key_resp_instr_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_instr_2.tStart = t;  // (not accounting for frame time here)
      key_resp_instr_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_instr_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_instr_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_instr_2.clearEvents(); });
    }
    
    // if key_resp_instr_2 is active this frame...
    if (key_resp_instr_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_instr_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_instr_2_allKeys = _key_resp_instr_2_allKeys.concat(theseKeys);
      if (_key_resp_instr_2_allKeys.length > 0) {
        key_resp_instr_2.keys = _key_resp_instr_2_allKeys[_key_resp_instr_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_instr_2.rt = _key_resp_instr_2_allKeys[_key_resp_instr_2_allKeys.length - 1].rt;
        key_resp_instr_2.duration = _key_resp_instr_2_allKeys[_key_resp_instr_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instruction_secondComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instruction_secondRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instruction_second' ---
    for (const thisComponent of instruction_secondComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instruction_second.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_instr_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_instr_2.keys', key_resp_instr_2.keys);
    if (typeof key_resp_instr_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_instr_2.rt', key_resp_instr_2.rt);
        psychoJS.experiment.addData('key_resp_instr_2.duration', key_resp_instr_2.duration);
        routineTimer.reset();
        }
    
    key_resp_instr_2.stop();
    // the Routine "instruction_second" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var DigitPresentationMaxDurationReached;
var DigitPresentationMaxDuration;
var DigitPresentationComponents;
function DigitPresentationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'DigitPresentation' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    DigitPresentationClock.reset(routineTimer.getTime());
    routineTimer.add(3.000000);
    DigitPresentationMaxDurationReached = false;
    // update component parameters for each repeat
    digitText.setText(digits);
    psychoJS.experiment.addData('DigitPresentation.started', globalClock.getTime());
    DigitPresentationMaxDuration = null
    // keep track of which components have finished
    DigitPresentationComponents = [];
    DigitPresentationComponents.push(digitText);
    DigitPresentationComponents.push(digits_text_intro);
    
    for (const thisComponent of DigitPresentationComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function DigitPresentationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'DigitPresentation' ---
    // get current time
    t = DigitPresentationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *digitText* updates
    if (t >= 0.0 && digitText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      digitText.tStart = t;  // (not accounting for frame time here)
      digitText.frameNStart = frameN;  // exact frame index
      
      digitText.setAutoDraw(true);
    }
    
    
    // if digitText is active this frame...
    if (digitText.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (digitText.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      digitText.tStop = t;  // not accounting for scr refresh
      digitText.frameNStop = frameN;  // exact frame index
      // update status
      digitText.status = PsychoJS.Status.FINISHED;
      digitText.setAutoDraw(false);
    }
    
    
    // *digits_text_intro* updates
    if (t >= 0.0 && digits_text_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      digits_text_intro.tStart = t;  // (not accounting for frame time here)
      digits_text_intro.frameNStart = frameN;  // exact frame index
      
      digits_text_intro.setAutoDraw(true);
    }
    
    
    // if digits_text_intro is active this frame...
    if (digits_text_intro.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (digits_text_intro.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      digits_text_intro.tStop = t;  // not accounting for scr refresh
      digits_text_intro.frameNStop = frameN;  // exact frame index
      // update status
      digits_text_intro.status = PsychoJS.Status.FINISHED;
      digits_text_intro.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of DigitPresentationComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function DigitPresentationRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'DigitPresentation' ---
    for (const thisComponent of DigitPresentationComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('DigitPresentation.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (DigitPresentationMaxDurationReached) {
        DigitPresentationClock.add(DigitPresentationMaxDuration);
    } else {
        DigitPresentationClock.add(3.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var DigitRecallMaxDurationReached;
var _key_resp_allKeys;
var DigitRecallMaxDuration;
var DigitRecallComponents;
function DigitRecallRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'DigitRecall' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    DigitRecallClock.reset();
    routineTimer.reset();
    DigitRecallMaxDurationReached = false;
    // update component parameters for each repeat
    recallInput.setText('');
    recallInput.refresh();
    recallInput.setText('');
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('DigitRecall.started', globalClock.getTime());
    DigitRecallMaxDuration = null
    // keep track of which components have finished
    DigitRecallComponents = [];
    DigitRecallComponents.push(recallText);
    DigitRecallComponents.push(recallInput);
    DigitRecallComponents.push(key_resp);
    
    for (const thisComponent of DigitRecallComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function DigitRecallRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'DigitRecall' ---
    // get current time
    t = DigitRecallClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *recallText* updates
    if (t >= 0.0 && recallText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recallText.tStart = t;  // (not accounting for frame time here)
      recallText.frameNStart = frameN;  // exact frame index
      
      recallText.setAutoDraw(true);
    }
    
    
    // if recallText is active this frame...
    if (recallText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *recallInput* updates
    if (t >= 0.0 && recallInput.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recallInput.tStart = t;  // (not accounting for frame time here)
      recallInput.frameNStart = frameN;  // exact frame index
      
      recallInput.setAutoDraw(true);
    }
    
    
    // if recallInput is active this frame...
    if (recallInput.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (recallInput.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      recallInput.tStop = t;  // not accounting for scr refresh
      recallInput.frameNStop = frameN;  // exact frame index
      // update status
      recallInput.status = PsychoJS.Status.FINISHED;
      recallInput.setAutoDraw(false);
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of DigitRecallComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function DigitRecallRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'DigitRecall' ---
    for (const thisComponent of DigitRecallComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('DigitRecall.stopped', globalClock.getTime());
    psychoJS.experiment.addData('recallInput.text',recallInput.text)
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "DigitRecall" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var endMaxDurationReached;
var endMaxDuration;
var endComponents;
function endRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'end' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    endClock.reset(routineTimer.getTime());
    routineTimer.add(10.000000);
    endMaxDurationReached = false;
    // update component parameters for each repeat
    window.saveDone = false;
    const payload = JSON.stringify({
      participant: expInfo['participant'],
      data: psychoJS.experiment._trialsData
    });
    fetch('https://script.google.com/macros/s/AKfycbycazGOsvbZ51R4WY3iP-cDiil-jmzMaIdCYXXPDF4SFuQlRApki1xz4LQ8uM789QoxOQ/exec', {
      method: 'POST',
      mode: 'no-cors',
      headers: {'Content-Type': 'text/plain'},
      body: payload
    }).then(() => { window.saveDone = true; })
      .catch(() => { window.saveDone = true; });
    psychoJS.experiment.addData('end.started', globalClock.getTime());
    endMaxDuration = null
    // keep track of which components have finished
    endComponents = [];
    endComponents.push(text_2);
    
    for (const thisComponent of endComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function endRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'end' ---
    // get current time
    t = endClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (window.saveDone || t > 10) { continueRoutine = false; }
    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }
    
    
    // if text_2 is active this frame...
    if (text_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_2.tStop = t;  // not accounting for scr refresh
      text_2.frameNStop = frameN;  // exact frame index
      // update status
      text_2.status = PsychoJS.Status.FINISHED;
      text_2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of endComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function endRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'end' ---
    for (const thisComponent of endComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('end.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (endMaxDurationReached) {
        endClock.add(endMaxDuration);
    } else {
        endClock.add(10.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
