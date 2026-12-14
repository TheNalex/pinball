// Generated from SpeedDevils2026.fpt.vbs
// Runtime uses case-insensitive bindings and VB Variant operators.
export function install(runtime) {
return runtime.install({source:"SpeedDevils2026.fpt.vbs", body:[
 // VB 1: ' ================================================================================================

 // VB 2: '   

 // VB 3: '     SPEED DEVILS v1.1

 // VB 4: '     by LvR and MooG

 // VB 5: '     

 // VB 6: '     get lastest version at http://fprelease.free.fr/speed_devils/

 // VB 7: '     

 // VB 8: '     see readme.txt for more information

 // VB 9: '

 // VB 10: '     Legal notice : 

 // VB 11: '        - This table is released under Creative Commons BY-NC-SA license

 // VB 12: '          (see http://creativecommons.org/licenses/by-nc-sa/3.0/ for details)

 // VB 13: '        - This script uses the Propst Timer classes, by Lars Thomas Boye

 // VB 14: '          (see http://www.bigdraco.co.uk/propst.htm)

 // VB 15: '        - Future Pinball is copyright by Christopher Leathley 

 // VB 16: '          (see http://www.futurepinball.com/)

 // VB 17: '

 // VB 18: ' ------------------------------------------------------------------------------------------------ 

 // VB 19: '

 // VB 20: ' Script Base on FPR Engine v1.0, engine not released

 // VB 21: ' Follow tag [FPR] to find where you need to script / configure something

 // VB 22: '

 // VB 23: ' ------------------------------------------------------------------------------------------------ 

 // VB 24: '

 // VB 25: ' Conventions used in ths script :

 // VB 26: '

 // VB 27: '     Constants : 

 // VB 28: '        - All words are in uppercase, separate with _

 // VB 29: '

 // VB 30: '     Variables : 

 // VB 31: '        - Start with b for boolean, i for integer, s for string, a for array, p for pointer (reference)

 // VB 32: '        - Variables are Camel Case (First letter Uppercase only)

 // VB 33: '

 // VB 34: '     Methods : 

 // VB 35: '        - First line contains a debug text

 // VB 36: '        - Methods name are Camel Case

 // VB 37: '

 // VB 38: '

 // VB 39: ' Objects that must be present in the layout for FPR Engine :

 // VB 40: '

 // VB 41: '     Plunger

 // VB 42: '     TimerTiltRecovery

 // VB 43: '     TimerFirstBallDelay

 // VB 44: '     TimerEndOfBall

 // VB 45: '     TimerBallSaver

 // VB 46: '     TriggerDummy

 // VB 47: '     KickerPlunger

 // VB 48: '     KickerDrain

 // VB 49: '     TriggerPlunger

 // VB 50: '     PlungerLaneGate

 // VB 51: '

 // VB 52: ' Methods You must implement :

 // VB 53: '

 // VB 54: '     DoDebugTools(iKeyCode)

 // VB 55: '     DoInitTable()

 // VB 56: '     DoCoinIn()

 // VB 57: '     DoShowCredits()

 // VB 58: '     DoShowScore()

 // VB 59: '     DoAddPlayer(playerNumber)

 // VB 60: '     DoNotEnoughtCredits()

 // VB 61: '     DoTilted()

 // VB 62: '     DoTiltWarning()

 // VB 63: '     DoResetForNewGame()

 // VB 64: '     DoResetForNewPlayerBall()

 // VB 65: '     DoBonusCountup()

 // VB 66: '     DoEndOfBall()

 // VB 67: '     DoExtraBall()  

 // VB 68: '     DoEndOfGame()

 // VB 69: '     DoBallSaved()

 // VB 70: '     DoBallSaverStart()

 // VB 71: '     DoBallSaverEnd()

 // VB 72: '		DoPlungerLaneGate_Hit()

 // VB 73: '     DoFlipperLeftOn()

 // VB 74: '     DoFlipperLeftOff()

 // VB 75: '     DoFlipperRightOn()

 // VB 76: '     DoFlipperRightOff()

 // VB 77: '     DoStartAttrackMode()

 // VB 78: '

 // VB 79: '

 // VB 80: '  Methods provided by FPR Engine & FP that you can use:

 // VB 81: '     AddScore(points)

 // VB 82: '     AddBonus(points)

 // VB 83: '     AddJackpot(points)

 // VB 84: '     FPR_InitMusic()

 // VB 85: '     FPR_PlayMusic(sName, bImmediatly, bRepeat)

 // VB 86: '     FPR_PlayInterMusic(sName)

 // VB 87: '

 // VB 88: '

 // VB 89: ' ================================================================================================

 // VB 92: ' Force explicit variable declaration
{"kind":"option","line":92,"endLine":92},
 // VB 95: ' ================================================================================================

 // VB 96: ' FPR Engine Configuration

 // VB 97: '

 // VB 98: ' [FPR] Configure as needed

 // VB 99: '

 // VB 101: ' Maximum number of players per game (between 1 and 4)
{"kind":"const","line":101,"declarations":[{"name":"max_players","dimensions":null,"value":{"kind":"literal","line":101,"value":4}}],"preserve":false,"endLine":101},
 // VB 102: ' Number of balls per games
{"kind":"const","line":102,"declarations":[{"name":"default_balls_per_game","dimensions":null,"value":{"kind":"literal","line":102,"value":3}}],"preserve":false,"endLine":102},
 // VB 103: ' FreePlay (1) or Credits (0)
{"kind":"const","line":103,"declarations":[{"name":"default_freeplay","dimensions":null,"value":{"kind":"literal","line":103,"value":0}}],"preserve":false,"endLine":103},
 // VB 106: ' Time in which a free ball is given if it lost very quickly
{"kind":"const","line":106,"declarations":[{"name":"ball_saver_time","dimensions":null,"value":{"kind":"literal","line":106,"value":0}}],"preserve":false,"endLine":106},
 // VB 107: ' Set this to 0 If you don't want this feature

 // VB 108: ' Defines the maximum bonus multiplier level
{"kind":"const","line":108,"declarations":[{"name":"max_multiplier","dimensions":null,"value":{"kind":"literal","line":108,"value":9}}],"preserve":false,"endLine":108},
 // VB 111: ' ================================================================================================

 // VB 112: ' FPR Engine Variables

 // VB 113: '

 // VB 115: ' Global Scope Variables

 // VB 116: '
{"kind":"dim","line":117,"declarations":[{"name":"objschedule","dimensions":null,"value":null}],"preserve":false,"endLine":117},{"kind":"dim","line":119,"declarations":[{"name":"bonusdelaytime","dimensions":null,"value":null}],"preserve":false,"endLine":119},
 // VB 121: ' Id of last switch hit               
{"kind":"dim","line":121,"declarations":[{"name":"plastswitchhit","dimensions":null,"value":null}],"preserve":false,"endLine":121},
 // VB 123: ' number of balls on playfield (multiball exclusive)
{"kind":"dim","line":123,"declarations":[{"name":"iballsonplayfield","dimensions":null,"value":null}],"preserve":false,"endLine":123},
 // VB 124: ' number of balls in multi-ball lock
{"kind":"dim","line":124,"declarations":[{"name":"iballsinlock","dimensions":null,"value":null}],"preserve":false,"endLine":124},
 // VB 126: ' Either in Free Play or Handling Credits
{"kind":"dim","line":126,"declarations":[{"name":"bfreeplay","dimensions":null,"value":null}],"preserve":false,"endLine":126},
 // VB 127: ' is there a ball in the plunger lane
{"kind":"dim","line":127,"declarations":[{"name":"bballinplungerlane","dimensions":null,"value":null}],"preserve":false,"endLine":127},
 // VB 128: ' is the ball saver active 
{"kind":"dim","line":128,"declarations":[{"name":"bballsaveractive","dimensions":null,"value":null}],"preserve":false,"endLine":128},
 // VB 129: ' player is entering their name into the high score table
{"kind":"dim","line":129,"declarations":[{"name":"benteringahighscore","dimensions":null,"value":null}],"preserve":false,"endLine":129},{"kind":"dim","line":131,"declarations":[{"name":"bdebugtools","dimensions":null,"value":null}],"preserve":false,"endLine":131},
 // VB 133: ' Game Scope Variables (used only when fpGameInPlay = TRUE )

 // VB 134: '

 // VB 135: ' First ball of player one. Used for Adding New Players
{"kind":"dim","line":135,"declarations":[{"name":"bonthefirstball","dimensions":null,"value":null}],"preserve":false,"endLine":135},
 // VB 136: ' multiball mode active ?
{"kind":"dim","line":136,"declarations":[{"name":"bmultiballmode","dimensions":null,"value":null}],"preserve":false,"endLine":136},
 // VB 138: ' number of players playing the current game
{"kind":"dim","line":138,"declarations":[{"name":"iplayersplayinggame","dimensions":null,"value":null}],"preserve":false,"endLine":138},
 // VB 139: ' current player (1-4) playing the game
{"kind":"dim","line":139,"declarations":[{"name":"icurrentplayer","dimensions":null,"value":null}],"preserve":false,"endLine":139},
 // VB 141: ' Bonus Points for the current player
{"kind":"dim","line":141,"declarations":[{"name":"aibonuspoints","dimensions":[{"kind":"literal","line":141,"value":4}],"value":null}],"preserve":false,"endLine":141},
 // VB 142: ' Bonus Multiplier for the current player
{"kind":"dim","line":142,"declarations":[{"name":"aibonusmultiplier","dimensions":[{"kind":"literal","line":142,"value":4}],"value":null}],"preserve":false,"endLine":142},
 // VB 143: ' Bonus Multiplier Lit for the current player
{"kind":"dim","line":143,"declarations":[{"name":"aibonusmultiplierlit","dimensions":[{"kind":"literal","line":143,"value":4}],"value":null}],"preserve":false,"endLine":143},
 // VB 144: ' Boolean to tell If players bonus should be held for next round
{"kind":"dim","line":144,"declarations":[{"name":"abholdbonus","dimensions":[{"kind":"literal","line":144,"value":4}],"value":null}],"preserve":false,"endLine":144},
 // VB 145: ' Boolean to tell If players bonus multipliers should be held for next round
{"kind":"dim","line":145,"declarations":[{"name":"abholdbonusmultiplier","dimensions":[{"kind":"literal","line":145,"value":4}],"value":null}],"preserve":false,"endLine":145},
 // VB 146: ' Boolean to tell If players bonus multiplier lit should be held for next round
{"kind":"dim","line":146,"declarations":[{"name":"abholdbonusmultiplierlit","dimensions":[{"kind":"literal","line":146,"value":4}],"value":null}],"preserve":false,"endLine":146},
 // VB 147: ' Balls remaining to play (inclusive) for each player
{"kind":"dim","line":147,"declarations":[{"name":"aiballsremaining","dimensions":[{"kind":"literal","line":147,"value":4}],"value":null}],"preserve":false,"endLine":147},
 // VB 148: ' number of EB's out-standing (for each player)
{"kind":"dim","line":148,"declarations":[{"name":"aiextraballsawards","dimensions":[{"kind":"literal","line":148,"value":4}],"value":null}],"preserve":false,"endLine":148},
 // VB 153: ' ================================================================================================

 // VB 154: ' Table Specific Variables

 // VB 155: '

 // VB 156: ' [FPR] Put here all your table specific game states

 // VB 157: '

 // VB 159: ' Game Scope

 // VB 160: '

 // VB 161: ' Current Gear position
{"kind":"dim","line":161,"declarations":[{"name":"aigears","dimensions":[{"kind":"literal","line":161,"value":4}],"value":null}],"preserve":false,"endLine":161},
 // VB 162: ' Current Gear position
{"kind":"dim","line":162,"declarations":[{"name":"abgearsg","dimensions":[{"kind":"literal","line":162,"value":4}],"value":null}],"preserve":false,"endLine":162},
 // VB 163: ' Current Gear position
{"kind":"dim","line":163,"declarations":[{"name":"abgearse","dimensions":[{"kind":"literal","line":163,"value":4}],"value":null}],"preserve":false,"endLine":163},
 // VB 164: ' Current Gear position
{"kind":"dim","line":164,"declarations":[{"name":"abgearsa","dimensions":[{"kind":"literal","line":164,"value":4}],"value":null}],"preserve":false,"endLine":164},
 // VB 165: ' Current Gear position
{"kind":"dim","line":165,"declarations":[{"name":"abgearsr","dimensions":[{"kind":"literal","line":165,"value":4}],"value":null}],"preserve":false,"endLine":165},
 // VB 167: ' abGoal flag
{"kind":"dim","line":167,"declarations":[{"name":"abgoal","dimensions":[{"kind":"literal","line":167,"value":4}],"value":null}],"preserve":false,"endLine":167},
 // VB 169: ' Current position
{"kind":"dim","line":169,"declarations":[{"name":"aiplaces","dimensions":[{"kind":"literal","line":169,"value":4}],"value":null}],"preserve":false,"endLine":169},
 // VB 170: ' Current position lit
{"kind":"dim","line":170,"declarations":[{"name":"aiplaceslit","dimensions":[{"kind":"literal","line":170,"value":4}],"value":null}],"preserve":false,"endLine":170},
 // VB 172: ' Current speeds
{"kind":"dim","line":172,"declarations":[{"name":"aispeeds","dimensions":[{"kind":"literal","line":172,"value":4}],"value":null}],"preserve":false,"endLine":172},
 // VB 173: ' Current speeds available
{"kind":"dim","line":173,"declarations":[{"name":"aispeedslit","dimensions":[{"kind":"literal","line":173,"value":4}],"value":null}],"preserve":false,"endLine":173},
 // VB 175: ' cat part got
{"kind":"dim","line":175,"declarations":[{"name":"aiparts","dimensions":[{"kind":"literal","line":175,"value":4}],"value":null}],"preserve":false,"endLine":175},
 // VB 176: ' cat part lit
{"kind":"dim","line":176,"declarations":[{"name":"aipartslit","dimensions":[{"kind":"literal","line":176,"value":4}],"value":null}],"preserve":false,"endLine":176},
 // VB 178: ' Number of miles per players
{"kind":"dim","line":178,"declarations":[{"name":"aimiles","dimensions":[{"kind":"literal","line":178,"value":4}],"value":null}],"preserve":false,"endLine":178},
 // VB 180: ' Ball Scope

 // VB 181: '

 // VB 182: ' Points scored with turbo mode
{"kind":"dim","line":182,"declarations":[{"name":"aiturbomodepoints","dimensions":null,"value":null}],"preserve":false,"endLine":182},
 // VB 183: ' Time Counter
{"kind":"dim","line":183,"declarations":[{"name":"aiturbomodecounter","dimensions":null,"value":null}],"preserve":false,"endLine":183},
 // VB 184: ' flag when turbomode is active
{"kind":"dim","line":184,"declarations":[{"name":"bturbomodeactive","dimensions":null,"value":null}],"preserve":false,"endLine":184},
 // VB 185: ' flag for launching offroad after turbo mode
{"kind":"dim","line":185,"declarations":[{"name":"bturbomodelaunchoffroad","dimensions":null,"value":null}],"preserve":false,"endLine":185},
 // VB 187: ' Points scored with Off-Road
{"kind":"dim","line":187,"declarations":[{"name":"aioffroadpoints","dimensions":null,"value":null}],"preserve":false,"endLine":187},
 // VB 188: ' Time Counter
{"kind":"dim","line":188,"declarations":[{"name":"aioffroadcounter","dimensions":null,"value":null}],"preserve":false,"endLine":188},
 // VB 189: ' flag when offroad is active 
{"kind":"dim","line":189,"declarations":[{"name":"boffroadactive","dimensions":null,"value":null}],"preserve":false,"endLine":189},
 // VB 190: ' flag for launching turbo mode after offroad
{"kind":"dim","line":190,"declarations":[{"name":"boffroadlaunchturbomode","dimensions":null,"value":null}],"preserve":false,"endLine":190},
 // VB 192: ' flag when left overtake is possible
{"kind":"dim","line":192,"declarations":[{"name":"bleftovertake","dimensions":null,"value":null}],"preserve":false,"endLine":192},
 // VB 193: ' flag when right overtake is possible
{"kind":"dim","line":193,"declarations":[{"name":"brightovertake","dimensions":null,"value":null}],"preserve":false,"endLine":193},
 // VB 195: ' flag when jackpot is possible
{"kind":"dim","line":195,"declarations":[{"name":"bjackpot","dimensions":null,"value":null}],"preserve":false,"endLine":195},
 // VB 196: ' flag when super jackpot is possible
{"kind":"dim","line":196,"declarations":[{"name":"bsuperjackpot","dimensions":null,"value":null}],"preserve":false,"endLine":196},
 // VB 200: ' ================================================================================================

 // VB 201: ' FPR Engine Methods

 // VB 202: ' ================================================================================================

 // VB 204: '

 // VB 205: ' The Method Is Called Immediately the Game Engine is Ready to 

 // VB 206: ' Start Processing the Script.

 // VB 207: '
{"kind":"procedure","line":208,"name":"futurepinball_beginplay","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 210: 'AddDebugText "FuturePinball_BeginPlay()"

   // VB 212: ' seed the randomiser (rnd(1) function)
{"kind":"randomize","line":213,"value":null,"endLine":213},
   // VB 215: ' Init Prospt timer classes
{"kind":"assign","line":216,"target":{"kind":"id","line":216,"name":"objschedule"},"value":{"kind":"new","line":216,"name":"schedule"},"objectAssignment":true,"endLine":216},{"kind":"invoke","line":217,"expression":{"kind":"call","line":217,"target":{"kind":"member","line":217,"object":{"kind":"id","line":217,"name":"objschedule"},"name":"reset"},"args":[]},"endLine":217},
   // VB 219: ' Globals Variables Initialisation
{"kind":"assign","line":220,"target":{"kind":"id","line":220,"name":"plastswitchhit"},"value":{"kind":"id","line":220,"name":"triggerdummy"},"objectAssignment":true,"endLine":220},{"kind":"assign","line":222,"target":{"kind":"id","line":222,"name":"bballinplungerlane"},"value":{"kind":"id","line":222,"name":"false"},"objectAssignment":false,"endLine":222},{"kind":"assign","line":223,"target":{"kind":"id","line":223,"name":"benteringahighscore"},"value":{"kind":"id","line":223,"name":"false"},"objectAssignment":false,"endLine":223},{"kind":"assign","line":224,"target":{"kind":"id","line":224,"name":"bballsaveractive"},"value":{"kind":"id","line":224,"name":"false"},"objectAssignment":false,"endLine":224},{"kind":"assign","line":226,"target":{"kind":"id","line":226,"name":"iballsonplayfield"},"value":{"kind":"literal","line":226,"value":0},"objectAssignment":false,"endLine":226},{"kind":"assign","line":227,"target":{"kind":"id","line":227,"name":"iballsinlock"},"value":{"kind":"literal","line":227,"value":0},"objectAssignment":false,"endLine":227},{"kind":"assign","line":229,"target":{"kind":"id","line":229,"name":"bdebugtools"},"value":{"kind":"id","line":229,"name":"false"},"objectAssignment":false,"endLine":229},
   // VB 231: ' Load any operator switches
{"kind":"invoke","line":232,"expression":{"kind":"call","line":232,"target":{"kind":"id","line":232,"name":"loadoperatorswitches"},"args":[]},"endLine":232},
   // VB 235: ' Initiliaze the sound system
{"kind":"invoke","line":236,"expression":{"kind":"call","line":236,"target":{"kind":"id","line":236,"name":"fpr_initmusic"},"args":[]},"endLine":236},
   // VB 238: ' Show the credits available
{"kind":"invoke","line":239,"expression":{"kind":"call","line":239,"target":{"kind":"id","line":239,"name":"doshowcredits"},"args":[]},"endLine":239},
   // VB 241: ' Do Specific table inits
{"kind":"invoke","line":242,"expression":{"kind":"call","line":242,"target":{"kind":"id","line":242,"name":"doinittable"},"args":[]},"endLine":242},
   // VB 244: ' Initialise table states for new game

   // VB 245: ' start attrack mode
{"kind":"invoke","line":246,"expression":{"kind":"call","line":246,"target":{"kind":"id","line":246,"name":"dostartattrackmode"},"args":[]},"endLine":246}],"visibility":null,"endLine":248},
 // VB 251: '

 // VB 252: ' This Method is Called when the user has exited the Game Player. It should

 // VB 253: ' save any RAM variables that need to be persistant.

 // VB 254: '
{"kind":"procedure","line":255,"name":"futurepinball_endplay","procedureKind":"sub","mode":null,"params":[],"body":[],"visibility":null,"endLine":259},
 // VB 257: 'AddDebugText "FuturePinball_EndPlay()"

 // VB 262: '

 // VB 263: ' The User Has Pressed A Key on the Keyboard..

 // VB 264: '
{"kind":"procedure","line":265,"name":"futurepinball_keypressed","procedureKind":"sub","mode":null,"params":[{"name":"keycode","byval":true}],"body":[
   // VB 267: 'AddDebugText "FuturePinball_KeyPressed(" & KeyCode & ")"

   // VB 269: '

   // VB 270: ' Process any keys which are valid at all times

   // VB 271: '

   // VB 273: ' The Player has Inserted a Coin
{"kind":"if","line":274,"branches":[{"condition":{"kind":"binary","line":274,"op":"=","left":{"kind":"id","line":274,"name":"keycode"},"right":{"kind":"call","line":274,"target":{"kind":"id","line":274,"name":"getkeycode"},"args":[{"kind":"id","line":274,"name":"insertcoinkey"}]},"temporary":true},"body":[{"kind":"invoke","line":276,"expression":{"kind":"call","line":276,"target":{"kind":"id","line":276,"name":"playsound"},"args":[{"kind":"literal","line":276,"value":"CoinIn"}]},"endLine":276},{"kind":"assign","line":277,"target":{"kind":"id","line":277,"name":"nvcredits"},"value":{"kind":"binary","line":277,"op":"+","left":{"kind":"id","line":277,"name":"nvcredits"},"right":{"kind":"literal","line":277,"value":1}},"objectAssignment":false,"endLine":277},{"kind":"invoke","line":278,"expression":{"kind":"call","line":278,"target":{"kind":"id","line":278,"name":"doshowcredits"},"args":[]},"endLine":278},
       // VB 280: ' If not Tilted, Then give some feed back to the player
{"kind":"if","line":281,"branches":[{"condition":{"kind":"binary","line":281,"op":"=","left":{"kind":"id","line":281,"name":"fptilted"},"right":{"kind":"id","line":281,"name":"false"},"temporary":true},"body":[
           // VB 282: ' Call user action
{"kind":"invoke","line":283,"expression":{"kind":"call","line":283,"target":{"kind":"id","line":283,"name":"docoinin"},"args":[]},"endLine":283}]}],"otherwise":[],"endLine":284}]}],"otherwise":[],"endLine":285},
   // VB 287: ' The Player is Pulling back the Plunger
{"kind":"if","line":288,"branches":[{"condition":{"kind":"binary","line":288,"op":"=","left":{"kind":"id","line":288,"name":"keycode"},"right":{"kind":"call","line":288,"target":{"kind":"id","line":288,"name":"getkeycode"},"args":[{"kind":"id","line":288,"name":"plungerkey"}]},"temporary":true},"body":[{"kind":"invoke","line":289,"expression":{"kind":"call","line":289,"target":{"kind":"member","line":289,"object":{"kind":"id","line":289,"name":"plunger"},"name":"pull"},"args":[]},"endLine":289}]}],"otherwise":[],"endLine":290},
   // VB 293: '

   // VB 294: ' Process The Next set of keys depeding of wether there is a game in progress or not

   // VB 295: '

   // VB 297: ' Is a game in progress?
{"kind":"if","line":298,"branches":[{"condition":{"kind":"binary","line":298,"op":"=","left":{"kind":"id","line":298,"name":"fpgameinplay"},"right":{"kind":"id","line":298,"name":"true"},"temporary":true},"body":[
       // VB 299: ' and not tilted ?
{"kind":"if","line":300,"branches":[{"condition":{"kind":"binary","line":300,"op":"=","left":{"kind":"id","line":300,"name":"fptilted"},"right":{"kind":"id","line":300,"name":"false"},"temporary":true},"body":[
           // VB 302: ' If the Left Flipper Key Has Been Press, Activate The Left Flipper(s)
{"kind":"if","line":303,"branches":[{"condition":{"kind":"binary","line":303,"op":"=","left":{"kind":"id","line":303,"name":"keycode"},"right":{"kind":"call","line":303,"target":{"kind":"id","line":303,"name":"getkeycode"},"args":[{"kind":"id","line":303,"name":"leftflipperkey"}]},"temporary":true},"body":[
               // VB 305: ' Call user action	
{"kind":"invoke","line":306,"expression":{"kind":"call","line":306,"target":{"kind":"id","line":306,"name":"doflipperlefton"},"args":[]},"endLine":306}]}],"otherwise":[],"endLine":308},
           // VB 310: ' If the Right Flipper Key Has Been Press, Activate The Right Flipper(s)
{"kind":"if","line":311,"branches":[{"condition":{"kind":"binary","line":311,"op":"=","left":{"kind":"id","line":311,"name":"keycode"},"right":{"kind":"call","line":311,"target":{"kind":"id","line":311,"name":"getkeycode"},"args":[{"kind":"id","line":311,"name":"rightflipperkey"}]},"temporary":true},"body":[
               // VB 313: ' Call user action	
{"kind":"invoke","line":314,"expression":{"kind":"call","line":314,"target":{"kind":"id","line":314,"name":"doflipperrighton"},"args":[]},"endLine":314}]}],"otherwise":[],"endLine":316},
           // VB 318: ' Another player starting?
{"kind":"if","line":319,"branches":[{"condition":{"kind":"binary","line":319,"op":"=","left":{"kind":"id","line":319,"name":"keycode"},"right":{"kind":"call","line":319,"target":{"kind":"id","line":319,"name":"getkeycode"},"args":[{"kind":"id","line":319,"name":"startgamekey"}]},"temporary":true},"body":[
               // VB 320: ' must be less than max players and must be on the the very first ball of the game
{"kind":"if","line":321,"branches":[{"condition":{"kind":"binary","line":321,"op":"and","left":{"kind":"binary","line":321,"op":"<","left":{"kind":"id","line":321,"name":"iplayersplayinggame"},"right":{"kind":"id","line":321,"name":"max_players"},"temporary":true},"right":{"kind":"binary","line":321,"op":"=","left":{"kind":"id","line":321,"name":"bonthefirstball"},"right":{"kind":"id","line":321,"name":"true"},"temporary":true},"temporary":true},"body":[
                   // VB 322: ' free play or credits
{"kind":"if","line":323,"branches":[{"condition":{"kind":"binary","line":323,"op":"=","left":{"kind":"id","line":323,"name":"bfreeplay"},"right":{"kind":"id","line":323,"name":"true"},"temporary":true},"body":[
                       // VB 325: ' add the extra player        
{"kind":"assign","line":326,"target":{"kind":"id","line":326,"name":"iplayersplayinggame"},"value":{"kind":"binary","line":326,"op":"+","left":{"kind":"id","line":326,"name":"iplayersplayinggame"},"right":{"kind":"literal","line":326,"value":1}},"objectAssignment":false,"endLine":326},
                       // VB 328: 'AddDebugText "  Extra Player (Free Play)" & iPlayersPlayingGame

                       // VB 330: ' Call user action   				
{"kind":"invoke","line":331,"expression":{"kind":"call","line":331,"target":{"kind":"id","line":331,"name":"doaddplayer"},"args":[{"kind":"id","line":331,"name":"iplayersplayinggame"}]},"endLine":331},
                       // VB 333: ' Update the stats
{"kind":"assign","line":334,"target":{"kind":"id","line":334,"name":"nvtotalgamesplayed"},"value":{"kind":"binary","line":334,"op":"+","left":{"kind":"id","line":334,"name":"nvtotalgamesplayed"},"right":{"kind":"literal","line":334,"value":1}},"objectAssignment":false,"endLine":334}]}],"otherwise":[{"kind":"if","line":336,"branches":[{"condition":{"kind":"binary","line":336,"op":">","left":{"kind":"id","line":336,"name":"nvcredits"},"right":{"kind":"literal","line":336,"value":0},"temporary":true},"body":[
                         // VB 338: ' add the extra player        
{"kind":"assign","line":339,"target":{"kind":"id","line":339,"name":"iplayersplayinggame"},"value":{"kind":"binary","line":339,"op":"+","left":{"kind":"id","line":339,"name":"iplayersplayinggame"},"right":{"kind":"literal","line":339,"value":1}},"objectAssignment":false,"endLine":339},
                         // VB 341: 'AddDebugText "  Extra Player (Credits)" & iPlayersPlayingGame

                         // VB 343: ' Call user action   				
{"kind":"invoke","line":344,"expression":{"kind":"call","line":344,"target":{"kind":"id","line":344,"name":"doaddplayer"},"args":[{"kind":"id","line":344,"name":"iplayersplayinggame"}]},"endLine":344},
                         // VB 346: ' update the stats
{"kind":"assign","line":347,"target":{"kind":"id","line":347,"name":"nvtotalgamesplayed"},"value":{"kind":"binary","line":347,"op":"+","left":{"kind":"id","line":347,"name":"nvtotalgamesplayed"},"right":{"kind":"literal","line":347,"value":1}},"objectAssignment":false,"endLine":347},
                         // VB 349: ' consume a credit 
{"kind":"assign","line":350,"target":{"kind":"id","line":350,"name":"nvcredits"},"value":{"kind":"binary","line":350,"op":"-","left":{"kind":"id","line":350,"name":"nvcredits"},"right":{"kind":"literal","line":350,"value":1}},"objectAssignment":false,"endLine":350},{"kind":"invoke","line":351,"expression":{"kind":"call","line":351,"target":{"kind":"id","line":351,"name":"doshowcredits"},"args":[]},"endLine":351}]}],"otherwise":[
                       // VB 354: ' Not Enough Credits to start a game.  
{"kind":"invoke","line":355,"expression":{"kind":"call","line":355,"target":{"kind":"id","line":355,"name":"donotenoughtcredits"},"args":[]},"endLine":355}],"endLine":356}],"endLine":357}]}],"otherwise":[],"endLine":358}]}],"otherwise":[],"endLine":359}]}],"otherwise":[],"endLine":360}]}],"otherwise":[
     // VB 360: ' If (fpTilted)

     // VB 362: ' If (fpGameInPlay)

     // VB 364: ' there isn't a game in play (we are in the attract mode)

     // VB 365: ' wait for the start key to be pressed and start a new game
{"kind":"if","line":367,"branches":[{"condition":{"kind":"binary","line":367,"op":"=","left":{"kind":"id","line":367,"name":"keycode"},"right":{"kind":"call","line":367,"target":{"kind":"id","line":367,"name":"getkeycode"},"args":[{"kind":"id","line":367,"name":"startgamekey"}]},"temporary":true},"body":[
         // VB 368: ' Free Play Mode ?
{"kind":"if","line":370,"branches":[{"condition":{"kind":"binary","line":370,"op":"=","left":{"kind":"id","line":370,"name":"bfreeplay"},"right":{"kind":"id","line":370,"name":"true"},"temporary":true},"body":[
             // VB 371: ' Yep.  Only allow a game to Start If there are no balls on the playfield.

             // VB 372: ' This can happen If the player starts a game too quick after finishing the

             // VB 373: ' last game and the machine is ejecting any locked balls.
{"kind":"if","line":375,"branches":[{"condition":{"kind":"binary","line":375,"op":"=","left":{"kind":"id","line":375,"name":"iballsonplayfield"},"right":{"kind":"literal","line":375,"value":0},"temporary":true},"body":[
                 // VB 376: ' A Game is now in progress, reset the table for a new Game
{"kind":"invoke","line":377,"expression":{"kind":"call","line":377,"target":{"kind":"id","line":377,"name":"resetfornewgame"},"args":[]},"endLine":377}]}],"otherwise":[],"endLine":378}]}],"otherwise":[
           // VB 382: ' paying by credits, do we have any ?
{"kind":"if","line":383,"branches":[{"condition":{"kind":"binary","line":383,"op":">","left":{"kind":"id","line":383,"name":"nvcredits"},"right":{"kind":"literal","line":383,"value":0},"temporary":true},"body":[
               // VB 385: ' Yep.  Only allow a game to start If there are no balls on the playfield
{"kind":"if","line":386,"branches":[{"condition":{"kind":"binary","line":386,"op":"=","left":{"kind":"id","line":386,"name":"iballsonplayfield"},"right":{"kind":"literal","line":386,"value":0},"temporary":true},"body":[
                   // VB 388: ' remove a credit
{"kind":"assign","line":389,"target":{"kind":"id","line":389,"name":"nvcredits"},"value":{"kind":"binary","line":389,"op":"-","left":{"kind":"id","line":389,"name":"nvcredits"},"right":{"kind":"literal","line":389,"value":1}},"objectAssignment":false,"endLine":389},{"kind":"invoke","line":390,"expression":{"kind":"call","line":390,"target":{"kind":"id","line":390,"name":"doshowcredits"},"args":[]},"endLine":390},
                   // VB 392: ' much the same as above
{"kind":"invoke","line":393,"expression":{"kind":"call","line":393,"target":{"kind":"id","line":393,"name":"resetfornewgame"},"args":[]},"endLine":393}]}],"otherwise":[],"endLine":394}]}],"otherwise":[
             // VB 398: ' Call user action
{"kind":"invoke","line":399,"expression":{"kind":"call","line":399,"target":{"kind":"id","line":399,"name":"donotenoughtcredits"},"args":[]},"endLine":399}],"endLine":401}],"endLine":402}]}],"otherwise":[],"endLine":403}],"endLine":406},
   // VB 406: ' If (fpGameInPlay)

   // VB 409: ' Call Debug Tools
{"kind":"if","line":410,"branches":[{"condition":{"kind":"binary","line":410,"op":"=","left":{"kind":"id","line":410,"name":"bdebugtools"},"right":{"kind":"id","line":410,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":411,"expression":{"kind":"call","line":411,"target":{"kind":"id","line":411,"name":"dodebugtools"},"args":[{"kind":"id","line":411,"name":"keycode"}]},"endLine":411}]}],"otherwise":[],"endLine":412},
   // VB 415: ' Check Debug Tools activation
{"kind":"if","line":416,"branches":[{"condition":{"kind":"binary","line":416,"op":"=","left":{"kind":"id","line":416,"name":"fpgameinplay"},"right":{"kind":"id","line":416,"name":"false"},"temporary":true},"body":[
       // VB 418: ' If D is pressed during AttrackMode, then active Debug Tools
{"kind":"if","line":419,"branches":[{"condition":{"kind":"binary","line":419,"op":"=","left":{"kind":"id","line":419,"name":"keycode"},"right":{"kind":"literal","line":419,"value":32},"temporary":true},"body":[{"kind":"assign","line":420,"target":{"kind":"id","line":420,"name":"bdebugtools"},"value":{"kind":"id","line":420,"name":"true"},"objectAssignment":false,"endLine":420}]}],"otherwise":[],"endLine":422}]}],"otherwise":[],"endLine":424}],"visibility":null,"endLine":427},
 // VB 421: 'AddDebugText "  Debug Tools Activated"

 // VB 430: '

 // VB 431: ' The User Has Released A Key on the Keyboard..

 // VB 432: '
{"kind":"procedure","line":433,"name":"futurepinball_keyreleased","procedureKind":"sub","mode":null,"params":[{"name":"keycode","byval":true}],"body":[
   // VB 435: 'AddDebugText "FuturePinball_KeyReleased(" & KeyCode & ")"

   // VB 437: '

   // VB 438: ' Process any keys which are valid at all times

   // VB 439: '

   // VB 441: ' The Player has released the Plunger, Let it go..
{"kind":"if","line":442,"branches":[{"condition":{"kind":"binary","line":442,"op":"=","left":{"kind":"id","line":442,"name":"keycode"},"right":{"kind":"call","line":442,"target":{"kind":"id","line":442,"name":"getkeycode"},"args":[{"kind":"id","line":442,"name":"plungerkey"}]},"temporary":true},"body":[{"kind":"invoke","line":443,"expression":{"kind":"call","line":443,"target":{"kind":"member","line":443,"object":{"kind":"id","line":443,"name":"plunger"},"name":"letgo"},"args":[]},"endLine":443},{"kind":"invoke","line":444,"expression":{"kind":"call","line":444,"target":{"kind":"id","line":444,"name":"playsound"},"args":[{"kind":"literal","line":444,"value":"sound_plunger"}]},"endLine":444}]}],"otherwise":[],"endLine":445},
   // VB 447: '

   // VB 448: ' Process The Next set of keys depeding of wether there is a game in progress or not

   // VB 449: '

   // VB 451: ' Is A Game in Progress?
{"kind":"if","line":452,"branches":[{"condition":{"kind":"binary","line":452,"op":"=","left":{"kind":"id","line":452,"name":"fpgameinplay"},"right":{"kind":"id","line":452,"name":"true"},"temporary":true},"body":[
       // VB 454: ' and not tilted
{"kind":"if","line":455,"branches":[{"condition":{"kind":"binary","line":455,"op":"=","left":{"kind":"id","line":455,"name":"fptilted"},"right":{"kind":"id","line":455,"name":"false"},"temporary":true},"body":[
           // VB 457: ' The Left Flipper Key has been released, Turn Off the Left Flipper(s)
{"kind":"if","line":458,"branches":[{"condition":{"kind":"binary","line":458,"op":"=","left":{"kind":"id","line":458,"name":"keycode"},"right":{"kind":"call","line":458,"target":{"kind":"id","line":458,"name":"getkeycode"},"args":[{"kind":"id","line":458,"name":"leftflipperkey"}]},"temporary":true},"body":[
               // VB 460: 'Call user action
{"kind":"invoke","line":461,"expression":{"kind":"call","line":461,"target":{"kind":"id","line":461,"name":"doflipperleftoff"},"args":[]},"endLine":461}]}],"otherwise":[],"endLine":463},
           // VB 465: ' The Right Flipper Key has been released, Turn Off the Right Flipper(s)
{"kind":"if","line":466,"branches":[{"condition":{"kind":"binary","line":466,"op":"=","left":{"kind":"id","line":466,"name":"keycode"},"right":{"kind":"call","line":466,"target":{"kind":"id","line":466,"name":"getkeycode"},"args":[{"kind":"id","line":466,"name":"rightflipperkey"}]},"temporary":true},"body":[
               // VB 468: 'Call user action
{"kind":"invoke","line":469,"expression":{"kind":"call","line":469,"target":{"kind":"id","line":469,"name":"doflipperrightoff"},"args":[]},"endLine":469}]}],"otherwise":[],"endLine":471}]}],"otherwise":[],"endLine":473}]}],"otherwise":[],"endLine":475}],"visibility":null,"endLine":477},
 // VB 480: '

 // VB 481: ' The User Has Paused The Game.. 

 // VB 482: '
{"kind":"procedure","line":483,"name":"futurepinball_paused","procedureKind":"sub","mode":null,"params":[],"body":[],"visibility":null,"endLine":487},
 // VB 485: 'AddDebugText "FuturePinball_Paused()"

 // VB 490: '

 // VB 491: ' The User Has UnPaused (Resumed) The Game.. 

 // VB 492: '
{"kind":"procedure","line":493,"name":"futurepinball_unpaused","procedureKind":"sub","mode":null,"params":[],"body":[],"visibility":null,"endLine":497},
 // VB 495: 'AddDebugText "FuturePinball_Paused()"

 // VB 500: '

 // VB 501: ' The Played has Nudged the Table a little too hard/much and a Warning

 // VB 502: ' must be given to the player

 // VB 503: '
{"kind":"procedure","line":504,"name":"futurepinball_tiltwarning","procedureKind":"sub","mode":null,"params":[{"name":"warnings","byval":true}],"body":[
   // VB 506: 'AddDebugText "FuturePinball_TiltWarning(" & Warnings & ")"

   // VB 508: 'Call user action
{"kind":"invoke","line":509,"expression":{"kind":"call","line":509,"target":{"kind":"id","line":509,"name":"dotiltwarning"},"args":[]},"endLine":509}],"visibility":null,"endLine":511},
 // VB 514: '

 // VB 515: ' The Player has tilted the machine (Too Many Warnings)

 // VB 516: '
{"kind":"procedure","line":517,"name":"futurepinball_tilted","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 519: 'AddDebugText "FuturePinball_Tilted()"

   // VB 521: ' play a sound
{"kind":"invoke","line":522,"expression":{"kind":"call","line":522,"target":{"kind":"id","line":522,"name":"playsound"},"args":[{"kind":"literal","line":522,"value":"Tilt"}]},"endLine":522},
   // VB 524: ' ensure that the flippers are down (as the keys won't work from now on)
{"kind":"invoke","line":525,"expression":{"kind":"call","line":525,"target":{"kind":"id","line":525,"name":"doflipperleftoff"},"args":[]},"endLine":525},{"kind":"invoke","line":526,"expression":{"kind":"call","line":526,"target":{"kind":"id","line":526,"name":"doflipperrightoff"},"args":[]},"endLine":526},
   // VB 528: 'Call user action
{"kind":"invoke","line":529,"expression":{"kind":"call","line":529,"target":{"kind":"id","line":529,"name":"dotilted"},"args":[]},"endLine":529},
   // VB 531: ' start the tilt recovery timer which waits until all balls have drained

   // VB 532: ' before doing the End of ball sequence (or End of game)
{"kind":"assign","line":533,"target":{"kind":"member","line":533,"object":{"kind":"id","line":533,"name":"timertiltrecovery"},"name":"interval"},"value":{"kind":"literal","line":533,"value":2000},"objectAssignment":false,"endLine":533},{"kind":"assign","line":534,"target":{"kind":"member","line":534,"object":{"kind":"id","line":534,"name":"timertiltrecovery"},"name":"enabled"},"value":{"kind":"id","line":534,"name":"true"},"objectAssignment":false,"endLine":534}],"visibility":null,"endLine":536},
 // VB 540: '

 // VB 541: ' The tilt recovery timer waits for all the balls to drain before continuing on 

 // VB 542: ' as per normal

 // VB 543: '
{"kind":"procedure","line":544,"name":"timertiltrecovery_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 546: 'AddDebugText "TimerTiltRecovery_Expired()"

   // VB 548: ' disable the timer
{"kind":"assign","line":549,"target":{"kind":"member","line":549,"object":{"kind":"id","line":549,"name":"timertiltrecovery"},"name":"enabled"},"value":{"kind":"id","line":549,"name":"false"},"objectAssignment":false,"endLine":549},
   // VB 551: ' If all the balls have been drained Then..
{"kind":"if","line":552,"branches":[{"condition":{"kind":"binary","line":552,"op":"=","left":{"kind":"id","line":552,"name":"iballsonplayfield"},"right":{"kind":"literal","line":552,"value":0},"temporary":true},"body":[
       // VB 554: ' do the normal End of ball thing (this dosn't give a bonus If the table is tilted)
{"kind":"invoke","line":555,"expression":{"kind":"call","line":555,"target":{"kind":"id","line":555,"name":"endofball"},"args":[]},"endLine":555}]}],"otherwise":[
     // VB 559: ' Else retry (checks again in another second)
{"kind":"assign","line":560,"target":{"kind":"member","line":560,"object":{"kind":"id","line":560,"name":"timertiltrecovery"},"name":"interval"},"value":{"kind":"literal","line":560,"value":1000},"objectAssignment":false,"endLine":560},{"kind":"assign","line":561,"target":{"kind":"member","line":561,"object":{"kind":"id","line":561,"name":"timertiltrecovery"},"name":"enabled"},"value":{"kind":"id","line":561,"name":"true"},"objectAssignment":false,"endLine":561}],"endLine":563}],"visibility":null,"endLine":565},
 // VB 568: '

 // VB 569: ' A Music Channel has finished Playing. 

 // VB 570: '

 // VB 571: ' Channel is set to the channel number that has finished.

 // VB 572: '
{"kind":"procedure","line":573,"name":"futurepinball_musicfinished","procedureKind":"sub","mode":null,"params":[{"name":"channel","byval":true}],"body":[],"visibility":null,"endLine":577},
 // VB 575: 'AddDebugText "FuturePinball_MusicFinished(" & Channel & ")"

 // VB 580: '

 // VB 581: ' High Score entry has been completed by the player. 

 // VB 582: '

 // VB 583: ' Position is set to the position in the high score table (1 - 4)

 // VB 584: ' If it is set to 0 Then there was no new High Score

 // VB 585: '

 // VB 586: ' Special is set to 1 If the Special High Score was beaten

 // VB 587: '
{"kind":"procedure","line":588,"name":"futurepinball_nameentrycomplete","procedureKind":"sub","mode":null,"params":[{"name":"position","byval":true},{"name":"special","byval":true}],"body":[
   // VB 590: 'AddDebugText "FuturePinball_NameEntryComplete(" & Position & "," & Special & ")"

   // VB 592: ' has the player beaten a high score
{"kind":"if","line":593,"branches":[{"condition":{"kind":"binary","line":593,"op":"<>","left":{"kind":"id","line":593,"name":"position"},"right":{"kind":"literal","line":593,"value":0},"temporary":true},"body":[]}],"otherwise":[],"endLine":595},
   // VB 594: ' maybe award something (like an extra credit) based on the high score position

   // VB 597: ' has the player beaten the special score (If applicable)
{"kind":"if","line":598,"branches":[{"condition":{"kind":"binary","line":598,"op":"<>","left":{"kind":"id","line":598,"name":"special"},"right":{"kind":"literal","line":598,"value":0},"temporary":true},"body":[]}],"otherwise":[],"endLine":599},{"kind":"assign","line":601,"target":{"kind":"id","line":601,"name":"benteringahighscore"},"value":{"kind":"id","line":601,"name":"false"},"objectAssignment":false,"endLine":601},
   // VB 603: ' check to see If there are any more players playing to the current game
{"kind":"invoke","line":604,"expression":{"kind":"call","line":604,"target":{"kind":"id","line":604,"name":"endofballcomplete"},"args":[]},"endLine":604}],"visibility":null,"endLine":606},
 // VB 609: '

 // VB 610: ' Load any operator switches

 // VB 611: '

 // VB 612: ' nvR1 = 666 (Magic number)

 // VB 613: ' nvR2 = 1 (FreePlay) / 0 (Credits)

 // VB 614: ' nvBallsPerGame = 3/5/7

 // VB 615: '
{"kind":"procedure","line":616,"name":"loadoperatorswitches","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 618: 'AddDebugText "LoadOperatorSwitches()"

   // VB 620: ' Check if switches are initialized, else reset to default 
{"kind":"if","line":621,"branches":[{"condition":{"kind":"binary","line":621,"op":"<>","left":{"kind":"id","line":621,"name":"nvr1"},"right":{"kind":"literal","line":621,"value":666},"temporary":true},"body":[
       // VB 622: ' the FPREngine haven't been initialized, so reset everythings
{"kind":"invoke","line":623,"expression":{"kind":"call","line":623,"target":{"kind":"id","line":623,"name":"resetoperatorswitches"},"args":[]},"endLine":623}]}],"otherwise":[],"endLine":624},
   // VB 626: ' We want the player to put in credits (Change this )
{"kind":"if","line":627,"branches":[{"condition":{"kind":"binary","line":627,"op":"=","left":{"kind":"id","line":627,"name":"nvr2"},"right":{"kind":"literal","line":627,"value":1},"temporary":true},"body":[{"kind":"assign","line":628,"target":{"kind":"id","line":628,"name":"bfreeplay"},"value":{"kind":"id","line":628,"name":"true"},"objectAssignment":false,"endLine":628}]}],"otherwise":[{"kind":"assign","line":630,"target":{"kind":"id","line":630,"name":"bfreeplay"},"value":{"kind":"id","line":630,"name":"false"},"objectAssignment":false,"endLine":630}],"endLine":631}],"visibility":null,"endLine":634},
 // VB 638: '

 // VB 639: ' Reset operator switches to default

 // VB 640: '
{"kind":"procedure","line":641,"name":"resetoperatorswitches","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 643: 'AddDebugText "ResetOperatorSwitches()"

   // VB 645: ' Magic Number
{"kind":"assign","line":646,"target":{"kind":"id","line":646,"name":"nvr1"},"value":{"kind":"literal","line":646,"value":666},"objectAssignment":false,"endLine":646},
   // VB 648: ' FreePlay ?
{"kind":"assign","line":649,"target":{"kind":"id","line":649,"name":"nvr2"},"value":{"kind":"id","line":649,"name":"default_freeplay"},"objectAssignment":false,"endLine":649},
   // VB 651: ' Default balls per game
{"kind":"assign","line":652,"target":{"kind":"id","line":652,"name":"nvballspergame"},"value":{"kind":"id","line":652,"name":"default_balls_per_game"},"objectAssignment":false,"endLine":652},
   // VB 654: ' Reset games stats
{"kind":"assign","line":655,"target":{"kind":"id","line":655,"name":"nvtotalgamesplayed"},"value":{"kind":"literal","line":655,"value":0},"objectAssignment":false,"endLine":655},
   // VB 657: ' Reset HighScores
{"kind":"assign","line":658,"target":{"kind":"id","line":658,"name":"nvhighscore1"},"value":{"kind":"literal","line":658,"value":54490290},"objectAssignment":false,"endLine":658},{"kind":"assign","line":659,"target":{"kind":"id","line":659,"name":"nvhighscore2"},"value":{"kind":"literal","line":659,"value":38425160},"objectAssignment":false,"endLine":659},{"kind":"assign","line":660,"target":{"kind":"id","line":660,"name":"nvhighscore3"},"value":{"kind":"literal","line":660,"value":32127820},"objectAssignment":false,"endLine":660},{"kind":"assign","line":661,"target":{"kind":"id","line":661,"name":"nvhighscore4"},"value":{"kind":"literal","line":661,"value":25250390},"objectAssignment":false,"endLine":661},{"kind":"assign","line":663,"target":{"kind":"id","line":663,"name":"nvhighscore1name"},"value":{"kind":"literal","line":663,"value":"LVR"},"objectAssignment":false,"endLine":663},{"kind":"assign","line":664,"target":{"kind":"id","line":664,"name":"nvhighscore2name"},"value":{"kind":"literal","line":664,"value":"MOG"},"objectAssignment":false,"endLine":664},{"kind":"assign","line":665,"target":{"kind":"id","line":665,"name":"nvhighscore3name"},"value":{"kind":"literal","line":665,"value":"OLF"},"objectAssignment":false,"endLine":665},{"kind":"assign","line":666,"target":{"kind":"id","line":666,"name":"nvhighscore4name"},"value":{"kind":"literal","line":666,"value":"GUS"},"objectAssignment":false,"endLine":666},
   // VB 668: ' Reset credits
{"kind":"assign","line":669,"target":{"kind":"id","line":669,"name":"nvcredits"},"value":{"kind":"literal","line":669,"value":0},"objectAssignment":false,"endLine":669},{"kind":"invoke","line":670,"expression":{"kind":"call","line":670,"target":{"kind":"id","line":670,"name":"doshowcredits"},"args":[]},"endLine":670}],"visibility":null,"endLine":672},
 // VB 676: '

 // VB 677: ' Initialise the Table for a new Game

 // VB 678: '
{"kind":"procedure","line":679,"name":"resetfornewgame","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":681,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":681},
   // VB 683: 'AddDebugText "ResetForNewGame()"

   // VB 685: ' get Future Pinball to zero out the nvScore (and nvSpecialScore) Variables

   // VB 686: ' aswell and ensure the camera is looking in the right direction.

   // VB 687: ' this also Sets the fpGameInPlay flag
{"kind":"invoke","line":688,"expression":{"kind":"call","line":688,"target":{"kind":"id","line":688,"name":"begingame"},"args":[]},"endLine":688},
   // VB 690: ' increment the total number of games played
{"kind":"assign","line":691,"target":{"kind":"id","line":691,"name":"nvtotalgamesplayed"},"value":{"kind":"binary","line":691,"op":"+","left":{"kind":"id","line":691,"name":"nvtotalgamesplayed"},"right":{"kind":"literal","line":691,"value":1}},"objectAssignment":false,"endLine":691},
   // VB 693: ' Start with player 1
{"kind":"assign","line":694,"target":{"kind":"id","line":694,"name":"icurrentplayer"},"value":{"kind":"literal","line":694,"value":1},"objectAssignment":false,"endLine":694},
   // VB 696: ' Single player (for now, more can be added in later)
{"kind":"assign","line":697,"target":{"kind":"id","line":697,"name":"iplayersplayinggame"},"value":{"kind":"literal","line":697,"value":1},"objectAssignment":false,"endLine":697},
   // VB 699: ' We are on the First Ball (for Player One)
{"kind":"assign","line":700,"target":{"kind":"id","line":700,"name":"bonthefirstball"},"value":{"kind":"id","line":700,"name":"true"},"objectAssignment":false,"endLine":700},
   // VB 702: ' initialise any other flags
{"kind":"assign","line":703,"target":{"kind":"id","line":703,"name":"bmultiballmode"},"value":{"kind":"id","line":703,"name":"false"},"objectAssignment":false,"endLine":703},
   // VB 706: ' initialise all the variables which are used for the duration of the game

   // VB 707: ' (do all players incase any new ones start a game)
{"kind":"for","line":708,"name":"i","each":false,"collection":null,"from":{"kind":"literal","line":708,"value":1},"to":{"kind":"id","line":708,"name":"max_players"},"step":null,"body":[
     // VB 710: ' Bonus Points for the current player
{"kind":"assign","line":711,"target":{"kind":"call","line":711,"target":{"kind":"id","line":711,"name":"aibonuspoints"},"args":[{"kind":"id","line":711,"name":"i"}]},"value":{"kind":"literal","line":711,"value":0},"objectAssignment":false,"endLine":711},
     // VB 713: ' Initial Bonus Multiplier
{"kind":"assign","line":714,"target":{"kind":"call","line":714,"target":{"kind":"id","line":714,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":714,"name":"i"}]},"value":{"kind":"literal","line":714,"value":1},"objectAssignment":false,"endLine":714},{"kind":"assign","line":715,"target":{"kind":"call","line":715,"target":{"kind":"id","line":715,"name":"aibonusmultiplierlit"},"args":[{"kind":"id","line":715,"name":"i"}]},"value":{"kind":"literal","line":715,"value":1},"objectAssignment":false,"endLine":715},
     // VB 717: ' Balls Per Game
{"kind":"assign","line":718,"target":{"kind":"call","line":718,"target":{"kind":"id","line":718,"name":"aiballsremaining"},"args":[{"kind":"id","line":718,"name":"i"}]},"value":{"kind":"id","line":718,"name":"nvballspergame"},"objectAssignment":false,"endLine":718},
     // VB 720: ' Number of EB's out-standing
{"kind":"assign","line":721,"target":{"kind":"call","line":721,"target":{"kind":"id","line":721,"name":"aiextraballsawards"},"args":[{"kind":"id","line":721,"name":"i"}]},"value":{"kind":"literal","line":721,"value":0},"objectAssignment":false,"endLine":721},
     // VB 723: ' Hold Bonus
{"kind":"assign","line":724,"target":{"kind":"call","line":724,"target":{"kind":"id","line":724,"name":"abholdbonus"},"args":[{"kind":"id","line":724,"name":"i"}]},"value":{"kind":"id","line":724,"name":"false"},"objectAssignment":false,"endLine":724},
     // VB 726: ' Hold Bonus Multiplier
{"kind":"assign","line":727,"target":{"kind":"call","line":727,"target":{"kind":"id","line":727,"name":"abholdbonusmultiplier"},"args":[{"kind":"id","line":727,"name":"i"}]},"value":{"kind":"id","line":727,"name":"false"},"objectAssignment":false,"endLine":727},
     // VB 729: ' Hold Bonus Multiplier Lit
{"kind":"assign","line":730,"target":{"kind":"call","line":730,"target":{"kind":"id","line":730,"name":"abholdbonusmultiplierlit"},"args":[{"kind":"id","line":730,"name":"i"}]},"value":{"kind":"id","line":730,"name":"false"},"objectAssignment":false,"endLine":730}],"endLine":731},
   // VB 733: ' Call user action
{"kind":"invoke","line":734,"expression":{"kind":"call","line":734,"target":{"kind":"id","line":734,"name":"doresetfornewgame"},"args":[]},"endLine":734},
   // VB 736: ' set up the start delay to handle any Start of Game Attract Sequence
{"kind":"assign","line":737,"target":{"kind":"member","line":737,"object":{"kind":"id","line":737,"name":"timerfirstballdelay"},"name":"interval"},"value":{"kind":"literal","line":737,"value":500},"objectAssignment":false,"endLine":737},{"kind":"assign","line":738,"target":{"kind":"member","line":738,"object":{"kind":"id","line":738,"name":"timerfirstballdelay"},"name":"enabled"},"value":{"kind":"id","line":738,"name":"true"},"objectAssignment":false,"endLine":738}],"visibility":null,"endLine":740},
 // VB 743: '

 // VB 744: ' This Timer is used to delay the start of a game to allow any attract sequence to 

 // VB 745: ' complete.  When it expires it creates a ball for the player to start playing with

 // VB 746: '
{"kind":"procedure","line":747,"name":"timerfirstballdelay_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 749: 'AddDebugText "TimerFirstBallDelay_Expired()"

   // VB 751: ' stop the timer
{"kind":"assign","line":752,"target":{"kind":"member","line":752,"object":{"kind":"id","line":752,"name":"timerfirstballdelay"},"name":"enabled"},"value":{"kind":"id","line":752,"name":"false"},"objectAssignment":false,"endLine":752},
   // VB 754: ' reset the table for a new ball
{"kind":"invoke","line":755,"expression":{"kind":"call","line":755,"target":{"kind":"id","line":755,"name":"resetfornewplayerball"},"args":[]},"endLine":755}],"visibility":null,"endLine":757},
 // VB 761: '

 // VB 762: ' (Re-)Initialise the Table for a new ball (either a new ball after the player has 

 // VB 763: ' lost one or we have moved onto the next player (if multiple are playing))

 // VB 764: '
{"kind":"procedure","line":765,"name":"resetfornewplayerball","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 767: 'AddDebugText "ResetForNewPlayerBall()"

   // VB 769: ' kill the last switch hit (this variable is very usefull for game control)
{"kind":"assign","line":770,"target":{"kind":"id","line":770,"name":"plastswitchhit"},"value":{"kind":"id","line":770,"name":"triggerdummy"},"objectAssignment":true,"endLine":770},
   // VB 772: ' Reset Bonus Hold flags
{"kind":"if","line":773,"branches":[{"condition":{"kind":"binary","line":773,"op":"=","left":{"kind":"call","line":773,"target":{"kind":"id","line":773,"name":"abholdbonus"},"args":[{"kind":"id","line":773,"name":"icurrentplayer"}]},"right":{"kind":"id","line":773,"name":"true"},"temporary":true},"body":[
       // VB 774: ' Hold Bonus only for this ball
{"kind":"assign","line":775,"target":{"kind":"call","line":775,"target":{"kind":"id","line":775,"name":"abholdbonus"},"args":[{"kind":"id","line":775,"name":"icurrentplayer"}]},"value":{"kind":"id","line":775,"name":"false"},"objectAssignment":false,"endLine":775}]}],"otherwise":[
     // VB 777: ' Reset Bonus
{"kind":"assign","line":778,"target":{"kind":"call","line":778,"target":{"kind":"id","line":778,"name":"aibonuspoints"},"args":[{"kind":"id","line":778,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":778,"value":0},"objectAssignment":false,"endLine":778}],"endLine":779},
   // VB 782: ' Reset Bonus Multiplier Hold
{"kind":"if","line":783,"branches":[{"condition":{"kind":"binary","line":783,"op":"=","left":{"kind":"call","line":783,"target":{"kind":"id","line":783,"name":"abholdbonusmultiplier"},"args":[{"kind":"id","line":783,"name":"icurrentplayer"}]},"right":{"kind":"id","line":783,"name":"true"},"temporary":true},"body":[
       // VB 784: ' Hold Bonus Multiplier Hold only for this ball
{"kind":"assign","line":785,"target":{"kind":"call","line":785,"target":{"kind":"id","line":785,"name":"abholdbonusmultiplier"},"args":[{"kind":"id","line":785,"name":"icurrentplayer"}]},"value":{"kind":"id","line":785,"name":"false"},"objectAssignment":false,"endLine":785}]}],"otherwise":[
     // VB 787: ' Reset Bonus Multiplier
{"kind":"assign","line":788,"target":{"kind":"call","line":788,"target":{"kind":"id","line":788,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":788,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":788,"value":1},"objectAssignment":false,"endLine":788}],"endLine":789},
   // VB 792: ' Reset Bonus Multiplier Lit Hold
{"kind":"if","line":793,"branches":[{"condition":{"kind":"binary","line":793,"op":"=","left":{"kind":"call","line":793,"target":{"kind":"id","line":793,"name":"abholdbonusmultiplierlit"},"args":[{"kind":"id","line":793,"name":"icurrentplayer"}]},"right":{"kind":"id","line":793,"name":"true"},"temporary":true},"body":[
       // VB 794: ' Hold Bonus Multiplier Lit only for this ball
{"kind":"assign","line":795,"target":{"kind":"call","line":795,"target":{"kind":"id","line":795,"name":"abholdbonusmultiplierlit"},"args":[{"kind":"id","line":795,"name":"icurrentplayer"}]},"value":{"kind":"id","line":795,"name":"false"},"objectAssignment":false,"endLine":795}]}],"otherwise":[
     // VB 797: ' Reset Bonus Multiplier Lit to Bonus Multiplier
{"kind":"assign","line":798,"target":{"kind":"call","line":798,"target":{"kind":"id","line":798,"name":"aibonusmultiplierlit"},"args":[{"kind":"id","line":798,"name":"icurrentplayer"}]},"value":{"kind":"call","line":798,"target":{"kind":"id","line":798,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":798,"name":"icurrentplayer"}]},"objectAssignment":false,"endLine":798}],"endLine":799},
   // VB 802: ' Call user action
{"kind":"invoke","line":803,"expression":{"kind":"call","line":803,"target":{"kind":"id","line":803,"name":"doresetfornewplayerball"},"args":[]},"endLine":803},
   // VB 805: ' create a new ball in the shooters lane
{"kind":"invoke","line":806,"expression":{"kind":"call","line":806,"target":{"kind":"id","line":806,"name":"createnewball"},"args":[]},"endLine":806}],"visibility":null,"endLine":808},
 // VB 812: '

 // VB 813: ' Create a new ball on the Playfield

 // VB 814: '
{"kind":"procedure","line":815,"name":"createnewball","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 817: 'AddDebugText "CreateNewBall()"

   // VB 819: ' Create a ball is the plunger lane is empty
{"kind":"if","line":820,"branches":[{"condition":{"kind":"binary","line":820,"op":"=","left":{"kind":"id","line":820,"name":"bballinplungerlane"},"right":{"kind":"id","line":820,"name":"false"},"temporary":true},"body":[
       // VB 822: ' sound
{"kind":"invoke","line":823,"expression":{"kind":"call","line":823,"target":{"kind":"id","line":823,"name":"playsound"},"args":[{"kind":"literal","line":823,"value":"sound_kicker"}]},"endLine":823},
       // VB 825: ' create a ball in the plunger lane kicker.
{"kind":"invoke","line":826,"expression":{"kind":"call","line":826,"target":{"kind":"member","line":826,"object":{"kind":"id","line":826,"name":"kickerplunger"},"name":"createball"},"args":[]},"endLine":826},
       // VB 828: ' There is a (or another) ball on the playfield
{"kind":"assign","line":829,"target":{"kind":"id","line":829,"name":"iballsonplayfield"},"value":{"kind":"binary","line":829,"op":"+","left":{"kind":"id","line":829,"name":"iballsonplayfield"},"right":{"kind":"literal","line":829,"value":1}},"objectAssignment":false,"endLine":829},
       // VB 831: ' kick it out..
{"kind":"invoke","line":832,"expression":{"kind":"call","line":832,"target":{"kind":"member","line":832,"object":{"kind":"id","line":832,"name":"kickerplunger"},"name":"solenoidpulse"},"args":[]},"endLine":832}]}],"otherwise":[],"endLine":838}],"visibility":null,"endLine":840},
 // VB 836: 'AddDebugText "  ERROR : a ball is already in the plunger lane"

 // VB 844: '

 // VB 845: ' The Player has lost his ball (there are no more balls on the playfield).

 // VB 846: ' Handle any bonus points awarded

 // VB 847: '
{"kind":"procedure","line":848,"name":"endofball","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 850: 'AddDebugText "EndOfBall()"

   // VB 853: ' the first ball has been lost. From this point on no new players can join in
{"kind":"assign","line":854,"target":{"kind":"id","line":854,"name":"bonthefirstball"},"value":{"kind":"id","line":854,"name":"false"},"objectAssignment":false,"endLine":854},
   // VB 857: ' Call user action
{"kind":"invoke","line":858,"expression":{"kind":"call","line":858,"target":{"kind":"id","line":858,"name":"doendofball"},"args":[]},"endLine":858},
   // VB 861: ' only process any of this If the table is not tilted.  (the tilt recovery 

   // VB 862: ' mechanism will handle any extra balls or End of game)
{"kind":"if","line":863,"branches":[{"condition":{"kind":"binary","line":863,"op":"=","left":{"kind":"id","line":863,"name":"fptilted"},"right":{"kind":"id","line":863,"name":"false"},"temporary":true},"body":[
       // VB 865: ' add a bit of a delay to allow for the bonus points to be added up
{"kind":"assign","line":866,"target":{"kind":"id","line":866,"name":"bonusdelaytime"},"value":{"kind":"literal","line":866,"value":1000},"objectAssignment":false,"endLine":866},
       // VB 868: ' Call user action
{"kind":"invoke","line":869,"expression":{"kind":"call","line":869,"target":{"kind":"id","line":869,"name":"dobonuscountup"},"args":[]},"endLine":869}]}],"otherwise":[
     // VB 872: ' no bonus, so move to the next state quickly
{"kind":"assign","line":873,"target":{"kind":"id","line":873,"name":"bonusdelaytime"},"value":{"kind":"literal","line":873,"value":20},"objectAssignment":false,"endLine":873}],"endLine":874},
   // VB 877: ' start the End of ball timer which allows you to add a delay at this point
{"kind":"assign","line":878,"target":{"kind":"member","line":878,"object":{"kind":"id","line":878,"name":"timerendofball"},"name":"interval"},"value":{"kind":"id","line":878,"name":"bonusdelaytime"},"objectAssignment":false,"endLine":878},{"kind":"assign","line":879,"target":{"kind":"member","line":879,"object":{"kind":"id","line":879,"name":"timerendofball"},"name":"enabled"},"value":{"kind":"id","line":879,"name":"true"},"objectAssignment":false,"endLine":879}],"visibility":null,"endLine":881},
 // VB 884: ' The Timer which delays the machine to allow any bonus points to be added up

 // VB 885: ' has expired.  Check to see If there are any extra balls for this player.

 // VB 886: ' If not, Then check to see If this was the last ball (of the iCurrentPlayer)

 // VB 887: '
{"kind":"procedure","line":888,"name":"timerendofball_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 890: 'AddDebugText "TimerEndOfBall_Expired()"

   // VB 892: ' disable the timer
{"kind":"assign","line":893,"target":{"kind":"member","line":893,"object":{"kind":"id","line":893,"name":"timerendofball"},"name":"enabled"},"value":{"kind":"id","line":893,"name":"false"},"objectAssignment":false,"endLine":893},
   // VB 895: ' If were tilted, reset the internal tilted flag (this will also 

   // VB 896: ' set fpTiltWarnings back to zero) which is useful If we are changing player LOL
{"kind":"assign","line":897,"target":{"kind":"id","line":897,"name":"fptilted"},"value":{"kind":"id","line":897,"name":"false"},"objectAssignment":false,"endLine":897},
   // VB 899: ' has the player won an extra-ball ? (might be multiple outstanding)
{"kind":"if","line":900,"branches":[{"condition":{"kind":"binary","line":900,"op":"<>","left":{"kind":"call","line":900,"target":{"kind":"id","line":900,"name":"aiextraballsawards"},"args":[{"kind":"id","line":900,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":900,"value":0},"temporary":true},"body":[
       // VB 902: 'AddDebugText "  Extra Ball"

       // VB 904: ' yep got to give it to them
{"kind":"assign","line":905,"target":{"kind":"call","line":905,"target":{"kind":"id","line":905,"name":"aiextraballsawards"},"args":[{"kind":"id","line":905,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":905,"op":"-","left":{"kind":"call","line":905,"target":{"kind":"id","line":905,"name":"aiextraballsawards"},"args":[{"kind":"id","line":905,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":905,"value":1}},"objectAssignment":false,"endLine":905},
       // VB 907: ' Call user action
{"kind":"invoke","line":908,"expression":{"kind":"call","line":908,"target":{"kind":"id","line":908,"name":"doextraball"},"args":[]},"endLine":908},
       // VB 910: ' Create a new ball in the shooters lane

       // VB 911: ' CreateNewBall()	
{"kind":"invoke","line":912,"expression":{"kind":"call","line":912,"target":{"kind":"id","line":912,"name":"resetfornewplayerball"},"args":[]},"endLine":912}]}],"otherwise":[
     // VB 915: ' no extra balls
{"kind":"assign","line":917,"target":{"kind":"call","line":917,"target":{"kind":"id","line":917,"name":"aiballsremaining"},"args":[{"kind":"id","line":917,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":917,"op":"-","left":{"kind":"call","line":917,"target":{"kind":"id","line":917,"name":"aiballsremaining"},"args":[{"kind":"id","line":917,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":917,"value":1}},"objectAssignment":false,"endLine":917},
     // VB 919: ' was that the last ball ?
{"kind":"if","line":920,"branches":[{"condition":{"kind":"binary","line":920,"op":"<=","left":{"kind":"call","line":920,"target":{"kind":"id","line":920,"name":"aiballsremaining"},"args":[{"kind":"id","line":920,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":920,"value":0},"temporary":true},"body":[
         // VB 922: 'AddDebugText "  No More Balls, High Score Entry"

         // VB 924: ' Submit the iCurrentPlayers score to the High Score system built into Future Pinball

         // VB 925: ' If they have gotten a high score Then it will ask them for their initials.  If not

         // VB 926: ' it will call the FuturePinball_NameEntryComplete right away
{"kind":"assign","line":927,"target":{"kind":"id","line":927,"name":"benteringahighscore"},"value":{"kind":"id","line":927,"name":"true"},"objectAssignment":false,"endLine":927},{"kind":"invoke","line":928,"expression":{"kind":"call","line":928,"target":{"kind":"id","line":928,"name":"enterhighscore"},"args":[{"kind":"id","line":928,"name":"icurrentplayer"}]},"endLine":928}]}],"otherwise":[
       // VB 930: ' you may wish to play some music at this point

       // VB 931: ' TODO'

       // VB 935: ' not the last ball (for that player)

       // VB 936: ' If multiple players are playing Then move onto the next one
{"kind":"invoke","line":937,"expression":{"kind":"call","line":937,"target":{"kind":"id","line":937,"name":"endofballcomplete"},"args":[]},"endLine":937}],"endLine":939}],"endLine":941}],"visibility":null,"endLine":943},
 // VB 946: ' This function is called when the End of bonus display

 // VB 947: ' (or high score entry finished) and it either End the game or

 // VB 948: ' move onto the next player (or the next ball of the same player)

 // VB 949: '
{"kind":"procedure","line":950,"name":"endofballcomplete","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 952: 'AddDebugText "EndOfBallComplete()"
{"kind":"dim","line":954,"declarations":[{"name":"nextplayer","dimensions":null,"value":null}],"preserve":false,"endLine":954},
   // VB 956: ' are there multiple players playing this game ?
{"kind":"if","line":957,"branches":[{"condition":{"kind":"binary","line":957,"op":">","left":{"kind":"id","line":957,"name":"iplayersplayinggame"},"right":{"kind":"literal","line":957,"value":1},"temporary":true},"body":[
       // VB 958: ' Then move to the next player
{"kind":"assign","line":959,"target":{"kind":"id","line":959,"name":"nextplayer"},"value":{"kind":"binary","line":959,"op":"+","left":{"kind":"id","line":959,"name":"icurrentplayer"},"right":{"kind":"literal","line":959,"value":1}},"objectAssignment":false,"endLine":959},
       // VB 960: ' are we going from the last player back to the first

       // VB 961: ' (ie say from player 4 back to player 1)
{"kind":"if","line":962,"branches":[{"condition":{"kind":"binary","line":962,"op":">","left":{"kind":"id","line":962,"name":"nextplayer"},"right":{"kind":"id","line":962,"name":"iplayersplayinggame"},"temporary":true},"body":[{"kind":"assign","line":963,"target":{"kind":"id","line":963,"name":"nextplayer"},"value":{"kind":"literal","line":963,"value":1},"objectAssignment":false,"endLine":963}]}],"otherwise":[],"endLine":964}]}],"otherwise":[{"kind":"assign","line":966,"target":{"kind":"id","line":966,"name":"nextplayer"},"value":{"kind":"id","line":966,"name":"icurrentplayer"},"objectAssignment":false,"endLine":966}],"endLine":967},
   // VB 969: 'AddDebugText "  Next Player = " & NextPlayer

   // VB 971: ' is it the End of the game ? (all balls been lost for all players)
{"kind":"if","line":972,"branches":[{"condition":{"kind":"binary","line":972,"op":"and","left":{"kind":"binary","line":972,"op":"<=","left":{"kind":"call","line":972,"target":{"kind":"id","line":972,"name":"aiballsremaining"},"args":[{"kind":"id","line":972,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":972,"value":0},"temporary":true},"right":{"kind":"binary","line":972,"op":"<=","left":{"kind":"call","line":972,"target":{"kind":"id","line":972,"name":"aiballsremaining"},"args":[{"kind":"id","line":972,"name":"nextplayer"}]},"right":{"kind":"literal","line":972,"value":0},"temporary":true},"temporary":true},"body":[
       // VB 974: ' TODO

       // VB 975: ' you may wish to do some sort of Point Match free game award here

       // VB 976: ' generally only done when not in free play mode

       // VB 978: ' set the machine into game over mode
{"kind":"invoke","line":979,"expression":{"kind":"call","line":979,"target":{"kind":"id","line":979,"name":"endofgame"},"args":[]},"endLine":979}]}],"otherwise":[
     // VB 982: ' set the next player
{"kind":"assign","line":983,"target":{"kind":"id","line":983,"name":"icurrentplayer"},"value":{"kind":"id","line":983,"name":"nextplayer"},"objectAssignment":false,"endLine":983},
     // VB 985: ' reset the playfield for the new player (or new ball)
{"kind":"invoke","line":986,"expression":{"kind":"call","line":986,"target":{"kind":"id","line":986,"name":"resetfornewplayerball"},"args":[]},"endLine":986}],"endLine":988}],"visibility":null,"endLine":990},
 // VB 993: ' This frunction is called at the End of the Game, it should reset all

 // VB 994: ' Drop targets, and eject any 'held' balls, start any attract sequences etc..
{"kind":"procedure","line":995,"name":"endofgame","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 997: 'AddDebugText "EndOfGame()"

   // VB 999: ' Reset DMD
{"kind":"invoke","line":1000,"expression":{"kind":"call","line":1000,"target":{"kind":"member","line":1000,"object":{"kind":"id","line":1000,"name":"huddmd"},"name":"flushanimation"},"args":[]},"endLine":1000},{"kind":"invoke","line":1001,"expression":{"kind":"call","line":1001,"target":{"kind":"member","line":1001,"object":{"kind":"id","line":1001,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":1001},
   // VB 1003: ' let Future Pinball know that the game has finished.  

   // VB 1004: ' This also clear the fpGameInPlay flag.
{"kind":"invoke","line":1005,"expression":{"kind":"call","line":1005,"target":{"kind":"id","line":1005,"name":"endgame"},"args":[]},"endLine":1005},
   // VB 1007: ' ensure that the flippers are down	
{"kind":"invoke","line":1008,"expression":{"kind":"call","line":1008,"target":{"kind":"id","line":1008,"name":"doflipperleftoff"},"args":[]},"endLine":1008},{"kind":"invoke","line":1009,"expression":{"kind":"call","line":1009,"target":{"kind":"id","line":1009,"name":"doflipperrightoff"},"args":[]},"endLine":1009},
   // VB 1011: ' Call user Action
{"kind":"invoke","line":1012,"expression":{"kind":"call","line":1012,"target":{"kind":"id","line":1012,"name":"doendofgame"},"args":[]},"endLine":1012},
   // VB 1014: ' Reset DMD
{"kind":"invoke","line":1015,"expression":{"kind":"call","line":1015,"target":{"kind":"member","line":1015,"object":{"kind":"id","line":1015,"name":"huddmd"},"name":"flushanimation"},"args":[]},"endLine":1015},{"kind":"invoke","line":1016,"expression":{"kind":"call","line":1016,"target":{"kind":"member","line":1016,"object":{"kind":"id","line":1016,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":1016},
   // VB 1018: ' start attrack mode
{"kind":"invoke","line":1019,"expression":{"kind":"call","line":1019,"target":{"kind":"id","line":1019,"name":"dostartattrackmode"},"args":[]},"endLine":1019}],"visibility":null,"endLine":1021},
 // VB 1026: ' lost a ball ;-( check to see how many balls are on the playfield.

 // VB 1027: ' If only one Then decrement the remaining count and test for End of game

 // VB 1028: ' If more than 1 ball (multi-ball) Then kill of the ball but don't create

 // VB 1029: ' a new one

 // VB 1030: '
{"kind":"procedure","line":1031,"name":"kickerdrain_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1033: 'AddDebugText "KickerDrain_Hit()"

   // VB 1035: ' Destroy the ball
{"kind":"invoke","line":1036,"expression":{"kind":"call","line":1036,"target":{"kind":"member","line":1036,"object":{"kind":"id","line":1036,"name":"kickerdrain"},"name":"destroyball"},"args":[]},"endLine":1036},{"kind":"assign","line":1037,"target":{"kind":"id","line":1037,"name":"iballsonplayfield"},"value":{"kind":"binary","line":1037,"op":"-","left":{"kind":"id","line":1037,"name":"iballsonplayfield"},"right":{"kind":"literal","line":1037,"value":1}},"objectAssignment":false,"endLine":1037},
   // VB 1038: ' pretend to knock the ball into the ball storage mech
{"kind":"invoke","line":1039,"expression":{"kind":"call","line":1039,"target":{"kind":"id","line":1039,"name":"playsound"},"args":[{"kind":"literal","line":1039,"value":"Drain"}]},"endLine":1039},
   // VB 1041: ' If there is a game in progress and 
{"kind":"if","line":1042,"branches":[{"condition":{"kind":"binary","line":1042,"op":"and","left":{"kind":"binary","line":1042,"op":"=","left":{"kind":"id","line":1042,"name":"fpgameinplay"},"right":{"kind":"id","line":1042,"name":"true"},"temporary":true},"right":{"kind":"binary","line":1042,"op":"=","left":{"kind":"id","line":1042,"name":"fptilted"},"right":{"kind":"id","line":1042,"name":"false"},"temporary":true}},"body":[
       // VB 1044: ' is the ball saver active,
{"kind":"if","line":1045,"branches":[{"condition":{"kind":"binary","line":1045,"op":"=","left":{"kind":"id","line":1045,"name":"bballsaveractive"},"right":{"kind":"id","line":1045,"name":"true"},"temporary":true},"body":[
           // VB 1047: ' yep, create a new ball in the shooters lane
{"kind":"invoke","line":1048,"expression":{"kind":"call","line":1048,"target":{"kind":"id","line":1048,"name":"createnewball"},"args":[]},"endLine":1048},
           // VB 1050: ' Call user action'
{"kind":"invoke","line":1051,"expression":{"kind":"call","line":1051,"target":{"kind":"id","line":1051,"name":"doballsaved"},"args":[]},"endLine":1051}]}],"otherwise":[
         // VB 1055: ' cancel any multiball If on last ball (ie. lost all other balls)

         // VB 1056: '
{"kind":"if","line":1057,"branches":[{"condition":{"kind":"binary","line":1057,"op":"=","left":{"kind":"id","line":1057,"name":"iballsonplayfield"},"right":{"kind":"literal","line":1057,"value":1},"temporary":true},"body":[
             // VB 1059: ' and in a multi-ball??
{"kind":"if","line":1060,"branches":[{"condition":{"kind":"binary","line":1060,"op":"=","left":{"kind":"id","line":1060,"name":"bmultiballmode"},"right":{"kind":"id","line":1060,"name":"true"},"temporary":true},"body":[
                 // VB 1062: ' not in multiball mode any more
{"kind":"assign","line":1063,"target":{"kind":"id","line":1063,"name":"bmultiballmode"},"value":{"kind":"id","line":1063,"name":"false"},"objectAssignment":false,"endLine":1063}]}],"otherwise":[],"endLine":1071}]}],"otherwise":[],"endLine":1073},
         // VB 1065: ' you may wish to change any music over at this point and

         // VB 1066: ' turn off any multiball specific lights

         // VB 1068: ' TODO

         // VB 1075: ' was that the last ball on the playfield
{"kind":"if","line":1076,"branches":[{"condition":{"kind":"binary","line":1076,"op":"=","left":{"kind":"id","line":1076,"name":"iballsonplayfield"},"right":{"kind":"literal","line":1076,"value":0},"temporary":true},"body":[
             // VB 1078: ' handle the End of ball (change player, high score entry etc..)
{"kind":"invoke","line":1079,"expression":{"kind":"call","line":1079,"target":{"kind":"id","line":1079,"name":"endofball"},"args":[]},"endLine":1079}]}],"otherwise":[],"endLine":1081}],"endLine":1083}]}],"otherwise":[],"endLine":1085},
   // VB 1087: ' Update last switch hit
{"kind":"assign","line":1088,"target":{"kind":"id","line":1088,"name":"plastswitchhit"},"value":{"kind":"id","line":1088,"name":"kickerdrain"},"objectAssignment":true,"endLine":1088}],"visibility":null,"endLine":1090},
 // VB 1094: ' A ball is pressing down the trigger in the shooters lane

 // VB 1095: '
{"kind":"procedure","line":1096,"name":"triggerplunger_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1098: 'AddDebugText "TriggerPlunger_Hit()"
{"kind":"assign","line":1100,"target":{"kind":"id","line":1100,"name":"bballinplungerlane"},"value":{"kind":"id","line":1100,"name":"true"},"objectAssignment":false,"endLine":1100},
   // VB 1102: ' Update last switch hit
{"kind":"assign","line":1103,"target":{"kind":"id","line":1103,"name":"plastswitchhit"},"value":{"kind":"id","line":1103,"name":"triggerplunger"},"objectAssignment":true,"endLine":1103}],"visibility":null,"endLine":1105},
 // VB 1108: ' A Ball may of rolled into the Plunger Lane Kicker, If so Then kick it 

 // VB 1109: ' back out again

 // VB 1110: '
{"kind":"procedure","line":1111,"name":"kickerplunger_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1113: 'AddDebugText "KickerPlunger_Hit()"
{"kind":"invoke","line":1115,"expression":{"kind":"call","line":1115,"target":{"kind":"member","line":1115,"object":{"kind":"id","line":1115,"name":"kickerplunger"},"name":"solenoidpulse"},"args":[]},"endLine":1115},
   // VB 1117: ' Update last switch hit
{"kind":"assign","line":1118,"target":{"kind":"id","line":1118,"name":"plastswitchhit"},"value":{"kind":"id","line":1118,"name":"kickerplunger"},"objectAssignment":true,"endLine":1118}],"visibility":null,"endLine":1120},
 // VB 1123: ' The Ball has rolled out of the Plunger Lane.  Check to see If a ball saver machanisim

 // VB 1124: ' is needed and If so fire it up.

 // VB 1125: '
{"kind":"procedure","line":1126,"name":"plungerlanegate_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1128: 'AddDebugText "PlungerLaneGate_Hit()"

   // VB 1130: ' If there is a need for a ball saver, Then start off a timer

   // VB 1131: ' only start If it is currently not running, Else it will reset the time period
{"kind":"if","line":1132,"branches":[{"condition":{"kind":"binary","line":1132,"op":"and","left":{"kind":"binary","line":1132,"op":"<>","left":{"kind":"id","line":1132,"name":"ball_saver_time"},"right":{"kind":"literal","line":1132,"value":0},"temporary":true},"right":{"kind":"binary","line":1132,"op":"<>","left":{"kind":"id","line":1132,"name":"bballsaveractive"},"right":{"kind":"id","line":1132,"name":"true"},"temporary":true}},"body":[
       // VB 1134: ' and only If the last trigger hit was the plunger wire. 

       // VB 1135: ' (ball in the shooters lane)
{"kind":"if","line":1136,"branches":[{"condition":{"kind":"binary","line":1136,"op":"is","left":{"kind":"id","line":1136,"name":"plastswitchhit"},"right":{"kind":"id","line":1136,"name":"plungerlanegate"},"temporary":true},"body":[
           // VB 1138: ' set our game flag
{"kind":"assign","line":1139,"target":{"kind":"id","line":1139,"name":"bballsaveractive"},"value":{"kind":"id","line":1139,"name":"true"},"objectAssignment":false,"endLine":1139},
           // VB 1141: ' start the timer
{"kind":"assign","line":1142,"target":{"kind":"member","line":1142,"object":{"kind":"id","line":1142,"name":"timerballsaver"},"name":"enabled"},"value":{"kind":"id","line":1142,"name":"false"},"objectAssignment":false,"endLine":1142},{"kind":"assign","line":1143,"target":{"kind":"member","line":1143,"object":{"kind":"id","line":1143,"name":"timerballsaver"},"name":"interval"},"value":{"kind":"id","line":1143,"name":"ball_saver_time"},"objectAssignment":false,"endLine":1143},{"kind":"assign","line":1144,"target":{"kind":"member","line":1144,"object":{"kind":"id","line":1144,"name":"timerballsaver"},"name":"enabled"},"value":{"kind":"id","line":1144,"name":"true"},"objectAssignment":false,"endLine":1144},
           // VB 1146: ' Call User action
{"kind":"invoke","line":1147,"expression":{"kind":"call","line":1147,"target":{"kind":"id","line":1147,"name":"doballsaverstart"},"args":[]},"endLine":1147}]}],"otherwise":[],"endLine":1149}]}],"otherwise":[],"endLine":1151},
   // VB 1153: ' Gate is Plunger out only, so a hit means a ball leave the plunger lane
{"kind":"if","line":1154,"branches":[{"condition":{"kind":"binary","line":1154,"op":"=","left":{"kind":"id","line":1154,"name":"bballinplungerlane"},"right":{"kind":"id","line":1154,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":1155,"target":{"kind":"id","line":1155,"name":"bballinplungerlane"},"value":{"kind":"id","line":1155,"name":"false"},"objectAssignment":false,"endLine":1155}]}],"otherwise":[],"endLine":1156},
   // VB 1159: ' User Action
{"kind":"invoke","line":1160,"expression":{"kind":"call","line":1160,"target":{"kind":"id","line":1160,"name":"doplungerlanegate_hit"},"args":[]},"endLine":1160},
   // VB 1162: ' Update last switch hit
{"kind":"assign","line":1163,"target":{"kind":"id","line":1163,"name":"plastswitchhit"},"value":{"kind":"id","line":1163,"name":"plungerlanegate"},"objectAssignment":true,"endLine":1163}],"visibility":null,"endLine":1165},
 // VB 1168: ' The ball saver timer has expired.  Turn it off and reset the game flag

 // VB 1169: '
{"kind":"procedure","line":1170,"name":"timerballsaver_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1172: 'AddDebugText "TimerBallSaver_Expired()"

   // VB 1174: ' stop the timer from repeating
{"kind":"assign","line":1175,"target":{"kind":"member","line":1175,"object":{"kind":"id","line":1175,"name":"timerballsaver"},"name":"enabled"},"value":{"kind":"id","line":1175,"name":"false"},"objectAssignment":false,"endLine":1175},
   // VB 1177: ' clear the flag
{"kind":"assign","line":1178,"target":{"kind":"id","line":1178,"name":"bballsaveractive"},"value":{"kind":"id","line":1178,"name":"false"},"objectAssignment":false,"endLine":1178},
   // VB 1180: ' Call User action
{"kind":"invoke","line":1181,"expression":{"kind":"call","line":1181,"target":{"kind":"id","line":1181,"name":"doballsaverend"},"args":[]},"endLine":1181}],"visibility":null,"endLine":1183},
 // VB 1187: ' ------------------------------------------------------------------------------------------------ 

 // VB 1188: ' Supporting Score Functions

 // VB 1189: ' ------------------------------------------------------------------------------------------------ 

 // VB 1191: '

 // VB 1192: ' Add points to the score and update the score board

 // VB 1193: '
{"kind":"procedure","line":1194,"name":"addscore","procedureKind":"sub","mode":null,"params":[{"name":"points","byval":false}],"body":[
   // VB 1196: 'AddDebugText "AddScore(" & points & ")"
{"kind":"if","line":1198,"branches":[{"condition":{"kind":"binary","line":1198,"op":"=","left":{"kind":"id","line":1198,"name":"fptilted"},"right":{"kind":"id","line":1198,"name":"false"},"temporary":true},"body":[
       // VB 1199: ' add the points to the current players score variable
{"kind":"assign","line":1200,"target":{"kind":"call","line":1200,"target":{"kind":"id","line":1200,"name":"nvscore"},"args":[{"kind":"id","line":1200,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":1200,"op":"+","left":{"kind":"call","line":1200,"target":{"kind":"id","line":1200,"name":"nvscore"},"args":[{"kind":"id","line":1200,"name":"icurrentplayer"}]},"right":{"kind":"id","line":1200,"name":"points"}},"objectAssignment":false,"endLine":1200},
       // VB 1202: ' you may wish to check to see If the player has gotten a replay

       // VB 1203: ' TODO
{"kind":"invoke","line":1205,"expression":{"kind":"call","line":1205,"target":{"kind":"id","line":1205,"name":"doshowscore"},"args":[]},"endLine":1205}]}],"otherwise":[],"endLine":1207}],"visibility":null,"endLine":1209},
 // VB 1212: '

 // VB 1213: ' Add bonuses

 // VB 1214: '
{"kind":"procedure","line":1215,"name":"addbonus","procedureKind":"sub","mode":null,"params":[{"name":"points","byval":false}],"body":[
   // VB 1217: 'AddDebugText "AddBonus(" & points & ")"
{"kind":"if","line":1219,"branches":[{"condition":{"kind":"binary","line":1219,"op":"=","left":{"kind":"id","line":1219,"name":"fptilted"},"right":{"kind":"id","line":1219,"name":"false"},"temporary":true},"body":[
       // VB 1221: ' add the points to the current players score variable	
{"kind":"assign","line":1222,"target":{"kind":"call","line":1222,"target":{"kind":"id","line":1222,"name":"aibonuspoints"},"args":[{"kind":"id","line":1222,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":1222,"op":"+","left":{"kind":"call","line":1222,"target":{"kind":"id","line":1222,"name":"aibonuspoints"},"args":[{"kind":"id","line":1222,"name":"icurrentplayer"}]},"right":{"kind":"id","line":1222,"name":"points"}},"objectAssignment":false,"endLine":1222}]}],"otherwise":[],"endLine":1224}],"visibility":null,"endLine":1225},
 // VB 1229: '

 // VB 1230: ' Increase Jackpot

 // VB 1231: '
{"kind":"procedure","line":1232,"name":"addjackpot","procedureKind":"sub","mode":null,"params":[{"name":"points","byval":false}],"body":[
   // VB 1234: 'AddDebugText "AddJackpot(" & points & ")"
{"kind":"if","line":1236,"branches":[{"condition":{"kind":"binary","line":1236,"op":"=","left":{"kind":"id","line":1236,"name":"fptilted"},"right":{"kind":"id","line":1236,"name":"false"},"temporary":true},"body":[
       // VB 1238: ' Jackpots only generally increment in multiball mode and not tilted

       // VB 1239: ' but this dosn't have to tbe the case

       // VB 1240: ' TODO
{"kind":"if","line":1241,"branches":[{"condition":{"kind":"binary","line":1241,"op":"=","left":{"kind":"id","line":1241,"name":"bmultiballmode"},"right":{"kind":"id","line":1241,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":1242,"target":{"kind":"id","line":1242,"name":"nvjackpot"},"value":{"kind":"binary","line":1242,"op":"+","left":{"kind":"id","line":1242,"name":"nvjackpot"},"right":{"kind":"id","line":1242,"name":"points"}},"objectAssignment":false,"endLine":1242}]}],"otherwise":[],"endLine":1250}]}],"otherwise":[],"endLine":1253}],"visibility":null,"endLine":1254},
 // VB 1244: ' TODO

 // VB 1246: ' you may wish to limit the jackpot to a upper limit, ie..

 // VB 1247: '	If (nvJackpot >= 6000) Then

 // VB 1248: '		nvJackpot = 6000

 // VB 1249: ' 	End If

 // VB 1266: ' ================================================================================================ 

 // VB 1267: ' Table actions called by FPR Engine

 // VB 1268: '

 // VB 1269: ' [FPR] Implement here all mandatories functions needed by FPR Engine

 // VB 1270: '

 // VB 1271: ' ================================================================================================ 

 // VB 1273: '

 // VB 1274: ' Action call when a key is pressed and debug tools is activated

 // VB 1275: '

 // VB 1276: ' [FPR] Here do some cheat & debug test, but warning those things can break the game rules !

 // VB 1277: '

 // VB 1278: ' Keycodes :

 // VB 1279: ' A 30 B 48 C 46 D 32 E 18 

 // VB 1280: ' F 33 G 34 H 35 I 23 J 36 

 // VB 1281: ' K 37 L 38 M 50 N 49 O 24 

 // VB 1282: ' P 25 Q 16 R 19 S 31 T 20 

 // VB 1283: ' U 22 V 47 W 17 X 45 Y 21 

 // VB 1284: ' Z 44        

 // VB 1285: '
{"kind":"procedure","line":1286,"name":"dodebugtools","procedureKind":"sub","mode":null,"params":[{"name":"ikeycode","byval":false}],"body":[{"kind":"dim","line":1288,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":1288},{"kind":"assign","line":1289,"target":{"kind":"id","line":1289,"name":"delay"},"value":{"kind":"literal","line":1289,"value":0},"objectAssignment":false,"endLine":1289},
   // VB 1291: 'AddDebugText "DoDebugTools(" & iKeyCode & ")"

   // VB 1293: ' P : lit P-I-T

   // VB 1294: ' B : get BonusMultiplier

   // VB 1295: ' M : add a Mile 

   // VB 1296: ' G : Lit G-E-A-R

   // VB 1297: ' O : Overtake

   // VB 1298: ' I : get Increase speed

   // VB 1299: ' E : get Extraball

   // VB 1300: ' U : jUmp

   // VB 1301: ' J : get Jackpot 

   // VB 1302: ' S : get Super jackpot

   // VB 1303: ' H : get Hold bonus

   // VB 1304: ' T : get Turbo mode

   // VB 1306: ' Lit P-I-T with P
{"kind":"if","line":1307,"branches":[{"condition":{"kind":"binary","line":1307,"op":"=","left":{"kind":"id","line":1307,"name":"ikeycode"},"right":{"kind":"literal","line":1307,"value":25},"temporary":true},"body":[{"kind":"assign","line":1308,"target":{"kind":"member","line":1308,"object":{"kind":"id","line":1308,"name":"lightpit1"},"name":"state"},"value":{"kind":"id","line":1308,"name":"bulbon"},"objectAssignment":false,"endLine":1308},{"kind":"assign","line":1309,"target":{"kind":"member","line":1309,"object":{"kind":"id","line":1309,"name":"lightpit2"},"name":"state"},"value":{"kind":"id","line":1309,"name":"bulbon"},"objectAssignment":false,"endLine":1309},{"kind":"assign","line":1310,"target":{"kind":"member","line":1310,"object":{"kind":"id","line":1310,"name":"lightpit3"},"name":"state"},"value":{"kind":"id","line":1310,"name":"bulbon"},"objectAssignment":false,"endLine":1310},{"kind":"invoke","line":1311,"expression":{"kind":"call","line":1311,"target":{"kind":"id","line":1311,"name":"checkpitlights"},"args":[]},"endLine":1311}]}],"otherwise":[],"endLine":1312},
   // VB 1314: ' Get BonusMultiplier with B
{"kind":"if","line":1315,"branches":[{"condition":{"kind":"binary","line":1315,"op":"=","left":{"kind":"id","line":1315,"name":"ikeycode"},"right":{"kind":"literal","line":1315,"value":48},"temporary":true},"body":[{"kind":"invoke","line":1316,"expression":{"kind":"call","line":1316,"target":{"kind":"id","line":1316,"name":"checkbonusmultiplier"},"args":[]},"endLine":1316}]}],"otherwise":[],"endLine":1317},
   // VB 1319: ' Add a Mile with M
{"kind":"if","line":1320,"branches":[{"condition":{"kind":"binary","line":1320,"op":"=","left":{"kind":"id","line":1320,"name":"ikeycode"},"right":{"kind":"literal","line":1320,"value":50},"temporary":true},"body":[{"kind":"invoke","line":1321,"expression":{"kind":"call","line":1321,"target":{"kind":"id","line":1321,"name":"addmile"},"args":[]},"endLine":1321}]}],"otherwise":[],"endLine":1322},
   // VB 1324: ' Lit G-E-A-R with G
{"kind":"if","line":1325,"branches":[{"condition":{"kind":"binary","line":1325,"op":"=","left":{"kind":"id","line":1325,"name":"ikeycode"},"right":{"kind":"literal","line":1325,"value":34},"temporary":true},"body":[{"kind":"assign","line":1326,"target":{"kind":"call","line":1326,"target":{"kind":"id","line":1326,"name":"abgearsg"},"args":[{"kind":"id","line":1326,"name":"icurrentplayer"}]},"value":{"kind":"id","line":1326,"name":"true"},"objectAssignment":false,"endLine":1326},{"kind":"assign","line":1327,"target":{"kind":"call","line":1327,"target":{"kind":"id","line":1327,"name":"abgearse"},"args":[{"kind":"id","line":1327,"name":"icurrentplayer"}]},"value":{"kind":"id","line":1327,"name":"true"},"objectAssignment":false,"endLine":1327},{"kind":"assign","line":1328,"target":{"kind":"call","line":1328,"target":{"kind":"id","line":1328,"name":"abgearsa"},"args":[{"kind":"id","line":1328,"name":"icurrentplayer"}]},"value":{"kind":"id","line":1328,"name":"true"},"objectAssignment":false,"endLine":1328},{"kind":"assign","line":1329,"target":{"kind":"call","line":1329,"target":{"kind":"id","line":1329,"name":"abgearsr"},"args":[{"kind":"id","line":1329,"name":"icurrentplayer"}]},"value":{"kind":"id","line":1329,"name":"true"},"objectAssignment":false,"endLine":1329},{"kind":"invoke","line":1330,"expression":{"kind":"call","line":1330,"target":{"kind":"id","line":1330,"name":"showgearsletters"},"args":[]},"endLine":1330},{"kind":"invoke","line":1331,"expression":{"kind":"call","line":1331,"target":{"kind":"id","line":1331,"name":"checkgear"},"args":[]},"endLine":1331}]}],"otherwise":[],"endLine":1332},
   // VB 1334: ' Try to Overtake with O
{"kind":"if","line":1335,"branches":[{"condition":{"kind":"binary","line":1335,"op":"=","left":{"kind":"id","line":1335,"name":"ikeycode"},"right":{"kind":"literal","line":1335,"value":24},"temporary":true},"body":[{"kind":"assign","line":1336,"target":{"kind":"id","line":1336,"name":"delay"},"value":{"kind":"call","line":1336,"target":{"kind":"id","line":1336,"name":"overtake"},"args":[]},"objectAssignment":false,"endLine":1336}]}],"otherwise":[],"endLine":1337},
   // VB 1339: ' Try to increase speed with I
{"kind":"if","line":1340,"branches":[{"condition":{"kind":"binary","line":1340,"op":"=","left":{"kind":"id","line":1340,"name":"ikeycode"},"right":{"kind":"literal","line":1340,"value":23},"temporary":true},"body":[{"kind":"invoke","line":1341,"expression":{"kind":"call","line":1341,"target":{"kind":"id","line":1341,"name":"checkincreasespeed"},"args":[]},"endLine":1341}]}],"otherwise":[],"endLine":1342},
   // VB 1344: ' Get Extraball with E
{"kind":"if","line":1345,"branches":[{"condition":{"kind":"binary","line":1345,"op":"=","left":{"kind":"id","line":1345,"name":"ikeycode"},"right":{"kind":"literal","line":1345,"value":18},"temporary":true},"body":[{"kind":"assign","line":1346,"target":{"kind":"id","line":1346,"name":"delay"},"value":{"kind":"call","line":1346,"target":{"kind":"id","line":1346,"name":"checkextraball"},"args":[]},"objectAssignment":false,"endLine":1346}]}],"otherwise":[],"endLine":1347},
   // VB 1349: ' Get Jump with U
{"kind":"if","line":1350,"branches":[{"condition":{"kind":"binary","line":1350,"op":"=","left":{"kind":"id","line":1350,"name":"ikeycode"},"right":{"kind":"literal","line":1350,"value":22},"temporary":true},"body":[{"kind":"invoke","line":1351,"expression":{"kind":"call","line":1351,"target":{"kind":"id","line":1351,"name":"checkjump"},"args":[]},"endLine":1351}]}],"otherwise":[],"endLine":1352},
   // VB 1354: ' Get Jackpot with J
{"kind":"if","line":1355,"branches":[{"condition":{"kind":"binary","line":1355,"op":"=","left":{"kind":"id","line":1355,"name":"ikeycode"},"right":{"kind":"literal","line":1355,"value":36},"temporary":true},"body":[{"kind":"invoke","line":1356,"expression":{"kind":"call","line":1356,"target":{"kind":"id","line":1356,"name":"checkjackpot"},"args":[]},"endLine":1356}]}],"otherwise":[],"endLine":1357},
   // VB 1359: ' Get SuperJackpot with S
{"kind":"if","line":1360,"branches":[{"condition":{"kind":"binary","line":1360,"op":"=","left":{"kind":"id","line":1360,"name":"ikeycode"},"right":{"kind":"literal","line":1360,"value":31},"temporary":true},"body":[{"kind":"invoke","line":1361,"expression":{"kind":"call","line":1361,"target":{"kind":"id","line":1361,"name":"checksuperjackpot"},"args":[]},"endLine":1361}]}],"otherwise":[],"endLine":1362},
   // VB 1364: ' Get HoldBonus with H
{"kind":"if","line":1365,"branches":[{"condition":{"kind":"binary","line":1365,"op":"=","left":{"kind":"id","line":1365,"name":"ikeycode"},"right":{"kind":"literal","line":1365,"value":35},"temporary":true},"body":[{"kind":"invoke","line":1366,"expression":{"kind":"call","line":1366,"target":{"kind":"id","line":1366,"name":"checkholdbonus"},"args":[]},"endLine":1366}]}],"otherwise":[],"endLine":1367},
   // VB 1369: ' Get TurboMode with T
{"kind":"if","line":1370,"branches":[{"condition":{"kind":"binary","line":1370,"op":"=","left":{"kind":"id","line":1370,"name":"ikeycode"},"right":{"kind":"literal","line":1370,"value":20},"temporary":true},"body":[{"kind":"invoke","line":1371,"expression":{"kind":"call","line":1371,"target":{"kind":"id","line":1371,"name":"checkturbomode"},"args":[]},"endLine":1371}]}],"otherwise":[],"endLine":1372},
   // VB 1374: ' Get Next Upgrade with Y
{"kind":"if","line":1375,"branches":[{"condition":{"kind":"binary","line":1375,"op":"=","left":{"kind":"id","line":1375,"name":"ikeycode"},"right":{"kind":"literal","line":1375,"value":21},"temporary":true},"body":[{"kind":"invoke","line":1376,"expression":{"kind":"call","line":1376,"target":{"kind":"id","line":1376,"name":"checkpart5"},"args":[]},"endLine":1376},{"kind":"invoke","line":1377,"expression":{"kind":"call","line":1377,"target":{"kind":"id","line":1377,"name":"checkpart4"},"args":[]},"endLine":1377},{"kind":"invoke","line":1378,"expression":{"kind":"call","line":1378,"target":{"kind":"id","line":1378,"name":"checkpart3"},"args":[]},"endLine":1378},{"kind":"invoke","line":1379,"expression":{"kind":"call","line":1379,"target":{"kind":"id","line":1379,"name":"checkpart2"},"args":[]},"endLine":1379},{"kind":"invoke","line":1380,"expression":{"kind":"call","line":1380,"target":{"kind":"id","line":1380,"name":"checkpart1"},"args":[]},"endLine":1380}]}],"otherwise":[],"endLine":1381}],"visibility":null,"endLine":1384},
 // VB 1387: '

 // VB 1388: ' Action called when credits change

 // VB 1389: '

 // VB 1390: ' [FPR] update your credits display

 // VB 1391: '
{"kind":"procedure","line":1392,"name":"doshowcredits","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1394: 'AddDebugText "DoShowCredits()"
{"kind":"invoke","line":1396,"expression":{"kind":"call","line":1396,"target":{"kind":"member","line":1396,"object":{"kind":"id","line":1396,"name":"dispsegcredits"},"name":"setvalue"},"args":[{"kind":"id","line":1396,"name":"nvcredits"}]},"endLine":1396}],"visibility":null,"endLine":1398},
 // VB 1401: '

 // VB 1402: ' Action called at table init

 // VB 1403: '

 // VB 1404: ' [FPR] do all table initialisations

 // VB 1405: '
{"kind":"procedure","line":1406,"name":"doinittable","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1408: 'AddDebugText "DoInitTable()"

   // VB 1410: ' Dmd init
{"kind":"invoke","line":1411,"expression":{"kind":"call","line":1411,"target":{"kind":"member","line":1411,"object":{"kind":"id","line":1411,"name":"huddmd"},"name":"addfont"},"args":[{"kind":"literal","line":1411,"value":1},{"kind":"literal","line":1411,"value":"pf8x15"}]},"endLine":1411},{"kind":"invoke","line":1412,"expression":{"kind":"call","line":1412,"target":{"kind":"member","line":1412,"object":{"kind":"id","line":1412,"name":"huddmd"},"name":"addfont"},"args":[{"kind":"literal","line":1412,"value":2},{"kind":"literal","line":1412,"value":"pf8x10"}]},"endLine":1412},{"kind":"invoke","line":1413,"expression":{"kind":"call","line":1413,"target":{"kind":"member","line":1413,"object":{"kind":"id","line":1413,"name":"huddmd"},"name":"addfont"},"args":[{"kind":"literal","line":1413,"value":3},{"kind":"literal","line":1413,"value":"pf8x5"}]},"endLine":1413},
   // VB 1415: 'animation font
{"kind":"invoke","line":1416,"expression":{"kind":"call","line":1416,"target":{"kind":"member","line":1416,"object":{"kind":"id","line":1416,"name":"huddmd"},"name":"addfont"},"args":[{"kind":"literal","line":1416,"value":4},{"kind":"literal","line":1416,"value":"pf20x16"}]},"endLine":1416},{"kind":"invoke","line":1418,"expression":{"kind":"call","line":1418,"target":{"kind":"member","line":1418,"object":{"kind":"id","line":1418,"name":"huddmd"},"name":"addimagelist"},"args":[{"kind":"literal","line":1418,"value":1},{"kind":"literal","line":1418,"value":"dmd_million"}]},"endLine":1418},{"kind":"invoke","line":1419,"expression":{"kind":"call","line":1419,"target":{"kind":"member","line":1419,"object":{"kind":"id","line":1419,"name":"huddmd"},"name":"addimagelist"},"args":[{"kind":"literal","line":1419,"value":2},{"kind":"literal","line":1419,"value":"dmd_overtake"}]},"endLine":1419},{"kind":"assign","line":1422,"target":{"kind":"member","line":1422,"object":{"kind":"id","line":1422,"name":"huddmd"},"name":"updateinterval"},"value":{"kind":"literal","line":1422,"value":10},"objectAssignment":false,"endLine":1422},{"kind":"assign","line":1423,"target":{"kind":"member","line":1423,"object":{"kind":"id","line":1423,"name":"huddmd"},"name":"fastblinkspeed"},"value":{"kind":"literal","line":1423,"value":20},"objectAssignment":false,"endLine":1423},{"kind":"assign","line":1424,"target":{"kind":"member","line":1424,"object":{"kind":"id","line":1424,"name":"huddmd"},"name":"slowblinkspeed"},"value":{"kind":"literal","line":1424,"value":100},"objectAssignment":false,"endLine":1424},
   // VB 1426: ' Set last player known score
{"kind":"invoke","line":1427,"expression":{"kind":"call","line":1427,"target":{"kind":"member","line":1427,"object":{"kind":"id","line":1427,"name":"dispsegplayer1"},"name":"setvalue"},"args":[{"kind":"id","line":1427,"name":"nvscore1"}]},"endLine":1427},{"kind":"invoke","line":1428,"expression":{"kind":"call","line":1428,"target":{"kind":"member","line":1428,"object":{"kind":"id","line":1428,"name":"dispsegplayer2"},"name":"setvalue"},"args":[{"kind":"id","line":1428,"name":"nvscore2"}]},"endLine":1428},{"kind":"invoke","line":1429,"expression":{"kind":"call","line":1429,"target":{"kind":"member","line":1429,"object":{"kind":"id","line":1429,"name":"dispsegplayer3"},"name":"setvalue"},"args":[{"kind":"id","line":1429,"name":"nvscore3"}]},"endLine":1429},{"kind":"invoke","line":1430,"expression":{"kind":"call","line":1430,"target":{"kind":"member","line":1430,"object":{"kind":"id","line":1430,"name":"dispsegplayer4"},"name":"setvalue"},"args":[{"kind":"id","line":1430,"name":"nvscore4"}]},"endLine":1430},
   // VB 1432: ' Show ball in play	
{"kind":"invoke","line":1433,"expression":{"kind":"call","line":1433,"target":{"kind":"member","line":1433,"object":{"kind":"id","line":1433,"name":"dispsegballinplay"},"name":"setvalue"},"args":[{"kind":"literal","line":1433,"value":0}]},"endLine":1433}],"visibility":null,"endLine":1435},
 // VB 1438: '

 // VB 1439: ' Action called when a coin is inserted

 // VB 1440: '

 // VB 1441: ' [FPR] Do some visuals effect when a coin is inserted

 // VB 1442: '
{"kind":"procedure","line":1443,"name":"docoinin","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1445: 'AddDebugText "DoCoinIn()"

   // VB 1447: ' Flash the Slingshot Bulbs. This is rather common on Pinball machines

   // VB 1448: ' though you can do anything at this point
{"kind":"invoke","line":1449,"expression":{"kind":"call","line":1449,"target":{"kind":"member","line":1449,"object":{"kind":"id","line":1449,"name":"bulbleftslingshot1"},"name":"flashforms"},"args":[{"kind":"literal","line":1449,"value":200},{"kind":"literal","line":1449,"value":100},{"kind":"id","line":1449,"name":"bulbon"}]},"endLine":1449},{"kind":"invoke","line":1450,"expression":{"kind":"call","line":1450,"target":{"kind":"member","line":1450,"object":{"kind":"id","line":1450,"name":"bulbleftslingshot2"},"name":"flashforms"},"args":[{"kind":"literal","line":1450,"value":200},{"kind":"literal","line":1450,"value":100},{"kind":"id","line":1450,"name":"bulbon"}]},"endLine":1450},{"kind":"invoke","line":1451,"expression":{"kind":"call","line":1451,"target":{"kind":"member","line":1451,"object":{"kind":"id","line":1451,"name":"bulbrightslingshot1"},"name":"flashforms"},"args":[{"kind":"literal","line":1451,"value":200},{"kind":"literal","line":1451,"value":100},{"kind":"id","line":1451,"name":"bulbon"}]},"endLine":1451},{"kind":"invoke","line":1452,"expression":{"kind":"call","line":1452,"target":{"kind":"member","line":1452,"object":{"kind":"id","line":1452,"name":"bulbrightslingshot2"},"name":"flashforms"},"args":[{"kind":"literal","line":1452,"value":200},{"kind":"literal","line":1452,"value":100},{"kind":"id","line":1452,"name":"bulbon"}]},"endLine":1452}],"visibility":null,"endLine":1454},
 // VB 1457: '

 // VB 1458: ' Action called when a player is added during the 1st ball of 1st player 

 // VB 1459: '

 // VB 1460: ' [FPR]  You can display a message that a new player is added

 // VB 1461: '
{"kind":"procedure","line":1462,"name":"doaddplayer","procedureKind":"sub","mode":null,"params":[{"name":"playernumber","byval":false}],"body":[
   // VB 1464: 'AddDebugText "DoAddPlayer(" & playerNumber & ")"

   // VB 1466: ' Display a message
{"kind":"invoke","line":1467,"expression":{"kind":"call","line":1467,"target":{"kind":"id","line":1467,"name":"huddmd_flush"},"args":[]},"endLine":1467},{"kind":"invoke","line":1468,"expression":{"kind":"call","line":1468,"target":{"kind":"id","line":1468,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1468,"op":"&","left":{"kind":"binary","line":1468,"op":"&","left":{"kind":"literal","line":1468,"value":"[f1][xc][y49][bf]WELCOME PLAYER "},"right":{"kind":"id","line":1468,"name":"playernumber"}},"right":{"kind":"literal","line":1468,"value":"[/bf]"}},{"kind":"id","line":1468,"name":"senone"},{"kind":"literal","line":1468,"value":1500}]},"endLine":1468}],"visibility":null,"endLine":1470},
 // VB 1473: '

 // VB 1474: ' Action called when there is no enought credits to start a game or add a player

 // VB 1475: '

 // VB 1476: ' [FPR] Show a message saying to add credits :)

 // VB 1477: '
{"kind":"procedure","line":1478,"name":"donotenoughtcredits","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1480: 'AddDebugText "DoNotEnoughtCredits()"

   // VB 1482: ' Not Enought Credits
{"kind":"invoke","line":1483,"expression":{"kind":"call","line":1483,"target":{"kind":"id","line":1483,"name":"huddmd_flush"},"args":[]},"endLine":1483},{"kind":"invoke","line":1484,"expression":{"kind":"call","line":1484,"target":{"kind":"id","line":1484,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1484,"value":"[f1][xc][y49][bf]INSERT COIN[/bf]"},{"kind":"id","line":1484,"name":"senone"},{"kind":"literal","line":1484,"value":1000}]},"endLine":1484}],"visibility":null,"endLine":1486},
 // VB 1489: '

 // VB 1490: ' Action called when the table is tilted

 // VB 1491: '

 // VB 1492: ' [FPR] 

 // VB 1493: '
{"kind":"procedure","line":1494,"name":"dotilted","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1495: 'AddDebugText "DoTilted()"

   // VB 1497: ' Dmd
{"kind":"invoke","line":1498,"expression":{"kind":"call","line":1498,"target":{"kind":"id","line":1498,"name":"huddmd_flush"},"args":[]},"endLine":1498},{"kind":"invoke","line":1499,"expression":{"kind":"call","line":1499,"target":{"kind":"id","line":1499,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1499,"value":"[na] "},{"kind":"id","line":1499,"name":"denone"},{"kind":"literal","line":1499,"value":50}]},"endLine":1499},{"kind":"invoke","line":1500,"expression":{"kind":"call","line":1500,"target":{"kind":"id","line":1500,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1500,"value":"[f1][xc][y49][b]TILT[/b]"},{"kind":"id","line":1500,"name":"senone"},{"kind":"literal","line":1500,"value":3000}]},"endLine":1500},
   // VB 1503: ' Stop all Music
{"kind":"if","line":1505,"branches":[{"condition":{"kind":"binary","line":1505,"op":"=","left":{"kind":"id","line":1505,"name":"bmusicinplay"},"right":{"kind":"id","line":1505,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1506,"expression":{"kind":"call","line":1506,"target":{"kind":"id","line":1506,"name":"fpr_stopmusic"},"args":[]},"endLine":1506}]}],"otherwise":[],"endLine":1507},{"kind":"if","line":1509,"branches":[{"condition":{"kind":"binary","line":1509,"op":"=","left":{"kind":"id","line":1509,"name":"binterinplay"},"right":{"kind":"id","line":1509,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1510,"expression":{"kind":"call","line":1510,"target":{"kind":"id","line":1510,"name":"fpr_stopintermusic"},"args":[]},"endLine":1510}]}],"otherwise":[],"endLine":1511},
   // VB 1513: ' Play a bit of tilt sound
{"kind":"invoke","line":1514,"expression":{"kind":"call","line":1514,"target":{"kind":"id","line":1514,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1514,"value":"music_tilt_26"},{"kind":"id","line":1514,"name":"true"},{"kind":"id","line":1514,"name":"false"}]},"endLine":1514}],"visibility":null,"endLine":1516},
 // VB 1519: '

 // VB 1520: ' Action called when a tilt warning occurs

 // VB 1521: '

 // VB 1522: ' [FPR] 

 // VB 1523: '
{"kind":"procedure","line":1524,"name":"dotiltwarning","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1525: 'AddDebugText "DoTiltWarning()"

   // VB 1527: ' Dmd
{"kind":"invoke","line":1528,"expression":{"kind":"call","line":1528,"target":{"kind":"id","line":1528,"name":"huddmd_flush"},"args":[]},"endLine":1528},{"kind":"invoke","line":1529,"expression":{"kind":"call","line":1529,"target":{"kind":"id","line":1529,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1529,"value":"[na] "},{"kind":"id","line":1529,"name":"denone"},{"kind":"literal","line":1529,"value":50}]},"endLine":1529},{"kind":"invoke","line":1530,"expression":{"kind":"call","line":1530,"target":{"kind":"id","line":1530,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1530,"value":"[f1][xc][y49][bf]WARNING[/bf]"},{"kind":"id","line":1530,"name":"senone"},{"kind":"literal","line":1530,"value":500}]},"endLine":1530}],"visibility":null,"endLine":1531},
 // VB 1534: '

 // VB 1535: ' Update score displays

 // VB 1536: '

 // VB 1537: ' [FPR] Update your display as the score of current player have changed

 // VB 1538: '
{"kind":"procedure","line":1539,"name":"doshowscore","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1541: 'AddDebugText "DoShowScore()"
{"kind":"invoke","line":1543,"expression":{"kind":"call","line":1543,"target":{"kind":"id","line":1543,"name":"updatetranslitescores"},"args":[]},"endLine":1543},
   // VB 1545: ' Only replace the dmd if message queue is empty
{"kind":"if","line":1546,"branches":[{"condition":{"kind":"binary","line":1546,"op":"=","left":{"kind":"member","line":1546,"object":{"kind":"id","line":1546,"name":"huddmd"},"name":"isempty"},"right":{"kind":"id","line":1546,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1547,"expression":{"kind":"call","line":1547,"target":{"kind":"id","line":1547,"name":"updatedmd"},"args":[]},"endLine":1547}]}],"otherwise":[],"endLine":1548}],"visibility":null,"endLine":1550},
 // VB 1553: '

 // VB 1554: ' Action called when a new game is initialized

 // VB 1555: '

 // VB 1556: ' [FPR] 

 // VB 1557: '
{"kind":"procedure","line":1558,"name":"doresetfornewgame","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1560: 'AddDebugText "DoResetForNewGame()"
{"kind":"dim","line":1562,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":1562},
   // VB 1564: ' initialise all the variables which are used for the duration of the game

   // VB 1565: ' (do all players incase any new ones start a game during the first ball)
{"kind":"for","line":1566,"name":"i","each":false,"collection":null,"from":{"kind":"literal","line":1566,"value":1},"to":{"kind":"id","line":1566,"name":"max_players"},"step":null,"body":[{"kind":"assign","line":1567,"target":{"kind":"call","line":1567,"target":{"kind":"id","line":1567,"name":"aigears"},"args":[{"kind":"id","line":1567,"name":"i"}]},"value":{"kind":"literal","line":1567,"value":1},"objectAssignment":false,"endLine":1567},{"kind":"assign","line":1568,"target":{"kind":"call","line":1568,"target":{"kind":"id","line":1568,"name":"abgearsg"},"args":[{"kind":"id","line":1568,"name":"i"}]},"value":{"kind":"id","line":1568,"name":"false"},"objectAssignment":false,"endLine":1568},{"kind":"assign","line":1569,"target":{"kind":"call","line":1569,"target":{"kind":"id","line":1569,"name":"abgearse"},"args":[{"kind":"id","line":1569,"name":"i"}]},"value":{"kind":"id","line":1569,"name":"false"},"objectAssignment":false,"endLine":1569},{"kind":"assign","line":1570,"target":{"kind":"call","line":1570,"target":{"kind":"id","line":1570,"name":"abgearsa"},"args":[{"kind":"id","line":1570,"name":"i"}]},"value":{"kind":"id","line":1570,"name":"false"},"objectAssignment":false,"endLine":1570},{"kind":"assign","line":1571,"target":{"kind":"call","line":1571,"target":{"kind":"id","line":1571,"name":"abgearsr"},"args":[{"kind":"id","line":1571,"name":"i"}]},"value":{"kind":"id","line":1571,"name":"false"},"objectAssignment":false,"endLine":1571},{"kind":"assign","line":1572,"target":{"kind":"call","line":1572,"target":{"kind":"id","line":1572,"name":"abgoal"},"args":[{"kind":"id","line":1572,"name":"i"}]},"value":{"kind":"id","line":1572,"name":"false"},"objectAssignment":false,"endLine":1572},{"kind":"assign","line":1573,"target":{"kind":"call","line":1573,"target":{"kind":"id","line":1573,"name":"aiplaces"},"args":[{"kind":"id","line":1573,"name":"i"}]},"value":{"kind":"literal","line":1573,"value":11},"objectAssignment":false,"endLine":1573},{"kind":"assign","line":1574,"target":{"kind":"call","line":1574,"target":{"kind":"id","line":1574,"name":"aiplaceslit"},"args":[{"kind":"id","line":1574,"name":"i"}]},"value":{"kind":"literal","line":1574,"value":11},"objectAssignment":false,"endLine":1574},{"kind":"assign","line":1575,"target":{"kind":"call","line":1575,"target":{"kind":"id","line":1575,"name":"aispeeds"},"args":[{"kind":"id","line":1575,"name":"i"}]},"value":{"kind":"literal","line":1575,"value":0},"objectAssignment":false,"endLine":1575},{"kind":"assign","line":1576,"target":{"kind":"call","line":1576,"target":{"kind":"id","line":1576,"name":"aispeedslit"},"args":[{"kind":"id","line":1576,"name":"i"}]},"value":{"kind":"literal","line":1576,"value":0},"objectAssignment":false,"endLine":1576},{"kind":"assign","line":1577,"target":{"kind":"call","line":1577,"target":{"kind":"id","line":1577,"name":"aiparts"},"args":[{"kind":"id","line":1577,"name":"i"}]},"value":{"kind":"literal","line":1577,"value":0},"objectAssignment":false,"endLine":1577},{"kind":"assign","line":1578,"target":{"kind":"call","line":1578,"target":{"kind":"id","line":1578,"name":"aipartslit"},"args":[{"kind":"id","line":1578,"name":"i"}]},"value":{"kind":"literal","line":1578,"value":0},"objectAssignment":false,"endLine":1578},{"kind":"assign","line":1579,"target":{"kind":"call","line":1579,"target":{"kind":"id","line":1579,"name":"aimiles"},"args":[{"kind":"id","line":1579,"name":"i"}]},"value":{"kind":"literal","line":1579,"value":1},"objectAssignment":false,"endLine":1579}],"endLine":1580},
   // VB 1582: ' Reset score display
{"kind":"invoke","line":1583,"expression":{"kind":"call","line":1583,"target":{"kind":"member","line":1583,"object":{"kind":"id","line":1583,"name":"dispsegplayer1"},"name":"resettozero"},"args":[]},"endLine":1583},{"kind":"invoke","line":1584,"expression":{"kind":"call","line":1584,"target":{"kind":"member","line":1584,"object":{"kind":"id","line":1584,"name":"dispsegplayer2"},"name":"resettozero"},"args":[]},"endLine":1584},{"kind":"invoke","line":1585,"expression":{"kind":"call","line":1585,"target":{"kind":"member","line":1585,"object":{"kind":"id","line":1585,"name":"dispsegplayer3"},"name":"resettozero"},"args":[]},"endLine":1585},{"kind":"invoke","line":1586,"expression":{"kind":"call","line":1586,"target":{"kind":"member","line":1586,"object":{"kind":"id","line":1586,"name":"dispsegplayer4"},"name":"resettozero"},"args":[]},"endLine":1586},
   // VB 1588: 'Music
{"kind":"invoke","line":1589,"expression":{"kind":"call","line":1589,"target":{"kind":"id","line":1589,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1589,"value":"music_game_start_03"},{"kind":"id","line":1589,"name":"true"},{"kind":"id","line":1589,"name":"false"}]},"endLine":1589}],"visibility":null,"endLine":1591},
 // VB 1594: '

 // VB 1595: ' Action called before launching a new ball

 // VB 1596: '

 // VB 1597: ' [FPR] 

 // VB 1598: '
{"kind":"procedure","line":1599,"name":"doresetfornewplayerball","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1601: 'AddDebugText "DoResetForNewPlayerBall()"

   // VB 1603: ' reset any drop targets, lights, game modes etc..
{"kind":"assign","line":1604,"target":{"kind":"id","line":1604,"name":"aiturbomodepoints"},"value":{"kind":"literal","line":1604,"value":0},"objectAssignment":false,"endLine":1604},{"kind":"assign","line":1605,"target":{"kind":"id","line":1605,"name":"bturbomodeactive"},"value":{"kind":"id","line":1605,"name":"false"},"objectAssignment":false,"endLine":1605},{"kind":"assign","line":1606,"target":{"kind":"id","line":1606,"name":"bturbomodelaunchoffroad"},"value":{"kind":"id","line":1606,"name":"false"},"objectAssignment":false,"endLine":1606},{"kind":"assign","line":1607,"target":{"kind":"member","line":1607,"object":{"kind":"id","line":1607,"name":"timerturbomode"},"name":"enabled"},"value":{"kind":"id","line":1607,"name":"false"},"objectAssignment":false,"endLine":1607},{"kind":"assign","line":1608,"target":{"kind":"member","line":1608,"object":{"kind":"id","line":1608,"name":"timerturbomodecounter"},"name":"enabled"},"value":{"kind":"id","line":1608,"name":"false"},"objectAssignment":false,"endLine":1608},{"kind":"assign","line":1610,"target":{"kind":"id","line":1610,"name":"aioffroadpoints"},"value":{"kind":"literal","line":1610,"value":0},"objectAssignment":false,"endLine":1610},{"kind":"assign","line":1611,"target":{"kind":"id","line":1611,"name":"aioffroadcounter"},"value":{"kind":"literal","line":1611,"value":0},"objectAssignment":false,"endLine":1611},{"kind":"assign","line":1612,"target":{"kind":"id","line":1612,"name":"boffroadactive"},"value":{"kind":"id","line":1612,"name":"false"},"objectAssignment":false,"endLine":1612},{"kind":"assign","line":1613,"target":{"kind":"id","line":1613,"name":"boffroadlaunchturbomode"},"value":{"kind":"id","line":1613,"name":"false"},"objectAssignment":false,"endLine":1613},{"kind":"assign","line":1614,"target":{"kind":"member","line":1614,"object":{"kind":"id","line":1614,"name":"timeroffroad"},"name":"enabled"},"value":{"kind":"id","line":1614,"name":"false"},"objectAssignment":false,"endLine":1614},{"kind":"assign","line":1615,"target":{"kind":"member","line":1615,"object":{"kind":"id","line":1615,"name":"timeroffroadcounter"},"name":"enabled"},"value":{"kind":"id","line":1615,"name":"false"},"objectAssignment":false,"endLine":1615},{"kind":"assign","line":1617,"target":{"kind":"id","line":1617,"name":"bleftovertake"},"value":{"kind":"id","line":1617,"name":"false"},"objectAssignment":false,"endLine":1617},{"kind":"assign","line":1618,"target":{"kind":"member","line":1618,"object":{"kind":"id","line":1618,"name":"timerleftovertake"},"name":"enabled"},"value":{"kind":"id","line":1618,"name":"false"},"objectAssignment":false,"endLine":1618},{"kind":"assign","line":1620,"target":{"kind":"id","line":1620,"name":"brightovertake"},"value":{"kind":"id","line":1620,"name":"false"},"objectAssignment":false,"endLine":1620},{"kind":"assign","line":1621,"target":{"kind":"member","line":1621,"object":{"kind":"id","line":1621,"name":"timerrightovertake"},"name":"enabled"},"value":{"kind":"id","line":1621,"name":"false"},"objectAssignment":false,"endLine":1621},{"kind":"assign","line":1623,"target":{"kind":"id","line":1623,"name":"bjackpot"},"value":{"kind":"id","line":1623,"name":"false"},"objectAssignment":false,"endLine":1623},{"kind":"assign","line":1624,"target":{"kind":"member","line":1624,"object":{"kind":"id","line":1624,"name":"timerjackpot"},"name":"enabled"},"value":{"kind":"id","line":1624,"name":"false"},"objectAssignment":false,"endLine":1624},{"kind":"assign","line":1626,"target":{"kind":"id","line":1626,"name":"bsuperjackpot"},"value":{"kind":"id","line":1626,"name":"false"},"objectAssignment":false,"endLine":1626},{"kind":"assign","line":1627,"target":{"kind":"member","line":1627,"object":{"kind":"id","line":1627,"name":"timersuperjackpot"},"name":"enabled"},"value":{"kind":"id","line":1627,"name":"false"},"objectAssignment":false,"endLine":1627},{"kind":"assign","line":1630,"target":{"kind":"member","line":1630,"object":{"kind":"id","line":1630,"name":"lightjump"},"name":"state"},"value":{"kind":"id","line":1630,"name":"bulboff"},"objectAssignment":false,"endLine":1630},{"kind":"assign","line":1632,"target":{"kind":"member","line":1632,"object":{"kind":"id","line":1632,"name":"lightextraball"},"name":"state"},"value":{"kind":"id","line":1632,"name":"bulboff"},"objectAssignment":false,"endLine":1632},{"kind":"assign","line":1633,"target":{"kind":"member","line":1633,"object":{"kind":"id","line":1633,"name":"lightextraballlit"},"name":"state"},"value":{"kind":"id","line":1633,"name":"bulboff"},"objectAssignment":false,"endLine":1633},{"kind":"assign","line":1635,"target":{"kind":"member","line":1635,"object":{"kind":"id","line":1635,"name":"lightjp"},"name":"state"},"value":{"kind":"id","line":1635,"name":"bulboff"},"objectAssignment":false,"endLine":1635},{"kind":"assign","line":1636,"target":{"kind":"member","line":1636,"object":{"kind":"id","line":1636,"name":"lightsuper"},"name":"state"},"value":{"kind":"id","line":1636,"name":"bulboff"},"objectAssignment":false,"endLine":1636},{"kind":"assign","line":1638,"target":{"kind":"member","line":1638,"object":{"kind":"id","line":1638,"name":"lighthb"},"name":"state"},"value":{"kind":"id","line":1638,"name":"bulboff"},"objectAssignment":false,"endLine":1638},{"kind":"assign","line":1640,"target":{"kind":"member","line":1640,"object":{"kind":"id","line":1640,"name":"lightbonus2"},"name":"state"},"value":{"kind":"id","line":1640,"name":"bulboff"},"objectAssignment":false,"endLine":1640},{"kind":"assign","line":1641,"target":{"kind":"member","line":1641,"object":{"kind":"id","line":1641,"name":"lightbonus3"},"name":"state"},"value":{"kind":"id","line":1641,"name":"bulboff"},"objectAssignment":false,"endLine":1641},{"kind":"assign","line":1642,"target":{"kind":"member","line":1642,"object":{"kind":"id","line":1642,"name":"lightbonus4"},"name":"state"},"value":{"kind":"id","line":1642,"name":"bulboff"},"objectAssignment":false,"endLine":1642},{"kind":"assign","line":1643,"target":{"kind":"member","line":1643,"object":{"kind":"id","line":1643,"name":"lightbonus5"},"name":"state"},"value":{"kind":"id","line":1643,"name":"bulboff"},"objectAssignment":false,"endLine":1643},{"kind":"assign","line":1644,"target":{"kind":"member","line":1644,"object":{"kind":"id","line":1644,"name":"lightbonus6"},"name":"state"},"value":{"kind":"id","line":1644,"name":"bulboff"},"objectAssignment":false,"endLine":1644},{"kind":"assign","line":1645,"target":{"kind":"member","line":1645,"object":{"kind":"id","line":1645,"name":"lightbonus7"},"name":"state"},"value":{"kind":"id","line":1645,"name":"bulboff"},"objectAssignment":false,"endLine":1645},{"kind":"assign","line":1646,"target":{"kind":"member","line":1646,"object":{"kind":"id","line":1646,"name":"lightbonus8"},"name":"state"},"value":{"kind":"id","line":1646,"name":"bulboff"},"objectAssignment":false,"endLine":1646},{"kind":"assign","line":1647,"target":{"kind":"member","line":1647,"object":{"kind":"id","line":1647,"name":"lightbonus9"},"name":"state"},"value":{"kind":"id","line":1647,"name":"bulboff"},"objectAssignment":false,"endLine":1647},{"kind":"assign","line":1649,"target":{"kind":"member","line":1649,"object":{"kind":"id","line":1649,"name":"lightmb"},"name":"state"},"value":{"kind":"id","line":1649,"name":"bulboff"},"objectAssignment":false,"endLine":1649},{"kind":"assign","line":1651,"target":{"kind":"member","line":1651,"object":{"kind":"id","line":1651,"name":"lightpit1"},"name":"state"},"value":{"kind":"id","line":1651,"name":"bulboff"},"objectAssignment":false,"endLine":1651},{"kind":"assign","line":1652,"target":{"kind":"member","line":1652,"object":{"kind":"id","line":1652,"name":"lightpit2"},"name":"state"},"value":{"kind":"id","line":1652,"name":"bulboff"},"objectAssignment":false,"endLine":1652},{"kind":"assign","line":1653,"target":{"kind":"member","line":1653,"object":{"kind":"id","line":1653,"name":"lightpit3"},"name":"state"},"value":{"kind":"id","line":1653,"name":"bulboff"},"objectAssignment":false,"endLine":1653},{"kind":"assign","line":1655,"target":{"kind":"member","line":1655,"object":{"kind":"id","line":1655,"name":"lightburnin3"},"name":"state"},"value":{"kind":"id","line":1655,"name":"bulboff"},"objectAssignment":false,"endLine":1655},{"kind":"assign","line":1656,"target":{"kind":"member","line":1656,"object":{"kind":"id","line":1656,"name":"lightburnin2"},"name":"state"},"value":{"kind":"id","line":1656,"name":"bulboff"},"objectAssignment":false,"endLine":1656},{"kind":"assign","line":1657,"target":{"kind":"member","line":1657,"object":{"kind":"id","line":1657,"name":"lightburnin1"},"name":"state"},"value":{"kind":"id","line":1657,"name":"bulboff"},"objectAssignment":false,"endLine":1657},{"kind":"assign","line":1659,"target":{"kind":"member","line":1659,"object":{"kind":"id","line":1659,"name":"lightburnin6"},"name":"state"},"value":{"kind":"id","line":1659,"name":"bulboff"},"objectAssignment":false,"endLine":1659},{"kind":"assign","line":1660,"target":{"kind":"member","line":1660,"object":{"kind":"id","line":1660,"name":"lightburnin5"},"name":"state"},"value":{"kind":"id","line":1660,"name":"bulboff"},"objectAssignment":false,"endLine":1660},{"kind":"assign","line":1661,"target":{"kind":"member","line":1661,"object":{"kind":"id","line":1661,"name":"lightburnin4"},"name":"state"},"value":{"kind":"id","line":1661,"name":"bulboff"},"objectAssignment":false,"endLine":1661},{"kind":"invoke","line":1663,"expression":{"kind":"call","line":1663,"target":{"kind":"id","line":1663,"name":"showgoal"},"args":[]},"endLine":1663},{"kind":"invoke","line":1664,"expression":{"kind":"call","line":1664,"target":{"kind":"id","line":1664,"name":"showgearsletters"},"args":[]},"endLine":1664},{"kind":"invoke","line":1665,"expression":{"kind":"call","line":1665,"target":{"kind":"id","line":1665,"name":"showgears"},"args":[]},"endLine":1665},{"kind":"invoke","line":1666,"expression":{"kind":"call","line":1666,"target":{"kind":"id","line":1666,"name":"showplaces"},"args":[]},"endLine":1666},{"kind":"invoke","line":1667,"expression":{"kind":"call","line":1667,"target":{"kind":"id","line":1667,"name":"showspeeds"},"args":[]},"endLine":1667},{"kind":"invoke","line":1668,"expression":{"kind":"call","line":1668,"target":{"kind":"id","line":1668,"name":"showparts"},"args":[]},"endLine":1668},
   // VB 1670: ' Update dmd
{"kind":"invoke","line":1671,"expression":{"kind":"call","line":1671,"target":{"kind":"member","line":1671,"object":{"kind":"id","line":1671,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":1671},{"kind":"invoke","line":1672,"expression":{"kind":"call","line":1672,"target":{"kind":"id","line":1672,"name":"updatedmd"},"args":[]},"endLine":1672},
   // VB 1674: ' Update translite scores
{"kind":"invoke","line":1675,"expression":{"kind":"call","line":1675,"target":{"kind":"id","line":1675,"name":"updatetranslitescores"},"args":[]},"endLine":1675},
   // VB 1677: ' Show ball in play	
{"kind":"invoke","line":1678,"expression":{"kind":"call","line":1678,"target":{"kind":"member","line":1678,"object":{"kind":"id","line":1678,"name":"dispsegballinplay"},"name":"setvalue"},"args":[{"kind":"binary","line":1678,"op":"-","left":{"kind":"binary","line":1678,"op":"+","left":{"kind":"id","line":1678,"name":"nvballspergame"},"right":{"kind":"literal","line":1678,"value":1}},"right":{"kind":"call","line":1678,"target":{"kind":"id","line":1678,"name":"aiballsremaining"},"args":[{"kind":"id","line":1678,"name":"icurrentplayer"}]}}]},"endLine":1678},
   // VB 1680: ' Music
{"kind":"invoke","line":1681,"expression":{"kind":"call","line":1681,"target":{"kind":"id","line":1681,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1681,"value":"music_ball_start_01"},{"kind":"id","line":1681,"name":"false"},{"kind":"id","line":1681,"name":"true"}]},"endLine":1681}],"visibility":null,"endLine":1683},
 // VB 1686: '

 // VB 1687: ' Action for computing Bonus Countup

 // VB 1688: '

 // VB 1689: ' [FPR] Calc your different bonuses, display messages and add the total to the score

 // VB 1690: '
{"kind":"procedure","line":1691,"name":"dobonuscountup","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1693: 'AddDebugText "DoBonusCountup()"
{"kind":"dim","line":1695,"declarations":[{"name":"awardpoints","dimensions":null,"value":null}],"preserve":false,"endLine":1695},{"kind":"dim","line":1696,"declarations":[{"name":"mult","dimensions":null,"value":null}],"preserve":false,"endLine":1696},{"kind":"dim","line":1697,"declarations":[{"name":"tmppoints","dimensions":null,"value":null}],"preserve":false,"endLine":1697},{"kind":"dim","line":1698,"declarations":[{"name":"tmppoints2","dimensions":null,"value":null}],"preserve":false,"endLine":1698},{"kind":"dim","line":1699,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":1699},{"kind":"dim","line":1700,"declarations":[{"name":"s1","dimensions":null,"value":null}],"preserve":false,"endLine":1700},{"kind":"dim","line":1701,"declarations":[{"name":"s2","dimensions":null,"value":null}],"preserve":false,"endLine":1701},{"kind":"dim","line":1702,"declarations":[{"name":"s3","dimensions":null,"value":null}],"preserve":false,"endLine":1702},{"kind":"invoke","line":1705,"expression":{"kind":"call","line":1705,"target":{"kind":"member","line":1705,"object":{"kind":"id","line":1705,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":1705},{"kind":"invoke","line":1706,"expression":{"kind":"call","line":1706,"target":{"kind":"id","line":1706,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1706,"value":" "},{"kind":"id","line":1706,"name":"denone"},{"kind":"literal","line":1706,"value":50}]},"endLine":1706},{"kind":"invoke","line":1707,"expression":{"kind":"call","line":1707,"target":{"kind":"id","line":1707,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1707,"value":"[f1][xc][y49]SLIDING OFF THE ROAD"},{"kind":"id","line":1707,"name":"denone"},{"kind":"literal","line":1707,"value":2000}]},"endLine":1707},{"kind":"assign","line":1708,"target":{"kind":"id","line":1708,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1708,"op":"+","left":{"kind":"id","line":1708,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1708,"value":2000}},"objectAssignment":false,"endLine":1708},
   // VB 1710: ' TODO : Show Held Bonus ?

   // VB 1712: ' Initial bonus
{"kind":"invoke","line":1713,"expression":{"kind":"call","line":1713,"target":{"kind":"id","line":1713,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1713,"op":"&","left":{"kind":"binary","line":1713,"op":"&","left":{"kind":"binary","line":1713,"op":"&","left":{"kind":"literal","line":1713,"value":"[f3][xc][y49]BONUS[f2][xc][y55]"},"right":{"kind":"call","line":1713,"target":{"kind":"id","line":1713,"name":"aibonuspoints"},"args":[{"kind":"id","line":1713,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":1713,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1713,"target":{"kind":"id","line":1713,"name":"getseparator"},"args":[{"kind":"call","line":1713,"target":{"kind":"id","line":1713,"name":"aibonuspoints"},"args":[{"kind":"id","line":1713,"name":"icurrentplayer"}]},{"kind":"call","line":1713,"target":{"kind":"id","line":1713,"name":"len"},"args":[{"kind":"call","line":1713,"target":{"kind":"id","line":1713,"name":"aibonuspoints"},"args":[{"kind":"id","line":1713,"name":"icurrentplayer"}]}]}]}},{"kind":"id","line":1713,"name":"senone"},{"kind":"literal","line":1713,"value":1000}]},"endLine":1713},{"kind":"assign","line":1714,"target":{"kind":"id","line":1714,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1714,"op":"+","left":{"kind":"id","line":1714,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1714,"value":1000}},"objectAssignment":false,"endLine":1714},
   // VB 1716: ' Add in any bonus points (multipled by the bonus multiplier)
{"kind":"if","line":1717,"branches":[{"condition":{"kind":"binary","line":1717,"op":">","left":{"kind":"call","line":1717,"target":{"kind":"id","line":1717,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":1717,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":1717,"value":1},"temporary":true},"body":[{"kind":"assign","line":1718,"target":{"kind":"call","line":1718,"target":{"kind":"id","line":1718,"name":"aibonuspoints"},"args":[{"kind":"id","line":1718,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":1718,"op":"*","left":{"kind":"call","line":1718,"target":{"kind":"id","line":1718,"name":"aibonuspoints"},"args":[{"kind":"id","line":1718,"name":"icurrentplayer"}]},"right":{"kind":"call","line":1718,"target":{"kind":"id","line":1718,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":1718,"name":"icurrentplayer"}]}},"objectAssignment":false,"endLine":1718},{"kind":"invoke","line":1719,"expression":{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1719,"op":"&","left":{"kind":"binary","line":1719,"op":"&","left":{"kind":"binary","line":1719,"op":"&","left":{"kind":"binary","line":1719,"op":"&","left":{"kind":"binary","line":1719,"op":"&","left":{"kind":"literal","line":1719,"value":"[f3][xc][y49]BONUS X "},"right":{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":1719,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":1719,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"aibonuspoints"},"args":[{"kind":"id","line":1719,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":1719,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"getseparator"},"args":[{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"aibonuspoints"},"args":[{"kind":"id","line":1719,"name":"icurrentplayer"}]},{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"len"},"args":[{"kind":"call","line":1719,"target":{"kind":"id","line":1719,"name":"aibonuspoints"},"args":[{"kind":"id","line":1719,"name":"icurrentplayer"}]}]}]}},{"kind":"id","line":1719,"name":"senone"},{"kind":"literal","line":1719,"value":1000}]},"endLine":1719},{"kind":"assign","line":1720,"target":{"kind":"id","line":1720,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1720,"op":"+","left":{"kind":"id","line":1720,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1720,"value":1000}},"objectAssignment":false,"endLine":1720}]}],"otherwise":[],"endLine":1721},
   // VB 1723: ' Add miles points	
{"kind":"assign","line":1724,"target":{"kind":"id","line":1724,"name":"s1"},"value":{"kind":"binary","line":1724,"op":"*","left":{"kind":"call","line":1724,"target":{"kind":"id","line":1724,"name":"aimiles"},"args":[{"kind":"id","line":1724,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":1724,"value":25000}},"objectAssignment":false,"endLine":1724},{"kind":"invoke","line":1725,"expression":{"kind":"call","line":1725,"target":{"kind":"id","line":1725,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"binary","line":1725,"op":"&","left":{"kind":"literal","line":1725,"value":"[f3][xc][y49]"},"right":{"kind":"call","line":1725,"target":{"kind":"id","line":1725,"name":"aimiles"},"args":[{"kind":"id","line":1725,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":1725,"value":" MILES X 25000"}},"right":{"kind":"literal","line":1725,"value":"[f3][xc][y49]"}},"right":{"kind":"call","line":1725,"target":{"kind":"id","line":1725,"name":"aimiles"},"args":[{"kind":"id","line":1725,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":1725,"value":" MILES X  ,   "}},"right":{"kind":"literal","line":1725,"value":"[f2][xc][y55]"}},"right":{"kind":"id","line":1725,"name":"s1"}},"right":{"kind":"literal","line":1725,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1725,"target":{"kind":"id","line":1725,"name":"getseparator"},"args":[{"kind":"id","line":1725,"name":"s1"},{"kind":"call","line":1725,"target":{"kind":"id","line":1725,"name":"len"},"args":[{"kind":"id","line":1725,"name":"s1"}]}]}},{"kind":"id","line":1725,"name":"senone"},{"kind":"literal","line":1725,"value":1000}]},"endLine":1725},{"kind":"assign","line":1726,"target":{"kind":"id","line":1726,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1726,"op":"+","left":{"kind":"id","line":1726,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1726,"value":1000}},"objectAssignment":false,"endLine":1726},{"kind":"assign","line":1727,"target":{"kind":"call","line":1727,"target":{"kind":"id","line":1727,"name":"aibonuspoints"},"args":[{"kind":"id","line":1727,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":1727,"op":"+","left":{"kind":"call","line":1727,"target":{"kind":"id","line":1727,"name":"aibonuspoints"},"args":[{"kind":"id","line":1727,"name":"icurrentplayer"}]},"right":{"kind":"binary","line":1727,"op":"*","left":{"kind":"call","line":1727,"target":{"kind":"id","line":1727,"name":"aimiles"},"args":[{"kind":"id","line":1727,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":1727,"value":25000}}},"objectAssignment":false,"endLine":1727},
   // VB 1729: ' Add Off-Roads points		
{"kind":"if","line":1730,"branches":[{"condition":{"kind":"binary","line":1730,"op":"<>","left":{"kind":"id","line":1730,"name":"aioffroadpoints"},"right":{"kind":"literal","line":1730,"value":0},"temporary":true},"body":[{"kind":"assign","line":1731,"target":{"kind":"call","line":1731,"target":{"kind":"id","line":1731,"name":"aibonuspoints"},"args":[{"kind":"id","line":1731,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":1731,"op":"+","left":{"kind":"call","line":1731,"target":{"kind":"id","line":1731,"name":"aibonuspoints"},"args":[{"kind":"id","line":1731,"name":"icurrentplayer"}]},"right":{"kind":"id","line":1731,"name":"aioffroadpoints"}},"objectAssignment":false,"endLine":1731},{"kind":"invoke","line":1732,"expression":{"kind":"call","line":1732,"target":{"kind":"id","line":1732,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1732,"op":"&","left":{"kind":"binary","line":1732,"op":"&","left":{"kind":"binary","line":1732,"op":"&","left":{"kind":"literal","line":1732,"value":"[f3][xc][y49]OFFROAD TOTAL[f2][xc][y55]"},"right":{"kind":"id","line":1732,"name":"aioffroadpoints"}},"right":{"kind":"literal","line":1732,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1732,"target":{"kind":"id","line":1732,"name":"getseparator"},"args":[{"kind":"id","line":1732,"name":"aioffroadpoints"},{"kind":"call","line":1732,"target":{"kind":"id","line":1732,"name":"len"},"args":[{"kind":"id","line":1732,"name":"aioffroadpoints"}]}]}},{"kind":"id","line":1732,"name":"senone"},{"kind":"literal","line":1732,"value":1000}]},"endLine":1732},{"kind":"assign","line":1733,"target":{"kind":"id","line":1733,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1733,"op":"+","left":{"kind":"id","line":1733,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1733,"value":1000}},"objectAssignment":false,"endLine":1733}]}],"otherwise":[],"endLine":1734},
   // VB 1736: ' Add Turbo mode points
{"kind":"if","line":1737,"branches":[{"condition":{"kind":"binary","line":1737,"op":"<>","left":{"kind":"id","line":1737,"name":"aiturbomodepoints"},"right":{"kind":"literal","line":1737,"value":0},"temporary":true},"body":[{"kind":"assign","line":1738,"target":{"kind":"call","line":1738,"target":{"kind":"id","line":1738,"name":"aibonuspoints"},"args":[{"kind":"id","line":1738,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":1738,"op":"+","left":{"kind":"call","line":1738,"target":{"kind":"id","line":1738,"name":"aibonuspoints"},"args":[{"kind":"id","line":1738,"name":"icurrentplayer"}]},"right":{"kind":"id","line":1738,"name":"aiturbomodepoints"}},"objectAssignment":false,"endLine":1738},{"kind":"invoke","line":1739,"expression":{"kind":"call","line":1739,"target":{"kind":"id","line":1739,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1739,"op":"&","left":{"kind":"binary","line":1739,"op":"&","left":{"kind":"binary","line":1739,"op":"&","left":{"kind":"literal","line":1739,"value":"[f3][xc][y49]TURBOMODE TOTAL[f2][xc][y55]"},"right":{"kind":"id","line":1739,"name":"aiturbomodepoints"}},"right":{"kind":"literal","line":1739,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1739,"target":{"kind":"id","line":1739,"name":"getseparator"},"args":[{"kind":"id","line":1739,"name":"aiturbomodepoints"},{"kind":"call","line":1739,"target":{"kind":"id","line":1739,"name":"len"},"args":[{"kind":"id","line":1739,"name":"aiturbomodepoints"}]}]}},{"kind":"id","line":1739,"name":"senone"},{"kind":"literal","line":1739,"value":1000}]},"endLine":1739},{"kind":"assign","line":1740,"target":{"kind":"id","line":1740,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1740,"op":"+","left":{"kind":"id","line":1740,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1740,"value":1000}},"objectAssignment":false,"endLine":1740}]}],"otherwise":[],"endLine":1741},{"kind":"invoke","line":1744,"expression":{"kind":"call","line":1744,"target":{"kind":"id","line":1744,"name":"huddmd_queue"},"args":[{"kind":"binary","line":1744,"op":"&","left":{"kind":"binary","line":1744,"op":"&","left":{"kind":"binary","line":1744,"op":"&","left":{"kind":"literal","line":1744,"value":"[f3][xc][y49]TOTAL BONUS[f2][xc][y55]"},"right":{"kind":"call","line":1744,"target":{"kind":"id","line":1744,"name":"aibonuspoints"},"args":[{"kind":"id","line":1744,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":1744,"value":"[f2][xc][y55]"}},"right":{"kind":"call","line":1744,"target":{"kind":"id","line":1744,"name":"getseparator"},"args":[{"kind":"call","line":1744,"target":{"kind":"id","line":1744,"name":"aibonuspoints"},"args":[{"kind":"id","line":1744,"name":"icurrentplayer"}]},{"kind":"call","line":1744,"target":{"kind":"id","line":1744,"name":"len"},"args":[{"kind":"call","line":1744,"target":{"kind":"id","line":1744,"name":"aibonuspoints"},"args":[{"kind":"id","line":1744,"name":"icurrentplayer"}]}]}]}},{"kind":"id","line":1744,"name":"senone"},{"kind":"literal","line":1744,"value":1000}]},"endLine":1744},{"kind":"assign","line":1745,"target":{"kind":"id","line":1745,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1745,"op":"+","left":{"kind":"id","line":1745,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1745,"value":1000}},"objectAssignment":false,"endLine":1745},
   // VB 1747: ' CountUp
{"kind":"assign","line":1748,"target":{"kind":"id","line":1748,"name":"awardpoints"},"value":{"kind":"call","line":1748,"target":{"kind":"id","line":1748,"name":"aibonuspoints"},"args":[{"kind":"id","line":1748,"name":"icurrentplayer"}]},"objectAssignment":false,"endLine":1748},{"kind":"assign","line":1750,"target":{"kind":"id","line":1750,"name":"mult"},"value":{"kind":"literal","line":1750,"value":100},"objectAssignment":false,"endLine":1750},{"kind":"assign","line":1751,"target":{"kind":"id","line":1751,"name":"delay"},"value":{"kind":"literal","line":1751,"value":300},"objectAssignment":false,"endLine":1751},{"kind":"assign","line":1753,"target":{"kind":"id","line":1753,"name":"s1"},"value":{"kind":"call","line":1753,"target":{"kind":"id","line":1753,"name":"cstr"},"args":[{"kind":"id","line":1753,"name":"awardpoints"}]},"objectAssignment":false,"endLine":1753},{"kind":"assign","line":1754,"target":{"kind":"id","line":1754,"name":"s2"},"value":{"kind":"call","line":1754,"target":{"kind":"id","line":1754,"name":"cstr"},"args":[{"kind":"call","line":1754,"target":{"kind":"id","line":1754,"name":"nvscore"},"args":[{"kind":"id","line":1754,"name":"icurrentplayer"}]}]},"objectAssignment":false,"endLine":1754},{"kind":"invoke","line":1755,"expression":{"kind":"call","line":1755,"target":{"kind":"id","line":1755,"name":"huddmd_queuesound"},"args":[{"kind":"binary","line":1755,"op":"&","left":{"kind":"binary","line":1755,"op":"&","left":{"kind":"binary","line":1755,"op":"&","left":{"kind":"binary","line":1755,"op":"&","left":{"kind":"binary","line":1755,"op":"&","left":{"kind":"binary","line":1755,"op":"&","left":{"kind":"binary","line":1755,"op":"&","left":{"kind":"literal","line":1755,"value":"[f2][x32][y55]"},"right":{"kind":"call","line":1755,"target":{"kind":"id","line":1755,"name":"pad"},"args":[{"kind":"id","line":1755,"name":"s1"},{"kind":"literal","line":1755,"value":10}]}},"right":{"kind":"literal","line":1755,"value":"[f2][x32][y55]"}},"right":{"kind":"call","line":1755,"target":{"kind":"id","line":1755,"name":"getseparator"},"args":[{"kind":"id","line":1755,"name":"s1"},{"kind":"literal","line":1755,"value":10}]}},"right":{"kind":"literal","line":1755,"value":"[f1][x110][y49]"}},"right":{"kind":"call","line":1755,"target":{"kind":"id","line":1755,"name":"pad"},"args":[{"kind":"id","line":1755,"name":"s2"},{"kind":"literal","line":1755,"value":10}]}},"right":{"kind":"literal","line":1755,"value":"[f1][x110][y49]"}},"right":{"kind":"call","line":1755,"target":{"kind":"id","line":1755,"name":"getseparator"},"args":[{"kind":"id","line":1755,"name":"s2"},{"kind":"literal","line":1755,"value":10}]}},{"kind":"id","line":1755,"name":"senone"},{"kind":"literal","line":1755,"value":500},{"kind":"literal","line":1755,"value":"sound_bonus1"}]},"endLine":1755},{"kind":"assign","line":1756,"target":{"kind":"id","line":1756,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1756,"op":"+","left":{"kind":"id","line":1756,"name":"bonusdelaytime"},"right":{"kind":"literal","line":1756,"value":500}},"objectAssignment":false,"endLine":1756},{"kind":"loop","line":1758,"pre":{"kind":"binary","line":1758,"op":">","left":{"kind":"id","line":1758,"name":"awardpoints"},"right":{"kind":"literal","line":1758,"value":0},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"assign","line":1760,"target":{"kind":"id","line":1760,"name":"tmppoints"},"value":{"kind":"binary","line":1760,"op":"mod","left":{"kind":"id","line":1760,"name":"awardpoints"},"right":{"kind":"id","line":1760,"name":"mult"}},"objectAssignment":false,"endLine":1760},{"kind":"if","line":1762,"branches":[{"condition":{"kind":"binary","line":1762,"op":">","left":{"kind":"id","line":1762,"name":"tmppoints"},"right":{"kind":"literal","line":1762,"value":0},"temporary":true},"body":[{"kind":"loop","line":1765,"pre":{"kind":"binary","line":1765,"op":">","left":{"kind":"id","line":1765,"name":"tmppoints"},"right":{"kind":"literal","line":1765,"value":0},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"assign","line":1767,"target":{"kind":"id","line":1767,"name":"tmppoints2"},"value":{"kind":"binary","line":1767,"op":"/","left":{"kind":"id","line":1767,"name":"mult"},"right":{"kind":"literal","line":1767,"value":10}},"objectAssignment":false,"endLine":1767},{"kind":"assign","line":1769,"target":{"kind":"id","line":1769,"name":"tmppoints"},"value":{"kind":"binary","line":1769,"op":"-","left":{"kind":"id","line":1769,"name":"tmppoints"},"right":{"kind":"id","line":1769,"name":"tmppoints2"}},"objectAssignment":false,"endLine":1769},{"kind":"assign","line":1771,"target":{"kind":"id","line":1771,"name":"awardpoints"},"value":{"kind":"binary","line":1771,"op":"-","left":{"kind":"id","line":1771,"name":"awardpoints"},"right":{"kind":"id","line":1771,"name":"tmppoints2"}},"objectAssignment":false,"endLine":1771},{"kind":"invoke","line":1772,"expression":{"kind":"call","line":1772,"target":{"kind":"id","line":1772,"name":"addscore"},"args":[{"kind":"id","line":1772,"name":"tmppoints2"}]},"endLine":1772},{"kind":"assign","line":1774,"target":{"kind":"id","line":1774,"name":"s1"},"value":{"kind":"call","line":1774,"target":{"kind":"id","line":1774,"name":"cstr"},"args":[{"kind":"id","line":1774,"name":"awardpoints"}]},"objectAssignment":false,"endLine":1774},{"kind":"assign","line":1775,"target":{"kind":"id","line":1775,"name":"s2"},"value":{"kind":"call","line":1775,"target":{"kind":"id","line":1775,"name":"cstr"},"args":[{"kind":"call","line":1775,"target":{"kind":"id","line":1775,"name":"nvscore"},"args":[{"kind":"id","line":1775,"name":"icurrentplayer"}]}]},"objectAssignment":false,"endLine":1775},{"kind":"assign","line":1777,"target":{"kind":"id","line":1777,"name":"s3"},"value":{"kind":"binary","line":1777,"op":"&","left":{"kind":"binary","line":1777,"op":"&","left":{"kind":"binary","line":1777,"op":"&","left":{"kind":"binary","line":1777,"op":"&","left":{"kind":"binary","line":1777,"op":"&","left":{"kind":"binary","line":1777,"op":"&","left":{"kind":"binary","line":1777,"op":"&","left":{"kind":"literal","line":1777,"value":"[f2][x32][y55]"},"right":{"kind":"call","line":1777,"target":{"kind":"id","line":1777,"name":"pad"},"args":[{"kind":"id","line":1777,"name":"s1"},{"kind":"literal","line":1777,"value":10}]}},"right":{"kind":"literal","line":1777,"value":"[f2][x32][y55]"}},"right":{"kind":"call","line":1777,"target":{"kind":"id","line":1777,"name":"getseparator"},"args":[{"kind":"id","line":1777,"name":"s1"},{"kind":"literal","line":1777,"value":10}]}},"right":{"kind":"literal","line":1777,"value":"[f1][x110][y49]"}},"right":{"kind":"call","line":1777,"target":{"kind":"id","line":1777,"name":"pad"},"args":[{"kind":"id","line":1777,"name":"s2"},{"kind":"literal","line":1777,"value":10}]}},"right":{"kind":"literal","line":1777,"value":"[f1][x110][y49]"}},"right":{"kind":"call","line":1777,"target":{"kind":"id","line":1777,"name":"getseparator"},"args":[{"kind":"id","line":1777,"name":"s2"},{"kind":"literal","line":1777,"value":10}]}},"objectAssignment":false,"endLine":1777},{"kind":"invoke","line":1779,"expression":{"kind":"call","line":1779,"target":{"kind":"id","line":1779,"name":"huddmd_queuesound"},"args":[{"kind":"id","line":1779,"name":"s3"},{"kind":"id","line":1779,"name":"senone"},{"kind":"id","line":1779,"name":"delay"},{"kind":"literal","line":1779,"value":"sound_bonus2"}]},"endLine":1779},{"kind":"assign","line":1780,"target":{"kind":"id","line":1780,"name":"bonusdelaytime"},"value":{"kind":"binary","line":1780,"op":"+","left":{"kind":"id","line":1780,"name":"bonusdelaytime"},"right":{"kind":"id","line":1780,"name":"delay"}},"objectAssignment":false,"endLine":1780},{"kind":"if","line":1783,"branches":[{"condition":{"kind":"binary","line":1783,"op":">","left":{"kind":"id","line":1783,"name":"delay"},"right":{"kind":"literal","line":1783,"value":80},"temporary":true},"body":[{"kind":"assign","line":1784,"target":{"kind":"id","line":1784,"name":"delay"},"value":{"kind":"binary","line":1784,"op":"*","left":{"kind":"id","line":1784,"name":"delay"},"right":{"kind":"literal","line":1784,"value":0.8}},"objectAssignment":false,"endLine":1784}]}],"otherwise":[],"endLine":1785}],"endLine":1787}]}],"otherwise":[],"endLine":1789},{"kind":"assign","line":1791,"target":{"kind":"id","line":1791,"name":"mult"},"value":{"kind":"binary","line":1791,"op":"*","left":{"kind":"id","line":1791,"name":"mult"},"right":{"kind":"literal","line":1791,"value":10}},"objectAssignment":false,"endLine":1791}],"endLine":1793}],"visibility":null,"endLine":1805},
 // VB 1796: ' Add Score		

 // VB 1798: 'AddDebugText "  Bonus Points = " & aiBonusPoints(iCurrentPlayer)

 // VB 1803: ' Don't reset Bonus Points for next ball : it's done by FPR engine if bonus are held 

 // VB 1808: '

 // VB 1809: ' Action called when the ball is over

 // VB 1810: '

 // VB 1811: ' [FPR] 

 // VB 1812: '
{"kind":"procedure","line":1813,"name":"doendofball","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1814: 'AddDebugText "DoEndOfBall()"

   // VB 1817: ' Sound	
{"kind":"if","line":1818,"branches":[{"condition":{"kind":"unary","line":1818,"op":"not","value":{"kind":"binary","line":1818,"op":"is","left":{"kind":"id","line":1818,"name":"plastswitchhit"},"right":{"kind":"id","line":1818,"name":"triggerleftoutlane"},"temporary":true},"temporary":true},"body":[{"kind":"if","line":1819,"branches":[{"condition":{"kind":"unary","line":1819,"op":"not","value":{"kind":"binary","line":1819,"op":"is","left":{"kind":"id","line":1819,"name":"plastswitchhit"},"right":{"kind":"id","line":1819,"name":"triggerrightoutlane"},"temporary":true},"temporary":true},"body":[{"kind":"invoke","line":1820,"expression":{"kind":"call","line":1820,"target":{"kind":"id","line":1820,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1820,"value":"music_drain_23"},{"kind":"id","line":1820,"name":"true"},{"kind":"id","line":1820,"name":"false"}]},"endLine":1820}]}],"otherwise":[],"endLine":1821}]}],"otherwise":[],"endLine":1822},
   // VB 1824: ' Stop turbo mode
{"kind":"if","line":1825,"branches":[{"condition":{"kind":"binary","line":1825,"op":"=","left":{"kind":"id","line":1825,"name":"bturbomodeactive"},"right":{"kind":"id","line":1825,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":1826,"target":{"kind":"id","line":1826,"name":"bturbomodelaunchoffroad"},"value":{"kind":"id","line":1826,"name":"false"},"objectAssignment":false,"endLine":1826},{"kind":"invoke","line":1827,"expression":{"kind":"call","line":1827,"target":{"kind":"id","line":1827,"name":"timerturbomode_expired"},"args":[]},"endLine":1827},{"kind":"assign","line":1828,"target":{"kind":"member","line":1828,"object":{"kind":"id","line":1828,"name":"timerturbomodecounter"},"name":"enabled"},"value":{"kind":"id","line":1828,"name":"false"},"objectAssignment":false,"endLine":1828}]}],"otherwise":[],"endLine":1829},
   // VB 1831: ' Stop Offroads
{"kind":"if","line":1832,"branches":[{"condition":{"kind":"binary","line":1832,"op":"=","left":{"kind":"id","line":1832,"name":"boffroadactive"},"right":{"kind":"id","line":1832,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":1833,"target":{"kind":"id","line":1833,"name":"boffroadlaunchturbomode"},"value":{"kind":"id","line":1833,"name":"false"},"objectAssignment":false,"endLine":1833},{"kind":"invoke","line":1834,"expression":{"kind":"call","line":1834,"target":{"kind":"id","line":1834,"name":"timeroffroad_expired"},"args":[]},"endLine":1834},{"kind":"invoke","line":1835,"expression":{"kind":"call","line":1835,"target":{"kind":"id","line":1835,"name":"timeroffroadcounter_expired"},"args":[]},"endLine":1835}]}],"otherwise":[],"endLine":1836},
   // VB 1838: ' Stop Overtake possibilities
{"kind":"if","line":1839,"branches":[{"condition":{"kind":"binary","line":1839,"op":"=","left":{"kind":"id","line":1839,"name":"brightovertake"},"right":{"kind":"id","line":1839,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1840,"expression":{"kind":"call","line":1840,"target":{"kind":"id","line":1840,"name":"timerrightovertake_expired"},"args":[]},"endLine":1840}]}],"otherwise":[],"endLine":1841},{"kind":"if","line":1842,"branches":[{"condition":{"kind":"binary","line":1842,"op":"=","left":{"kind":"id","line":1842,"name":"bleftovertake"},"right":{"kind":"id","line":1842,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1843,"expression":{"kind":"call","line":1843,"target":{"kind":"id","line":1843,"name":"timerleftovertake_expired"},"args":[]},"endLine":1843}]}],"otherwise":[],"endLine":1844},
   // VB 1846: ' Stop Jackpot Timer
{"kind":"if","line":1847,"branches":[{"condition":{"kind":"binary","line":1847,"op":"=","left":{"kind":"id","line":1847,"name":"bjackpot"},"right":{"kind":"id","line":1847,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1848,"expression":{"kind":"call","line":1848,"target":{"kind":"id","line":1848,"name":"timerjackpot_expired"},"args":[]},"endLine":1848}]}],"otherwise":[],"endLine":1849},
   // VB 1851: ' Stop SuperJackpot Timer
{"kind":"if","line":1852,"branches":[{"condition":{"kind":"binary","line":1852,"op":"=","left":{"kind":"id","line":1852,"name":"bsuperjackpot"},"right":{"kind":"id","line":1852,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":1853,"expression":{"kind":"call","line":1853,"target":{"kind":"id","line":1853,"name":"timersuperjackpot_expired"},"args":[]},"endLine":1853}]}],"otherwise":[],"endLine":1854}],"visibility":null,"endLine":1856},
 // VB 1859: '

 // VB 1860: ' Action Called when a extraball is used when a ball is lost

 // VB 1861: '

 // VB 1862: ' [FPR] 

 // VB 1863: '
{"kind":"procedure","line":1864,"name":"doextraball","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1866: 'AddDebugText "DoExtraBall()"

   // VB 1868: ' If no more EB's Then turn off any shoot again light
{"kind":"if","line":1869,"branches":[{"condition":{"kind":"binary","line":1869,"op":"=","left":{"kind":"call","line":1869,"target":{"kind":"id","line":1869,"name":"aiextraballsawards"},"args":[{"kind":"id","line":1869,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":1869,"value":0},"temporary":true},"body":[{"kind":"assign","line":1870,"target":{"kind":"member","line":1870,"object":{"kind":"id","line":1870,"name":"lightextraballlit"},"name":"state"},"value":{"kind":"id","line":1870,"name":"bulboff"},"objectAssignment":false,"endLine":1870}]}],"otherwise":[],"endLine":1871},
   // VB 1873: ' You may wish to do a bit of a song and dance at this point
{"kind":"invoke","line":1874,"expression":{"kind":"call","line":1874,"target":{"kind":"id","line":1874,"name":"huddmd_flush"},"args":[]},"endLine":1874},{"kind":"invoke","line":1875,"expression":{"kind":"call","line":1875,"target":{"kind":"id","line":1875,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1875,"value":"[f1][xc][y49]EXTRA BALL"},{"kind":"id","line":1875,"name":"senone"},{"kind":"literal","line":1875,"value":1500}]},"endLine":1875},
   // VB 1877: ' Music 
{"kind":"invoke","line":1878,"expression":{"kind":"call","line":1878,"target":{"kind":"id","line":1878,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1878,"value":"inter_extraball_27.ogg"},{"kind":"id","line":1878,"name":"false"},{"kind":"id","line":1878,"name":"false"}]},"endLine":1878}],"visibility":null,"endLine":1881},
 // VB 1884: '

 // VB 1885: ' Action Called when game is over

 // VB 1886: '

 // VB 1887: ' [FPR] 

 // VB 1888: '
{"kind":"procedure","line":1889,"name":"doendofgame","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1891: 'AddDebugText "DoEndOfGame()"

   // VB 1893: ' you may wish to light any Game Over Light you may have
{"kind":"invoke","line":1895,"expression":{"kind":"call","line":1895,"target":{"kind":"id","line":1895,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1895,"value":"music_gameover_25"},{"kind":"id","line":1895,"name":"true"},{"kind":"id","line":1895,"name":"false"}]},"endLine":1895}],"visibility":null,"endLine":1897},
 // VB 1900: '

 // VB 1901: ' Action Called when the ballsaver save the ball ;)

 // VB 1902: '

 // VB 1903: ' [FPR] 

 // VB 1904: '			
{"kind":"procedure","line":1905,"name":"doballsaved","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1907: 'AddDebugText "DoBallSaved()"

   // VB 1909: ' you may wish to put something on a display or play a sound at this point
{"kind":"invoke","line":1910,"expression":{"kind":"call","line":1910,"target":{"kind":"id","line":1910,"name":"huddmd_queue"},"args":[{"kind":"literal","line":1910,"value":"[f1][xc][y49]BALL SAVED"},{"kind":"id","line":1910,"name":"senone"},{"kind":"literal","line":1910,"value":1000}]},"endLine":1910}],"visibility":null,"endLine":1912},
 // VB 1915: '

 // VB 1916: ' Action Called when ball saver timer start

 // VB 1917: '

 // VB 1918: ' [FPR] 

 // VB 1919: '
{"kind":"procedure","line":1920,"name":"doballsaverstart","procedureKind":"sub","mode":null,"params":[],"body":[],"visibility":null,"endLine":1927},
 // VB 1922: 'AddDebugText "DoBallSaverStart()"

 // VB 1924: ' If you have a ball saver light you might want to turn it on at this 

 // VB 1925: ' point (or make it flash)

 // VB 1930: '

 // VB 1931: ' Action Called when ball saver timer stop

 // VB 1932: '

 // VB 1933: ' [FPR] 

 // VB 1934: '
{"kind":"procedure","line":1935,"name":"doballsaverend","procedureKind":"sub","mode":null,"params":[],"body":[],"visibility":null,"endLine":1941},
 // VB 1937: 'AddDebugText "DoBallSaverEnd()"

 // VB 1939: ' If you have a ball saver light Then turn it off at this point

 // VB 1944: '

 // VB 1945: ' Action Called when ball quit plunger lane

 // VB 1946: '

 // VB 1947: ' [FPR] 

 // VB 1948: '
{"kind":"procedure","line":1949,"name":"doplungerlanegate_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1951: ' Music
{"kind":"invoke","line":1952,"expression":{"kind":"call","line":1952,"target":{"kind":"id","line":1952,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1952,"value":"music_ingame_start_02"},{"kind":"id","line":1952,"name":"true"},{"kind":"id","line":1952,"name":"false"}]},"endLine":1952},{"kind":"invoke","line":1953,"expression":{"kind":"call","line":1953,"target":{"kind":"id","line":1953,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":1953,"value":"music_ingame_loop_05"},{"kind":"id","line":1953,"name":"false"},{"kind":"id","line":1953,"name":"true"}]},"endLine":1953}],"visibility":null,"endLine":1955},
 // VB 1957: '

 // VB 1958: ' Called when left flipper key is pressed

 // VB 1959: '

 // VB 1960: ' [FPR] Active all left flippers you have, rotate lights, etc ....

 // VB 1961: '
{"kind":"procedure","line":1962,"name":"doflipperlefton","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1964: ' 'AddDebugText "DoFlipperLeft()"
{"kind":"dim","line":1966,"declarations":[{"name":"dummystate","dimensions":null,"value":null}],"preserve":false,"endLine":1966},{"kind":"invoke","line":1968,"expression":{"kind":"call","line":1968,"target":{"kind":"member","line":1968,"object":{"kind":"id","line":1968,"name":"flipperleft"},"name":"solenoidon"},"args":[]},"endLine":1968},{"kind":"invoke","line":1969,"expression":{"kind":"call","line":1969,"target":{"kind":"id","line":1969,"name":"playsound"},"args":[{"kind":"literal","line":1969,"value":"sound_flipper_left"}]},"endLine":1969},
   // VB 1971: ' Rotate pit lights
{"kind":"assign","line":1972,"target":{"kind":"id","line":1972,"name":"dummystate"},"value":{"kind":"member","line":1972,"object":{"kind":"id","line":1972,"name":"lightpit3"},"name":"state"},"objectAssignment":false,"endLine":1972},{"kind":"assign","line":1973,"target":{"kind":"member","line":1973,"object":{"kind":"id","line":1973,"name":"lightpit3"},"name":"state"},"value":{"kind":"member","line":1973,"object":{"kind":"id","line":1973,"name":"lightpit2"},"name":"state"},"objectAssignment":false,"endLine":1973},{"kind":"assign","line":1974,"target":{"kind":"member","line":1974,"object":{"kind":"id","line":1974,"name":"lightpit2"},"name":"state"},"value":{"kind":"member","line":1974,"object":{"kind":"id","line":1974,"name":"lightpit1"},"name":"state"},"objectAssignment":false,"endLine":1974},{"kind":"assign","line":1975,"target":{"kind":"member","line":1975,"object":{"kind":"id","line":1975,"name":"lightpit1"},"name":"state"},"value":{"kind":"id","line":1975,"name":"dummystate"},"objectAssignment":false,"endLine":1975},
   // VB 1977: ' Rotate bur lights
{"kind":"assign","line":1978,"target":{"kind":"id","line":1978,"name":"dummystate"},"value":{"kind":"member","line":1978,"object":{"kind":"id","line":1978,"name":"lightburnin3"},"name":"state"},"objectAssignment":false,"endLine":1978},{"kind":"assign","line":1979,"target":{"kind":"member","line":1979,"object":{"kind":"id","line":1979,"name":"lightburnin3"},"name":"state"},"value":{"kind":"member","line":1979,"object":{"kind":"id","line":1979,"name":"lightburnin2"},"name":"state"},"objectAssignment":false,"endLine":1979},{"kind":"assign","line":1980,"target":{"kind":"member","line":1980,"object":{"kind":"id","line":1980,"name":"lightburnin2"},"name":"state"},"value":{"kind":"member","line":1980,"object":{"kind":"id","line":1980,"name":"lightburnin1"},"name":"state"},"objectAssignment":false,"endLine":1980},{"kind":"assign","line":1981,"target":{"kind":"member","line":1981,"object":{"kind":"id","line":1981,"name":"lightburnin1"},"name":"state"},"value":{"kind":"id","line":1981,"name":"dummystate"},"objectAssignment":false,"endLine":1981},
   // VB 1983: ' Rotate nin lights
{"kind":"assign","line":1984,"target":{"kind":"id","line":1984,"name":"dummystate"},"value":{"kind":"member","line":1984,"object":{"kind":"id","line":1984,"name":"lightburnin6"},"name":"state"},"objectAssignment":false,"endLine":1984},{"kind":"assign","line":1985,"target":{"kind":"member","line":1985,"object":{"kind":"id","line":1985,"name":"lightburnin6"},"name":"state"},"value":{"kind":"member","line":1985,"object":{"kind":"id","line":1985,"name":"lightburnin5"},"name":"state"},"objectAssignment":false,"endLine":1985},{"kind":"assign","line":1986,"target":{"kind":"member","line":1986,"object":{"kind":"id","line":1986,"name":"lightburnin5"},"name":"state"},"value":{"kind":"member","line":1986,"object":{"kind":"id","line":1986,"name":"lightburnin4"},"name":"state"},"objectAssignment":false,"endLine":1986},{"kind":"assign","line":1987,"target":{"kind":"member","line":1987,"object":{"kind":"id","line":1987,"name":"lightburnin4"},"name":"state"},"value":{"kind":"id","line":1987,"name":"dummystate"},"objectAssignment":false,"endLine":1987}],"visibility":null,"endLine":1989},
 // VB 1992: '

 // VB 1993: ' Called when left flipper key is released

 // VB 1994: '

 // VB 1995: ' [FPR] Off all left flippers you have

 // VB 1996: '
{"kind":"procedure","line":1997,"name":"doflipperleftoff","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 1999: ' 'AddDebugText "DoFlipperLeftOff()"
{"kind":"invoke","line":2001,"expression":{"kind":"call","line":2001,"target":{"kind":"member","line":2001,"object":{"kind":"id","line":2001,"name":"flipperleft"},"name":"solenoidoff"},"args":[]},"endLine":2001}],"visibility":null,"endLine":2003},
 // VB 2007: '

 // VB 2008: ' Called when left flipper key is pressed

 // VB 2009: '

 // VB 2010: ' [FPR] Active all left flippers you have, rotate lights, etc ....

 // VB 2011: '
{"kind":"procedure","line":2012,"name":"doflipperrighton","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2014: ' 'AddDebugText "DoFlipperRightOn()"
{"kind":"dim","line":2016,"declarations":[{"name":"dummystate","dimensions":null,"value":null}],"preserve":false,"endLine":2016},{"kind":"invoke","line":2018,"expression":{"kind":"call","line":2018,"target":{"kind":"member","line":2018,"object":{"kind":"id","line":2018,"name":"flipperright"},"name":"solenoidon"},"args":[]},"endLine":2018},{"kind":"invoke","line":2019,"expression":{"kind":"call","line":2019,"target":{"kind":"member","line":2019,"object":{"kind":"id","line":2019,"name":"flipperup"},"name":"solenoidon"},"args":[]},"endLine":2019},{"kind":"invoke","line":2020,"expression":{"kind":"call","line":2020,"target":{"kind":"id","line":2020,"name":"playsound"},"args":[{"kind":"literal","line":2020,"value":"sound_flipper_right"}]},"endLine":2020},
   // VB 2023: ' Rotate pit lights
{"kind":"assign","line":2024,"target":{"kind":"id","line":2024,"name":"dummystate"},"value":{"kind":"member","line":2024,"object":{"kind":"id","line":2024,"name":"lightpit3"},"name":"state"},"objectAssignment":false,"endLine":2024},{"kind":"assign","line":2025,"target":{"kind":"member","line":2025,"object":{"kind":"id","line":2025,"name":"lightpit3"},"name":"state"},"value":{"kind":"member","line":2025,"object":{"kind":"id","line":2025,"name":"lightpit2"},"name":"state"},"objectAssignment":false,"endLine":2025},{"kind":"assign","line":2026,"target":{"kind":"member","line":2026,"object":{"kind":"id","line":2026,"name":"lightpit2"},"name":"state"},"value":{"kind":"member","line":2026,"object":{"kind":"id","line":2026,"name":"lightpit1"},"name":"state"},"objectAssignment":false,"endLine":2026},{"kind":"assign","line":2027,"target":{"kind":"member","line":2027,"object":{"kind":"id","line":2027,"name":"lightpit1"},"name":"state"},"value":{"kind":"id","line":2027,"name":"dummystate"},"objectAssignment":false,"endLine":2027},
   // VB 2029: ' Rotate bur lights
{"kind":"assign","line":2030,"target":{"kind":"id","line":2030,"name":"dummystate"},"value":{"kind":"member","line":2030,"object":{"kind":"id","line":2030,"name":"lightburnin3"},"name":"state"},"objectAssignment":false,"endLine":2030},{"kind":"assign","line":2031,"target":{"kind":"member","line":2031,"object":{"kind":"id","line":2031,"name":"lightburnin3"},"name":"state"},"value":{"kind":"member","line":2031,"object":{"kind":"id","line":2031,"name":"lightburnin2"},"name":"state"},"objectAssignment":false,"endLine":2031},{"kind":"assign","line":2032,"target":{"kind":"member","line":2032,"object":{"kind":"id","line":2032,"name":"lightburnin2"},"name":"state"},"value":{"kind":"member","line":2032,"object":{"kind":"id","line":2032,"name":"lightburnin1"},"name":"state"},"objectAssignment":false,"endLine":2032},{"kind":"assign","line":2033,"target":{"kind":"member","line":2033,"object":{"kind":"id","line":2033,"name":"lightburnin1"},"name":"state"},"value":{"kind":"id","line":2033,"name":"dummystate"},"objectAssignment":false,"endLine":2033},
   // VB 2035: ' Rotate nin lights
{"kind":"assign","line":2036,"target":{"kind":"id","line":2036,"name":"dummystate"},"value":{"kind":"member","line":2036,"object":{"kind":"id","line":2036,"name":"lightburnin6"},"name":"state"},"objectAssignment":false,"endLine":2036},{"kind":"assign","line":2037,"target":{"kind":"member","line":2037,"object":{"kind":"id","line":2037,"name":"lightburnin6"},"name":"state"},"value":{"kind":"member","line":2037,"object":{"kind":"id","line":2037,"name":"lightburnin5"},"name":"state"},"objectAssignment":false,"endLine":2037},{"kind":"assign","line":2038,"target":{"kind":"member","line":2038,"object":{"kind":"id","line":2038,"name":"lightburnin5"},"name":"state"},"value":{"kind":"member","line":2038,"object":{"kind":"id","line":2038,"name":"lightburnin4"},"name":"state"},"objectAssignment":false,"endLine":2038},{"kind":"assign","line":2039,"target":{"kind":"member","line":2039,"object":{"kind":"id","line":2039,"name":"lightburnin4"},"name":"state"},"value":{"kind":"id","line":2039,"name":"dummystate"},"objectAssignment":false,"endLine":2039}],"visibility":null,"endLine":2041},
 // VB 2044: '

 // VB 2045: ' Called when right flipper key is released

 // VB 2046: '

 // VB 2047: ' [FPR] Off all right flippers you have

 // VB 2048: '
{"kind":"procedure","line":2049,"name":"doflipperrightoff","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2051: ' 'AddDebugText "DoFlipperRightOff()"
{"kind":"invoke","line":2053,"expression":{"kind":"call","line":2053,"target":{"kind":"member","line":2053,"object":{"kind":"id","line":2053,"name":"flipperright"},"name":"solenoidoff"},"args":[]},"endLine":2053},{"kind":"invoke","line":2054,"expression":{"kind":"call","line":2054,"target":{"kind":"member","line":2054,"object":{"kind":"id","line":2054,"name":"flipperup"},"name":"solenoidoff"},"args":[]},"endLine":2054}],"visibility":null,"endLine":2056},
 // VB 2062: ' ================================================================================================ 

 // VB 2063: ' Table Specific Functions

 // VB 2064: '

 // VB 2065: ' [FPR] Insert here all supporting functions used by your FPR Engine actions or object events

 // VB 2066: '

 // VB 2067: ' ================================================================================================

 // VB 2070: ' ------------------------------------------------------------------------------------------------ 

 // VB 2071: ' Bonus Multiplier

 // VB 2072: ' ------------------------------------------------------------------------------------------------ 

 // VB 2074: ' Check If P-I-T lights are all lit

 // VB 2075: '
{"kind":"procedure","line":2076,"name":"checkpitlights","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2078: 'AddDebugText "CheckPitLights()"
{"kind":"if","line":2080,"branches":[{"condition":{"kind":"binary","line":2080,"op":"and","left":{"kind":"binary","line":2080,"op":"and","left":{"kind":"binary","line":2080,"op":"=","left":{"kind":"member","line":2080,"object":{"kind":"id","line":2080,"name":"lightpit1"},"name":"state"},"right":{"kind":"id","line":2080,"name":"bulbon"},"temporary":true},"right":{"kind":"binary","line":2080,"op":"=","left":{"kind":"member","line":2080,"object":{"kind":"id","line":2080,"name":"lightpit2"},"name":"state"},"right":{"kind":"id","line":2080,"name":"bulbon"},"temporary":true}},"right":{"kind":"binary","line":2080,"op":"=","left":{"kind":"member","line":2080,"object":{"kind":"id","line":2080,"name":"lightpit3"},"name":"state"},"right":{"kind":"id","line":2080,"name":"bulbon"},"temporary":true},"temporary":true},"body":[
       // VB 2082: ' Reset light
{"kind":"invoke","line":2083,"expression":{"kind":"call","line":2083,"target":{"kind":"member","line":2083,"object":{"kind":"id","line":2083,"name":"lightpit1"},"name":"flashforms"},"args":[{"kind":"literal","line":2083,"value":600},{"kind":"literal","line":2083,"value":75},{"kind":"id","line":2083,"name":"bulboff"}]},"endLine":2083},{"kind":"invoke","line":2084,"expression":{"kind":"call","line":2084,"target":{"kind":"member","line":2084,"object":{"kind":"id","line":2084,"name":"lightpit2"},"name":"flashforms"},"args":[{"kind":"literal","line":2084,"value":600},{"kind":"literal","line":2084,"value":75},{"kind":"id","line":2084,"name":"bulboff"}]},"endLine":2084},{"kind":"invoke","line":2085,"expression":{"kind":"call","line":2085,"target":{"kind":"member","line":2085,"object":{"kind":"id","line":2085,"name":"lightpit3"},"name":"flashforms"},"args":[{"kind":"literal","line":2085,"value":600},{"kind":"literal","line":2085,"value":75},{"kind":"id","line":2085,"name":"bulboff"}]},"endLine":2085},
       // VB 2087: ' Lit next Bonus Multiplier
{"kind":"invoke","line":2088,"expression":{"kind":"call","line":2088,"target":{"kind":"id","line":2088,"name":"advancebonusmultiplier"},"args":[]},"endLine":2088}]}],"otherwise":[],"endLine":2090}],"visibility":null,"endLine":2092},
 // VB 2096: ' Will lit the Bonus multiplier to the next level

 // VB 2097: '
{"kind":"procedure","line":2098,"name":"advancebonusmultiplier","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2100: 'AddDebugText "AdvanceBonusMultiplier()"

   // VB 2102: ' If not at the maximum bonus level
{"kind":"if","line":2103,"branches":[{"condition":{"kind":"binary","line":2103,"op":"<","left":{"kind":"call","line":2103,"target":{"kind":"id","line":2103,"name":"aibonusmultiplierlit"},"args":[{"kind":"id","line":2103,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2103,"name":"max_multiplier"},"temporary":true},"body":[
       // VB 2105: ' Then set it the next next one and set the lights
{"kind":"assign","line":2106,"target":{"kind":"call","line":2106,"target":{"kind":"id","line":2106,"name":"aibonusmultiplierlit"},"args":[{"kind":"id","line":2106,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2106,"op":"+","left":{"kind":"call","line":2106,"target":{"kind":"id","line":2106,"name":"aibonusmultiplierlit"},"args":[{"kind":"id","line":2106,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2106,"value":1}},"objectAssignment":false,"endLine":2106},
       // VB 2108: ' Blink the MB light award
{"kind":"assign","line":2109,"target":{"kind":"member","line":2109,"object":{"kind":"id","line":2109,"name":"lightmb"},"name":"state"},"value":{"kind":"id","line":2109,"name":"bulbblink"},"objectAssignment":false,"endLine":2109},
       // VB 2111: ' Play Sound
{"kind":"invoke","line":2112,"expression":{"kind":"call","line":2112,"target":{"kind":"id","line":2112,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2112,"value":"inter_multiplier_lit_47"}]},"endLine":2112}]}],"otherwise":[
     // VB 2114: ' Show message : NO

     // VB 2117: ' Score 1M 
{"kind":"invoke","line":2118,"expression":{"kind":"call","line":2118,"target":{"kind":"id","line":2118,"name":"addscore"},"args":[{"kind":"literal","line":2118,"value":1000000}]},"endLine":2118},
     // VB 2120: ' Play Sound		
{"kind":"invoke","line":2121,"expression":{"kind":"call","line":2121,"target":{"kind":"id","line":2121,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2121,"value":"inter_add_million_43"}]},"endLine":2121},
     // VB 2123: ' Show message
{"kind":"invoke","line":2124,"expression":{"kind":"call","line":2124,"target":{"kind":"id","line":2124,"name":"huddmd_flush"},"args":[]},"endLine":2124},{"kind":"invoke","line":2125,"expression":{"kind":"call","line":2125,"target":{"kind":"id","line":2125,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2125,"value":"[il1][as40][sf1][ef15]"},{"kind":"id","line":2125,"name":"denone"},{"kind":"literal","line":2125,"value":600}]},"endLine":2125},{"kind":"invoke","line":2126,"expression":{"kind":"call","line":2126,"target":{"kind":"id","line":2126,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2126,"value":"[il1][sf16][ef16]"},{"kind":"id","line":2126,"name":"denone"},{"kind":"literal","line":2126,"value":2160}]},"endLine":2126},{"kind":"invoke","line":2127,"expression":{"kind":"call","line":2127,"target":{"kind":"id","line":2127,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2127,"value":"[il1][as20][sf17][ef36]"},{"kind":"id","line":2127,"name":"denone"},{"kind":"literal","line":2127,"value":400}]},"endLine":2127},{"kind":"invoke","line":2128,"expression":{"kind":"call","line":2128,"target":{"kind":"id","line":2128,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2128,"value":"[na] "},{"kind":"id","line":2128,"name":"denone"},{"kind":"literal","line":2128,"value":50}]},"endLine":2128}],"endLine":2130}],"visibility":null,"endLine":2131},{"kind":"procedure","line":2135,"name":"checkbonusmultiplier","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2137: 'AddDebugText "CheckBonusMultiplier()"
{"kind":"if","line":2139,"branches":[{"condition":{"kind":"binary","line":2139,"op":"=","left":{"kind":"member","line":2139,"object":{"kind":"id","line":2139,"name":"lightmb"},"name":"state"},"right":{"kind":"id","line":2139,"name":"bulbblink"},"temporary":true},"body":[
       // VB 2140: ' Doc : normally, score 50000 to first trigger and 10000 to second
{"kind":"invoke","line":2141,"expression":{"kind":"call","line":2141,"target":{"kind":"id","line":2141,"name":"addscore"},"args":[{"kind":"literal","line":2141,"value":60000}]},"endLine":2141},{"kind":"invoke","line":2143,"expression":{"kind":"call","line":2143,"target":{"kind":"id","line":2143,"name":"awardbonusmultiplier"},"args":[]},"endLine":2143}]}],"otherwise":[],"endLine":2144}],"visibility":null,"endLine":2146},
 // VB 2150: ' Will increment the Bonus Multiplier to the next level

 // VB 2151: '
{"kind":"procedure","line":2152,"name":"awardbonusmultiplier","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2154: 'AddDebugText "AwardBonusMultiplier()"

   // VB 2156: ' If not at the maximum bonus level
{"kind":"if","line":2157,"branches":[{"condition":{"kind":"binary","line":2157,"op":"<","left":{"kind":"call","line":2157,"target":{"kind":"id","line":2157,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2157,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2157,"name":"max_multiplier"},"temporary":true},"body":[
       // VB 2159: ' Then set it the next next one and set the lights
{"kind":"assign","line":2160,"target":{"kind":"call","line":2160,"target":{"kind":"id","line":2160,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2160,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2160,"op":"+","left":{"kind":"call","line":2160,"target":{"kind":"id","line":2160,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2160,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2160,"value":1}},"objectAssignment":false,"endLine":2160},
       // VB 2162: ' Update lights
{"kind":"invoke","line":2163,"expression":{"kind":"call","line":2163,"target":{"kind":"id","line":2163,"name":"showbonusmultiplier"},"args":[]},"endLine":2163},
       // VB 2165: 'Play Sound
{"kind":"invoke","line":2166,"expression":{"kind":"call","line":2166,"target":{"kind":"id","line":2166,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2166,"value":"inter_multiplier_24"}]},"endLine":2166},
       // VB 2168: ' Show a message
{"kind":"invoke","line":2169,"expression":{"kind":"call","line":2169,"target":{"kind":"id","line":2169,"name":"huddmd_flush"},"args":[]},"endLine":2169},{"kind":"invoke","line":2170,"expression":{"kind":"call","line":2170,"target":{"kind":"id","line":2170,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2170,"value":" "},{"kind":"id","line":2170,"name":"denone"},{"kind":"literal","line":2170,"value":0}]},"endLine":2170},{"kind":"invoke","line":2171,"expression":{"kind":"call","line":2171,"target":{"kind":"id","line":2171,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2171,"value":"[f1][xc][y49]BONUS"},{"kind":"id","line":2171,"name":"descrolldown"},{"kind":"literal","line":2171,"value":0}]},"endLine":2171},{"kind":"invoke","line":2172,"expression":{"kind":"call","line":2172,"target":{"kind":"id","line":2172,"name":"huddmd_queue"},"args":[{"kind":"binary","line":2172,"op":"&","left":{"kind":"literal","line":2172,"value":"[f1][xc][y49]X"},"right":{"kind":"call","line":2172,"target":{"kind":"id","line":2172,"name":"cstr"},"args":[{"kind":"call","line":2172,"target":{"kind":"id","line":2172,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2172,"name":"icurrentplayer"}]}]}},{"kind":"id","line":2172,"name":"dewipein"},{"kind":"literal","line":2172,"value":1000}]},"endLine":2172},
       // VB 2174: ' reset light MB blinking If no more mb lit
{"kind":"if","line":2175,"branches":[{"condition":{"kind":"binary","line":2175,"op":"=","left":{"kind":"call","line":2175,"target":{"kind":"id","line":2175,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2175,"name":"icurrentplayer"}]},"right":{"kind":"call","line":2175,"target":{"kind":"id","line":2175,"name":"aibonusmultiplierlit"},"args":[{"kind":"id","line":2175,"name":"icurrentplayer"}]},"temporary":true},"body":[{"kind":"assign","line":2176,"target":{"kind":"member","line":2176,"object":{"kind":"id","line":2176,"name":"lightmb"},"name":"state"},"value":{"kind":"id","line":2176,"name":"bulboff"},"objectAssignment":false,"endLine":2176}]}],"otherwise":[],"endLine":2177}]}],"otherwise":[],"endLine":2179}],"visibility":null,"endLine":2180},
 // VB 2184: ' Set Bonus Multiplier lights

 // VB 2185: '
{"kind":"procedure","line":2186,"name":"showbonusmultiplier","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2188: 'AddDebugText "ShowBonusMultiplier()"

   // VB 2190: ' there is a bonus, turn on all the lights upto the current level
{"kind":"if","line":2191,"branches":[{"condition":{"kind":"binary","line":2191,"op":">=","left":{"kind":"call","line":2191,"target":{"kind":"id","line":2191,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2191,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2191,"value":2},"temporary":true},"body":[{"kind":"assign","line":2192,"target":{"kind":"member","line":2192,"object":{"kind":"id","line":2192,"name":"lightbonus2"},"name":"state"},"value":{"kind":"id","line":2192,"name":"bulbon"},"objectAssignment":false,"endLine":2192}]}],"otherwise":[{"kind":"assign","line":2194,"target":{"kind":"member","line":2194,"object":{"kind":"id","line":2194,"name":"lightbonus2"},"name":"state"},"value":{"kind":"id","line":2194,"name":"bulboff"},"objectAssignment":false,"endLine":2194}],"endLine":2195},{"kind":"if","line":2198,"branches":[{"condition":{"kind":"binary","line":2198,"op":">=","left":{"kind":"call","line":2198,"target":{"kind":"id","line":2198,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2198,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2198,"value":3},"temporary":true},"body":[{"kind":"assign","line":2199,"target":{"kind":"member","line":2199,"object":{"kind":"id","line":2199,"name":"lightbonus3"},"name":"state"},"value":{"kind":"id","line":2199,"name":"bulbon"},"objectAssignment":false,"endLine":2199}]}],"otherwise":[{"kind":"assign","line":2201,"target":{"kind":"member","line":2201,"object":{"kind":"id","line":2201,"name":"lightbonus3"},"name":"state"},"value":{"kind":"id","line":2201,"name":"bulboff"},"objectAssignment":false,"endLine":2201}],"endLine":2202},{"kind":"if","line":2204,"branches":[{"condition":{"kind":"binary","line":2204,"op":">=","left":{"kind":"call","line":2204,"target":{"kind":"id","line":2204,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2204,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2204,"value":4},"temporary":true},"body":[{"kind":"assign","line":2205,"target":{"kind":"member","line":2205,"object":{"kind":"id","line":2205,"name":"lightbonus4"},"name":"state"},"value":{"kind":"id","line":2205,"name":"bulbon"},"objectAssignment":false,"endLine":2205}]}],"otherwise":[{"kind":"assign","line":2207,"target":{"kind":"member","line":2207,"object":{"kind":"id","line":2207,"name":"lightbonus4"},"name":"state"},"value":{"kind":"id","line":2207,"name":"bulboff"},"objectAssignment":false,"endLine":2207}],"endLine":2208},{"kind":"if","line":2211,"branches":[{"condition":{"kind":"binary","line":2211,"op":">=","left":{"kind":"call","line":2211,"target":{"kind":"id","line":2211,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2211,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2211,"value":5},"temporary":true},"body":[{"kind":"assign","line":2212,"target":{"kind":"member","line":2212,"object":{"kind":"id","line":2212,"name":"lightbonus5"},"name":"state"},"value":{"kind":"id","line":2212,"name":"bulbon"},"objectAssignment":false,"endLine":2212}]}],"otherwise":[{"kind":"assign","line":2214,"target":{"kind":"member","line":2214,"object":{"kind":"id","line":2214,"name":"lightbonus5"},"name":"state"},"value":{"kind":"id","line":2214,"name":"bulboff"},"objectAssignment":false,"endLine":2214}],"endLine":2215},{"kind":"if","line":2217,"branches":[{"condition":{"kind":"binary","line":2217,"op":">=","left":{"kind":"call","line":2217,"target":{"kind":"id","line":2217,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2217,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2217,"value":6},"temporary":true},"body":[{"kind":"assign","line":2218,"target":{"kind":"member","line":2218,"object":{"kind":"id","line":2218,"name":"lightbonus6"},"name":"state"},"value":{"kind":"id","line":2218,"name":"bulbon"},"objectAssignment":false,"endLine":2218}]}],"otherwise":[{"kind":"assign","line":2220,"target":{"kind":"member","line":2220,"object":{"kind":"id","line":2220,"name":"lightbonus6"},"name":"state"},"value":{"kind":"id","line":2220,"name":"bulboff"},"objectAssignment":false,"endLine":2220}],"endLine":2221},{"kind":"if","line":2223,"branches":[{"condition":{"kind":"binary","line":2223,"op":">=","left":{"kind":"call","line":2223,"target":{"kind":"id","line":2223,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2223,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2223,"value":7},"temporary":true},"body":[{"kind":"assign","line":2224,"target":{"kind":"member","line":2224,"object":{"kind":"id","line":2224,"name":"lightbonus7"},"name":"state"},"value":{"kind":"id","line":2224,"name":"bulbon"},"objectAssignment":false,"endLine":2224}]}],"otherwise":[{"kind":"assign","line":2226,"target":{"kind":"member","line":2226,"object":{"kind":"id","line":2226,"name":"lightbonus7"},"name":"state"},"value":{"kind":"id","line":2226,"name":"bulboff"},"objectAssignment":false,"endLine":2226}],"endLine":2227},{"kind":"if","line":2229,"branches":[{"condition":{"kind":"binary","line":2229,"op":">=","left":{"kind":"call","line":2229,"target":{"kind":"id","line":2229,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2229,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2229,"value":8},"temporary":true},"body":[{"kind":"assign","line":2230,"target":{"kind":"member","line":2230,"object":{"kind":"id","line":2230,"name":"lightbonus8"},"name":"state"},"value":{"kind":"id","line":2230,"name":"bulbon"},"objectAssignment":false,"endLine":2230}]}],"otherwise":[{"kind":"assign","line":2232,"target":{"kind":"member","line":2232,"object":{"kind":"id","line":2232,"name":"lightbonus8"},"name":"state"},"value":{"kind":"id","line":2232,"name":"bulboff"},"objectAssignment":false,"endLine":2232}],"endLine":2233},{"kind":"if","line":2235,"branches":[{"condition":{"kind":"binary","line":2235,"op":">=","left":{"kind":"call","line":2235,"target":{"kind":"id","line":2235,"name":"aibonusmultiplier"},"args":[{"kind":"id","line":2235,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2235,"value":9},"temporary":true},"body":[{"kind":"assign","line":2236,"target":{"kind":"member","line":2236,"object":{"kind":"id","line":2236,"name":"lightbonus9"},"name":"state"},"value":{"kind":"id","line":2236,"name":"bulbon"},"objectAssignment":false,"endLine":2236}]}],"otherwise":[{"kind":"assign","line":2238,"target":{"kind":"member","line":2238,"object":{"kind":"id","line":2238,"name":"lightbonus9"},"name":"state"},"value":{"kind":"id","line":2238,"name":"bulboff"},"objectAssignment":false,"endLine":2238}],"endLine":2239}],"visibility":null,"endLine":2241},
 // VB 2245: ' ------------------------------------------------------------------------------------------------ 

 // VB 2246: ' Miles

 // VB 2247: ' ------------------------------------------------------------------------------------------------ 

 // VB 2249: ' Called to add a mile when goes in left or right ramp

 // VB 2250: '
{"kind":"procedure","line":2251,"name":"addmile","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2253: 'AddDebugText "AddMile()"

   // VB 2255: ' Add a mile
{"kind":"assign","line":2256,"target":{"kind":"call","line":2256,"target":{"kind":"id","line":2256,"name":"aimiles"},"args":[{"kind":"id","line":2256,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2256,"op":"+","left":{"kind":"call","line":2256,"target":{"kind":"id","line":2256,"name":"aimiles"},"args":[{"kind":"id","line":2256,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2256,"value":1}},"objectAssignment":false,"endLine":2256},
   // VB 2259: ' Check for miles awards
{"kind":"invoke","line":2260,"expression":{"kind":"call","line":2260,"target":{"kind":"id","line":2260,"name":"checkmiles"},"args":[]},"endLine":2260}],"visibility":null,"endLine":2262},
 // VB 2266: ' Check number of aiMiles for awards

 // VB 2267: '
{"kind":"procedure","line":2268,"name":"checkmiles","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"invoke","line":2270,"expression":{"kind":"call","line":2270,"target":{"kind":"id","line":2270,"name":"adddebugtext"},"args":[{"kind":"literal","line":2270,"value":"CheckMiles()"}]},"endLine":2270},{"kind":"if","line":2273,"branches":[{"condition":{"kind":"binary","line":2273,"op":"=","left":{"kind":"call","line":2273,"target":{"kind":"id","line":2273,"name":"aimiles"},"args":[{"kind":"id","line":2273,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2273,"value":10},"temporary":true},"body":[
       // VB 2274: ' Start offroad
{"kind":"invoke","line":2275,"expression":{"kind":"call","line":2275,"target":{"kind":"id","line":2275,"name":"startoffroad"},"args":[]},"endLine":2275}]}],"otherwise":[{"kind":"if","line":2279,"branches":[{"condition":{"kind":"binary","line":2279,"op":"=","left":{"kind":"call","line":2279,"target":{"kind":"id","line":2279,"name":"aimiles"},"args":[{"kind":"id","line":2279,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2279,"value":20},"temporary":true},"body":[
         // VB 2281: ' Lit extraball
{"kind":"assign","line":2282,"target":{"kind":"member","line":2282,"object":{"kind":"id","line":2282,"name":"lightextraball"},"name":"state"},"value":{"kind":"id","line":2282,"name":"bulbblink"},"objectAssignment":false,"endLine":2282},
         // VB 2284: ' Message
{"kind":"invoke","line":2285,"expression":{"kind":"call","line":2285,"target":{"kind":"id","line":2285,"name":"huddmd_flush"},"args":[]},"endLine":2285},{"kind":"invoke","line":2286,"expression":{"kind":"call","line":2286,"target":{"kind":"id","line":2286,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2286,"value":"[na][f1][xc][y49][bf]GET THE EXTRA BALL[/bf]"},{"kind":"id","line":2286,"name":"denone"},{"kind":"literal","line":2286,"value":1000}]},"endLine":2286},{"kind":"invoke","line":2287,"expression":{"kind":"call","line":2287,"target":{"kind":"id","line":2287,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2287,"value":" "},{"kind":"id","line":2287,"name":"descrollright"},{"kind":"literal","line":2287,"value":500}]},"endLine":2287}]}],"otherwise":[
       // VB 2291: ' Every 10 miles active jump or offroad
{"kind":"if","line":2292,"branches":[{"condition":{"kind":"binary","line":2292,"op":"=","left":{"kind":"binary","line":2292,"op":"mod","left":{"kind":"call","line":2292,"target":{"kind":"id","line":2292,"name":"aimiles"},"args":[{"kind":"id","line":2292,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2292,"value":10}},"right":{"kind":"literal","line":2292,"value":0},"temporary":true},"body":[{"kind":"dim","line":2294,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":2294},{"kind":"assign","line":2295,"target":{"kind":"id","line":2295,"name":"i"},"value":{"kind":"binary","line":2295,"op":"-","left":{"kind":"binary","line":2295,"op":"/","left":{"kind":"call","line":2295,"target":{"kind":"id","line":2295,"name":"aimiles"},"args":[{"kind":"id","line":2295,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2295,"value":10}},"right":{"kind":"literal","line":2295,"value":3}},"objectAssignment":false,"endLine":2295},{"kind":"if","line":2297,"branches":[{"condition":{"kind":"binary","line":2297,"op":"=","left":{"kind":"binary","line":2297,"op":"mod","left":{"kind":"id","line":2297,"name":"i"},"right":{"kind":"literal","line":2297,"value":2}},"right":{"kind":"literal","line":2297,"value":0},"temporary":true},"body":[
               // VB 2299: ' Lit jump
{"kind":"assign","line":2300,"target":{"kind":"member","line":2300,"object":{"kind":"id","line":2300,"name":"lightjump"},"name":"state"},"value":{"kind":"id","line":2300,"name":"bulbblink"},"objectAssignment":false,"endLine":2300},
               // VB 2302: ' Message
{"kind":"invoke","line":2303,"expression":{"kind":"call","line":2303,"target":{"kind":"id","line":2303,"name":"huddmd_flush"},"args":[]},"endLine":2303},{"kind":"invoke","line":2304,"expression":{"kind":"call","line":2304,"target":{"kind":"id","line":2304,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2304,"value":"[na][f1][xc][y49][bf]GO FOR THE JUMP[/bf]"},{"kind":"id","line":2304,"name":"denone"},{"kind":"literal","line":2304,"value":1000}]},"endLine":2304},{"kind":"invoke","line":2305,"expression":{"kind":"call","line":2305,"target":{"kind":"id","line":2305,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2305,"value":" "},{"kind":"id","line":2305,"name":"descrollright"},{"kind":"literal","line":2305,"value":500}]},"endLine":2305},
               // VB 2307: 'Music 
{"kind":"invoke","line":2308,"expression":{"kind":"call","line":2308,"target":{"kind":"id","line":2308,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2308,"value":"inter_go_jump_31"}]},"endLine":2308}]}],"otherwise":[
             // VB 2311: ' Start offroad
{"kind":"invoke","line":2312,"expression":{"kind":"call","line":2312,"target":{"kind":"id","line":2312,"name":"startoffroad"},"args":[]},"endLine":2312}],"endLine":2313}]}],"otherwise":[
         // VB 2317: ' Show message 		
{"kind":"invoke","line":2318,"expression":{"kind":"call","line":2318,"target":{"kind":"member","line":2318,"object":{"kind":"id","line":2318,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":2318},{"kind":"invoke","line":2319,"expression":{"kind":"call","line":2319,"target":{"kind":"id","line":2319,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2319,"value":"[na][f1][x0][y49] "},{"kind":"id","line":2319,"name":"denone"},{"kind":"literal","line":2319,"value":0}]},"endLine":2319},{"kind":"invoke","line":2320,"expression":{"kind":"call","line":2320,"target":{"kind":"id","line":2320,"name":"huddmd_queue"},"args":[{"kind":"binary","line":2320,"op":"&","left":{"kind":"binary","line":2320,"op":"&","left":{"kind":"literal","line":2320,"value":"[f1][xc][y49]"},"right":{"kind":"call","line":2320,"target":{"kind":"id","line":2320,"name":"aimiles"},"args":[{"kind":"id","line":2320,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":2320,"value":" MILES"}},{"kind":"id","line":2320,"name":"descrollleft"},{"kind":"literal","line":2320,"value":0}]},"endLine":2320},{"kind":"invoke","line":2321,"expression":{"kind":"call","line":2321,"target":{"kind":"id","line":2321,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2321,"value":"[f1][x0][y49]                        "},{"kind":"id","line":2321,"name":"descrollleft"},{"kind":"literal","line":2321,"value":0}]},"endLine":2321},
         // VB 2324: ' No award, show next award available			   
{"kind":"dim","line":2325,"declarations":[{"name":"milesmod","dimensions":null,"value":null}],"preserve":false,"endLine":2325},{"kind":"dim","line":2326,"declarations":[{"name":"msg","dimensions":null,"value":null}],"preserve":false,"endLine":2326},{"kind":"assign","line":2328,"target":{"kind":"id","line":2328,"name":"milesmod"},"value":{"kind":"binary","line":2328,"op":"/","left":{"kind":"binary","line":2328,"op":"-","left":{"kind":"binary","line":2328,"op":"+","left":{"kind":"call","line":2328,"target":{"kind":"id","line":2328,"name":"aimiles"},"args":[{"kind":"id","line":2328,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2328,"value":10}},"right":{"kind":"binary","line":2328,"op":"mod","left":{"kind":"call","line":2328,"target":{"kind":"id","line":2328,"name":"aimiles"},"args":[{"kind":"id","line":2328,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2328,"value":10}},"temporary":true},"right":{"kind":"literal","line":2328,"value":10}},"objectAssignment":false,"endLine":2328},{"kind":"if","line":2329,"branches":[{"condition":{"kind":"binary","line":2329,"op":"=","left":{"kind":"id","line":2329,"name":"milesmod"},"right":{"kind":"literal","line":2329,"value":1}},"body":[{"kind":"assign","line":2330,"target":{"kind":"id","line":2330,"name":"msg"},"value":{"kind":"literal","line":2330,"value":"10 LITES OFF ROAD"},"objectAssignment":false,"endLine":2330}]},{"condition":{"kind":"binary","line":2331,"op":"=","left":{"kind":"id","line":2331,"name":"milesmod"},"right":{"kind":"literal","line":2331,"value":2}},"body":[{"kind":"assign","line":2332,"target":{"kind":"id","line":2332,"name":"msg"},"value":{"kind":"literal","line":2332,"value":"20 LITES EXTRA BALL"},"objectAssignment":false,"endLine":2332}]},{"condition":{"kind":"binary","line":2333,"op":"=","left":{"kind":"binary","line":2333,"op":"mod","left":{"kind":"id","line":2333,"name":"milesmod"},"right":{"kind":"literal","line":2333,"value":2}},"right":{"kind":"literal","line":2333,"value":0}},"body":[{"kind":"assign","line":2334,"target":{"kind":"id","line":2334,"name":"msg"},"value":{"kind":"binary","line":2334,"op":"&","left":{"kind":"call","line":2334,"target":{"kind":"id","line":2334,"name":"cstr"},"args":[{"kind":"id","line":2334,"name":"milesmod"}]},"right":{"kind":"literal","line":2334,"value":"0 LITES OFF ROAD"}},"objectAssignment":false,"endLine":2334}]}],"otherwise":[{"kind":"assign","line":2336,"target":{"kind":"id","line":2336,"name":"msg"},"value":{"kind":"binary","line":2336,"op":"&","left":{"kind":"call","line":2336,"target":{"kind":"id","line":2336,"name":"cstr"},"args":[{"kind":"id","line":2336,"name":"milesmod"}]},"right":{"kind":"literal","line":2336,"value":"0 LITES THE JUMP"}},"objectAssignment":false,"endLine":2336}],"endLine":2337},{"kind":"invoke","line":2340,"expression":{"kind":"call","line":2340,"target":{"kind":"id","line":2340,"name":"huddmd_queue"},"args":[{"kind":"binary","line":2340,"op":"&","left":{"kind":"binary","line":2340,"op":"&","left":{"kind":"literal","line":2340,"value":"[f1][xc][y49][b]"},"right":{"kind":"id","line":2340,"name":"msg"}},"right":{"kind":"literal","line":2340,"value":"[/b]"}},{"kind":"id","line":2340,"name":"denone"},{"kind":"literal","line":2340,"value":1500}]},"endLine":2340},{"kind":"invoke","line":2341,"expression":{"kind":"call","line":2341,"target":{"kind":"id","line":2341,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2341,"value":" "},{"kind":"id","line":2341,"name":"denone"},{"kind":"literal","line":2341,"value":500}]},"endLine":2341}],"endLine":2342}],"endLine":2344}],"endLine":2346}],"visibility":null,"endLine":2347},
 // VB 2351: ' ------------------------------------------------------------------------------------------------ 

 // VB 2352: ' Gears

 // VB 2353: ' ------------------------------------------------------------------------------------------------ 

 // VB 2355: ' Check If B-U-R lights are all lit

 // VB 2356: '
{"kind":"procedure","line":2357,"name":"checkburninlights1","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2359: 'AddDebugText "CheckBurninLights1()"
{"kind":"if","line":2361,"branches":[{"condition":{"kind":"binary","line":2361,"op":"and","left":{"kind":"binary","line":2361,"op":"and","left":{"kind":"binary","line":2361,"op":"=","left":{"kind":"member","line":2361,"object":{"kind":"id","line":2361,"name":"lightburnin1"},"name":"state"},"right":{"kind":"id","line":2361,"name":"bulbon"},"temporary":true},"right":{"kind":"binary","line":2361,"op":"=","left":{"kind":"member","line":2361,"object":{"kind":"id","line":2361,"name":"lightburnin2"},"name":"state"},"right":{"kind":"id","line":2361,"name":"bulbon"},"temporary":true}},"right":{"kind":"binary","line":2361,"op":"=","left":{"kind":"member","line":2361,"object":{"kind":"id","line":2361,"name":"lightburnin3"},"name":"state"},"right":{"kind":"id","line":2361,"name":"bulbon"},"temporary":true},"temporary":true},"body":[
       // VB 2363: ' Scoring
{"kind":"invoke","line":2364,"expression":{"kind":"call","line":2364,"target":{"kind":"id","line":2364,"name":"addscore"},"args":[{"kind":"literal","line":2364,"value":250000}]},"endLine":2364},{"kind":"if","line":2366,"branches":[{"condition":{"kind":"binary","line":2366,"op":"=","left":{"kind":"call","line":2366,"target":{"kind":"id","line":2366,"name":"abgearsa"},"args":[{"kind":"id","line":2366,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2366,"name":"false"},"temporary":true},"body":[
           // VB 2367: ' Light A in GEAR            
{"kind":"assign","line":2368,"target":{"kind":"call","line":2368,"target":{"kind":"id","line":2368,"name":"abgearsa"},"args":[{"kind":"id","line":2368,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2368,"name":"true"},"objectAssignment":false,"endLine":2368},
           // VB 2370: ' Update lights
{"kind":"invoke","line":2371,"expression":{"kind":"call","line":2371,"target":{"kind":"id","line":2371,"name":"showgearsletters"},"args":[]},"endLine":2371},
           // VB 2373: ' Check G-E-A-R letters
{"kind":"invoke","line":2374,"expression":{"kind":"call","line":2374,"target":{"kind":"id","line":2374,"name":"checkgear"},"args":[]},"endLine":2374}]}],"otherwise":[],"endLine":2375},
       // VB 2377: ' Reset B-U-R light
{"kind":"invoke","line":2378,"expression":{"kind":"call","line":2378,"target":{"kind":"member","line":2378,"object":{"kind":"id","line":2378,"name":"lightburnin1"},"name":"flashforms"},"args":[{"kind":"literal","line":2378,"value":600},{"kind":"literal","line":2378,"value":75},{"kind":"id","line":2378,"name":"bulboff"}]},"endLine":2378},{"kind":"invoke","line":2379,"expression":{"kind":"call","line":2379,"target":{"kind":"member","line":2379,"object":{"kind":"id","line":2379,"name":"lightburnin2"},"name":"flashforms"},"args":[{"kind":"literal","line":2379,"value":600},{"kind":"literal","line":2379,"value":75},{"kind":"id","line":2379,"name":"bulboff"}]},"endLine":2379},{"kind":"invoke","line":2380,"expression":{"kind":"call","line":2380,"target":{"kind":"member","line":2380,"object":{"kind":"id","line":2380,"name":"lightburnin3"},"name":"flashforms"},"args":[{"kind":"literal","line":2380,"value":600},{"kind":"literal","line":2380,"value":75},{"kind":"id","line":2380,"name":"bulboff"}]},"endLine":2380}]}],"otherwise":[],"endLine":2382}],"visibility":null,"endLine":2384},
 // VB 2388: ' Check If N-I-N' lights are all lit

 // VB 2389: '
{"kind":"procedure","line":2390,"name":"checkburninlights2","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2392: 'AddDebugText "CheckBurninLights2()"
{"kind":"if","line":2394,"branches":[{"condition":{"kind":"binary","line":2394,"op":"and","left":{"kind":"binary","line":2394,"op":"and","left":{"kind":"binary","line":2394,"op":"=","left":{"kind":"member","line":2394,"object":{"kind":"id","line":2394,"name":"lightburnin4"},"name":"state"},"right":{"kind":"id","line":2394,"name":"bulbon"},"temporary":true},"right":{"kind":"binary","line":2394,"op":"=","left":{"kind":"member","line":2394,"object":{"kind":"id","line":2394,"name":"lightburnin5"},"name":"state"},"right":{"kind":"id","line":2394,"name":"bulbon"},"temporary":true}},"right":{"kind":"binary","line":2394,"op":"=","left":{"kind":"member","line":2394,"object":{"kind":"id","line":2394,"name":"lightburnin6"},"name":"state"},"right":{"kind":"id","line":2394,"name":"bulbon"},"temporary":true},"temporary":true},"body":[
       // VB 2396: ' Scoring
{"kind":"invoke","line":2397,"expression":{"kind":"call","line":2397,"target":{"kind":"id","line":2397,"name":"addscore"},"args":[{"kind":"literal","line":2397,"value":250000}]},"endLine":2397},{"kind":"if","line":2400,"branches":[{"condition":{"kind":"binary","line":2400,"op":"=","left":{"kind":"call","line":2400,"target":{"kind":"id","line":2400,"name":"abgearsr"},"args":[{"kind":"id","line":2400,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2400,"name":"false"},"temporary":true},"body":[
           // VB 2402: ' Light R in GEAR
{"kind":"assign","line":2403,"target":{"kind":"call","line":2403,"target":{"kind":"id","line":2403,"name":"abgearsr"},"args":[{"kind":"id","line":2403,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2403,"name":"true"},"objectAssignment":false,"endLine":2403},
           // VB 2405: ' Update lights
{"kind":"invoke","line":2406,"expression":{"kind":"call","line":2406,"target":{"kind":"id","line":2406,"name":"showgearsletters"},"args":[]},"endLine":2406},
           // VB 2408: ' Check G-E-A-R letters
{"kind":"invoke","line":2409,"expression":{"kind":"call","line":2409,"target":{"kind":"id","line":2409,"name":"checkgear"},"args":[]},"endLine":2409}]}],"otherwise":[],"endLine":2411},
       // VB 2413: ' Reset N-I-N' light
{"kind":"invoke","line":2414,"expression":{"kind":"call","line":2414,"target":{"kind":"member","line":2414,"object":{"kind":"id","line":2414,"name":"lightburnin4"},"name":"flashforms"},"args":[{"kind":"literal","line":2414,"value":600},{"kind":"literal","line":2414,"value":75},{"kind":"id","line":2414,"name":"bulboff"}]},"endLine":2414},{"kind":"invoke","line":2415,"expression":{"kind":"call","line":2415,"target":{"kind":"member","line":2415,"object":{"kind":"id","line":2415,"name":"lightburnin5"},"name":"flashforms"},"args":[{"kind":"literal","line":2415,"value":600},{"kind":"literal","line":2415,"value":75},{"kind":"id","line":2415,"name":"bulboff"}]},"endLine":2415},{"kind":"invoke","line":2416,"expression":{"kind":"call","line":2416,"target":{"kind":"member","line":2416,"object":{"kind":"id","line":2416,"name":"lightburnin6"},"name":"flashforms"},"args":[{"kind":"literal","line":2416,"value":600},{"kind":"literal","line":2416,"value":75},{"kind":"id","line":2416,"name":"bulboff"}]},"endLine":2416}]}],"otherwise":[],"endLine":2418}],"visibility":null,"endLine":2420},
 // VB 2424: ' Check If G-E-A-R lights are all lit

 // VB 2425: '
{"kind":"procedure","line":2426,"name":"checkgear","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2428: 'AddDebugText "CheckGear()"
{"kind":"dim","line":2430,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":2430},{"kind":"if","line":2432,"branches":[{"condition":{"kind":"binary","line":2432,"op":"and","left":{"kind":"binary","line":2432,"op":"and","left":{"kind":"binary","line":2432,"op":"and","left":{"kind":"binary","line":2432,"op":"=","left":{"kind":"call","line":2432,"target":{"kind":"id","line":2432,"name":"abgearsg"},"args":[{"kind":"id","line":2432,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2432,"name":"true"},"temporary":true},"right":{"kind":"binary","line":2432,"op":"=","left":{"kind":"call","line":2432,"target":{"kind":"id","line":2432,"name":"abgearse"},"args":[{"kind":"id","line":2432,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2432,"name":"true"},"temporary":true}},"right":{"kind":"binary","line":2432,"op":"=","left":{"kind":"call","line":2432,"target":{"kind":"id","line":2432,"name":"abgearsa"},"args":[{"kind":"id","line":2432,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2432,"name":"true"},"temporary":true}},"right":{"kind":"binary","line":2432,"op":"=","left":{"kind":"call","line":2432,"target":{"kind":"id","line":2432,"name":"abgearsr"},"args":[{"kind":"id","line":2432,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2432,"name":"true"},"temporary":true},"temporary":true},"body":[{"kind":"if","line":2436,"branches":[{"condition":{"kind":"binary","line":2436,"op":"<","left":{"kind":"call","line":2436,"target":{"kind":"id","line":2436,"name":"aigears"},"args":[{"kind":"id","line":2436,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2436,"value":6},"temporary":true},"body":[
           // VB 2438: ' Award 500000
{"kind":"invoke","line":2439,"expression":{"kind":"call","line":2439,"target":{"kind":"id","line":2439,"name":"addscore"},"args":[{"kind":"literal","line":2439,"value":500000}]},"endLine":2439},
           // VB 2441: ' Animation
{"kind":"invoke","line":2442,"expression":{"kind":"call","line":2442,"target":{"kind":"id","line":2442,"name":"huddmd_flush"},"args":[]},"endLine":2442},{"kind":"for","line":2445,"name":"i","each":false,"collection":null,"from":{"kind":"literal","line":2445,"value":1},"to":{"kind":"literal","line":2445,"value":10},"step":null,"body":[{"kind":"invoke","line":2446,"expression":{"kind":"call","line":2446,"target":{"kind":"id","line":2446,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2446,"value":"[f4][xc][y48]AB234567"},{"kind":"id","line":2446,"name":"denone"},{"kind":"literal","line":2446,"value":40}]},"endLine":2446},{"kind":"invoke","line":2447,"expression":{"kind":"call","line":2447,"target":{"kind":"id","line":2447,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2447,"value":"[f4][xc][y48]01CD4567"},{"kind":"id","line":2447,"name":"denone"},{"kind":"literal","line":2447,"value":40}]},"endLine":2447},{"kind":"invoke","line":2448,"expression":{"kind":"call","line":2448,"target":{"kind":"id","line":2448,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2448,"value":"[f4][xc][y48]0123EF67"},{"kind":"id","line":2448,"name":"denone"},{"kind":"literal","line":2448,"value":40}]},"endLine":2448},{"kind":"invoke","line":2449,"expression":{"kind":"call","line":2449,"target":{"kind":"id","line":2449,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2449,"value":"[f4][xc][y48]012345GH"},{"kind":"id","line":2449,"name":"denone"},{"kind":"literal","line":2449,"value":40}]},"endLine":2449}],"endLine":2450},
           // VB 2452: 'Play Sound
{"kind":"invoke","line":2453,"expression":{"kind":"call","line":2453,"target":{"kind":"id","line":2453,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2453,"value":"inter_add_gear_28"}]},"endLine":2453},
           // VB 2455: ' Light next gear
{"kind":"assign","line":2456,"target":{"kind":"call","line":2456,"target":{"kind":"id","line":2456,"name":"aigears"},"args":[{"kind":"id","line":2456,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2456,"op":"+","left":{"kind":"call","line":2456,"target":{"kind":"id","line":2456,"name":"aigears"},"args":[{"kind":"id","line":2456,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2456,"value":1}},"objectAssignment":false,"endLine":2456},
           // VB 2458: ' Reset G-E-A-R letters
{"kind":"assign","line":2459,"target":{"kind":"call","line":2459,"target":{"kind":"id","line":2459,"name":"abgearsg"},"args":[{"kind":"id","line":2459,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2459,"name":"false"},"objectAssignment":false,"endLine":2459},{"kind":"assign","line":2460,"target":{"kind":"call","line":2460,"target":{"kind":"id","line":2460,"name":"abgearse"},"args":[{"kind":"id","line":2460,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2460,"name":"false"},"objectAssignment":false,"endLine":2460},{"kind":"assign","line":2461,"target":{"kind":"call","line":2461,"target":{"kind":"id","line":2461,"name":"abgearsa"},"args":[{"kind":"id","line":2461,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2461,"name":"false"},"objectAssignment":false,"endLine":2461},{"kind":"assign","line":2462,"target":{"kind":"call","line":2462,"target":{"kind":"id","line":2462,"name":"abgearsr"},"args":[{"kind":"id","line":2462,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2462,"name":"false"},"objectAssignment":false,"endLine":2462},
           // VB 2464: ' light 2 next places
{"kind":"assign","line":2465,"target":{"kind":"call","line":2465,"target":{"kind":"id","line":2465,"name":"aiplaceslit"},"args":[{"kind":"id","line":2465,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2465,"op":"-","left":{"kind":"call","line":2465,"target":{"kind":"id","line":2465,"name":"aiplaceslit"},"args":[{"kind":"id","line":2465,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2465,"value":2}},"objectAssignment":false,"endLine":2465},
           // VB 2467: ' Update lights
{"kind":"invoke","line":2468,"expression":{"kind":"call","line":2468,"target":{"kind":"id","line":2468,"name":"showgearsletters"},"args":[]},"endLine":2468},{"kind":"invoke","line":2469,"expression":{"kind":"call","line":2469,"target":{"kind":"id","line":2469,"name":"showgears"},"args":[]},"endLine":2469},{"kind":"invoke","line":2470,"expression":{"kind":"call","line":2470,"target":{"kind":"id","line":2470,"name":"showplaces"},"args":[]},"endLine":2470},
           // VB 2472: ' Make GEAR lights flash
{"kind":"invoke","line":2473,"expression":{"kind":"call","line":2473,"target":{"kind":"member","line":2473,"object":{"kind":"id","line":2473,"name":"lightgearg"},"name":"flashforms"},"args":[{"kind":"literal","line":2473,"value":600},{"kind":"literal","line":2473,"value":75},{"kind":"id","line":2473,"name":"bulboff"}]},"endLine":2473},{"kind":"invoke","line":2474,"expression":{"kind":"call","line":2474,"target":{"kind":"member","line":2474,"object":{"kind":"id","line":2474,"name":"lightgeare"},"name":"flashforms"},"args":[{"kind":"literal","line":2474,"value":600},{"kind":"literal","line":2474,"value":75},{"kind":"id","line":2474,"name":"bulboff"}]},"endLine":2474},{"kind":"invoke","line":2475,"expression":{"kind":"call","line":2475,"target":{"kind":"member","line":2475,"object":{"kind":"id","line":2475,"name":"lightgeara"},"name":"flashforms"},"args":[{"kind":"literal","line":2475,"value":600},{"kind":"literal","line":2475,"value":75},{"kind":"id","line":2475,"name":"bulboff"}]},"endLine":2475},{"kind":"invoke","line":2476,"expression":{"kind":"call","line":2476,"target":{"kind":"member","line":2476,"object":{"kind":"id","line":2476,"name":"lightgearr"},"name":"flashforms"},"args":[{"kind":"literal","line":2476,"value":600},{"kind":"literal","line":2476,"value":75},{"kind":"id","line":2476,"name":"bulboff"}]},"endLine":2476},
           // VB 2479: ' Reaching 6th gear lit hold bonus
{"kind":"if","line":2480,"branches":[{"condition":{"kind":"binary","line":2480,"op":"=","left":{"kind":"call","line":2480,"target":{"kind":"id","line":2480,"name":"aigears"},"args":[{"kind":"id","line":2480,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2480,"value":6},"temporary":true},"body":[{"kind":"assign","line":2481,"target":{"kind":"member","line":2481,"object":{"kind":"id","line":2481,"name":"lighthb"},"name":"state"},"value":{"kind":"id","line":2481,"name":"bulbblink"},"objectAssignment":false,"endLine":2481}]}],"otherwise":[],"endLine":2484}]}],"otherwise":[],"endLine":2487}]}],"otherwise":[],"endLine":2488}],"visibility":null,"endLine":2489},
 // VB 2483: ' TODO : reset to gears 0

 // VB 2493: ' Set G-E-A-R lights

 // VB 2494: '
{"kind":"procedure","line":2495,"name":"showgearsletters","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2497: 'AddDebugText "ShowGearsLetters()"
{"kind":"if","line":2499,"branches":[{"condition":{"kind":"binary","line":2499,"op":"=","left":{"kind":"call","line":2499,"target":{"kind":"id","line":2499,"name":"abgearsg"},"args":[{"kind":"id","line":2499,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2499,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":2500,"target":{"kind":"member","line":2500,"object":{"kind":"id","line":2500,"name":"lightgearg"},"name":"state"},"value":{"kind":"id","line":2500,"name":"bulbon"},"objectAssignment":false,"endLine":2500}]}],"otherwise":[{"kind":"assign","line":2502,"target":{"kind":"member","line":2502,"object":{"kind":"id","line":2502,"name":"lightgearg"},"name":"state"},"value":{"kind":"id","line":2502,"name":"bulboff"},"objectAssignment":false,"endLine":2502}],"endLine":2503},{"kind":"if","line":2504,"branches":[{"condition":{"kind":"binary","line":2504,"op":"=","left":{"kind":"call","line":2504,"target":{"kind":"id","line":2504,"name":"abgearse"},"args":[{"kind":"id","line":2504,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2504,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":2505,"target":{"kind":"member","line":2505,"object":{"kind":"id","line":2505,"name":"lightgeare"},"name":"state"},"value":{"kind":"id","line":2505,"name":"bulbon"},"objectAssignment":false,"endLine":2505}]}],"otherwise":[{"kind":"assign","line":2507,"target":{"kind":"member","line":2507,"object":{"kind":"id","line":2507,"name":"lightgeare"},"name":"state"},"value":{"kind":"id","line":2507,"name":"bulboff"},"objectAssignment":false,"endLine":2507}],"endLine":2508},{"kind":"if","line":2509,"branches":[{"condition":{"kind":"binary","line":2509,"op":"=","left":{"kind":"call","line":2509,"target":{"kind":"id","line":2509,"name":"abgearsa"},"args":[{"kind":"id","line":2509,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2509,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":2510,"target":{"kind":"member","line":2510,"object":{"kind":"id","line":2510,"name":"lightgeara"},"name":"state"},"value":{"kind":"id","line":2510,"name":"bulbon"},"objectAssignment":false,"endLine":2510}]}],"otherwise":[{"kind":"assign","line":2512,"target":{"kind":"member","line":2512,"object":{"kind":"id","line":2512,"name":"lightgeara"},"name":"state"},"value":{"kind":"id","line":2512,"name":"bulboff"},"objectAssignment":false,"endLine":2512}],"endLine":2513},{"kind":"if","line":2514,"branches":[{"condition":{"kind":"binary","line":2514,"op":"=","left":{"kind":"call","line":2514,"target":{"kind":"id","line":2514,"name":"abgearsr"},"args":[{"kind":"id","line":2514,"name":"icurrentplayer"}]},"right":{"kind":"id","line":2514,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":2515,"target":{"kind":"member","line":2515,"object":{"kind":"id","line":2515,"name":"lightgearr"},"name":"state"},"value":{"kind":"id","line":2515,"name":"bulbon"},"objectAssignment":false,"endLine":2515}]}],"otherwise":[{"kind":"assign","line":2517,"target":{"kind":"member","line":2517,"object":{"kind":"id","line":2517,"name":"lightgearr"},"name":"state"},"value":{"kind":"id","line":2517,"name":"bulboff"},"objectAssignment":false,"endLine":2517}],"endLine":2518}],"visibility":null,"endLine":2519},
 // VB 2523: ' Set Gear number lights

 // VB 2524: '
{"kind":"procedure","line":2525,"name":"showgears","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2527: 'AddDebugText "ShowGears()"
{"kind":"if","line":2529,"branches":[{"condition":{"kind":"binary","line":2529,"op":">=","left":{"kind":"call","line":2529,"target":{"kind":"id","line":2529,"name":"aigears"},"args":[{"kind":"id","line":2529,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2529,"value":1},"temporary":true},"body":[{"kind":"assign","line":2530,"target":{"kind":"member","line":2530,"object":{"kind":"id","line":2530,"name":"lightgearn1"},"name":"state"},"value":{"kind":"id","line":2530,"name":"bulbon"},"objectAssignment":false,"endLine":2530}]}],"otherwise":[{"kind":"assign","line":2532,"target":{"kind":"member","line":2532,"object":{"kind":"id","line":2532,"name":"lightgearn1"},"name":"state"},"value":{"kind":"id","line":2532,"name":"bulboff"},"objectAssignment":false,"endLine":2532}],"endLine":2533},{"kind":"if","line":2534,"branches":[{"condition":{"kind":"binary","line":2534,"op":">=","left":{"kind":"call","line":2534,"target":{"kind":"id","line":2534,"name":"aigears"},"args":[{"kind":"id","line":2534,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2534,"value":2},"temporary":true},"body":[{"kind":"assign","line":2535,"target":{"kind":"member","line":2535,"object":{"kind":"id","line":2535,"name":"lightgearn2"},"name":"state"},"value":{"kind":"id","line":2535,"name":"bulbon"},"objectAssignment":false,"endLine":2535}]}],"otherwise":[{"kind":"assign","line":2537,"target":{"kind":"member","line":2537,"object":{"kind":"id","line":2537,"name":"lightgearn2"},"name":"state"},"value":{"kind":"id","line":2537,"name":"bulboff"},"objectAssignment":false,"endLine":2537}],"endLine":2538},{"kind":"if","line":2539,"branches":[{"condition":{"kind":"binary","line":2539,"op":">=","left":{"kind":"call","line":2539,"target":{"kind":"id","line":2539,"name":"aigears"},"args":[{"kind":"id","line":2539,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2539,"value":3},"temporary":true},"body":[{"kind":"assign","line":2540,"target":{"kind":"member","line":2540,"object":{"kind":"id","line":2540,"name":"lightgearn3"},"name":"state"},"value":{"kind":"id","line":2540,"name":"bulbon"},"objectAssignment":false,"endLine":2540}]}],"otherwise":[{"kind":"assign","line":2542,"target":{"kind":"member","line":2542,"object":{"kind":"id","line":2542,"name":"lightgearn3"},"name":"state"},"value":{"kind":"id","line":2542,"name":"bulboff"},"objectAssignment":false,"endLine":2542}],"endLine":2543},{"kind":"if","line":2544,"branches":[{"condition":{"kind":"binary","line":2544,"op":">=","left":{"kind":"call","line":2544,"target":{"kind":"id","line":2544,"name":"aigears"},"args":[{"kind":"id","line":2544,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2544,"value":4},"temporary":true},"body":[{"kind":"assign","line":2545,"target":{"kind":"member","line":2545,"object":{"kind":"id","line":2545,"name":"lightgearn4"},"name":"state"},"value":{"kind":"id","line":2545,"name":"bulbon"},"objectAssignment":false,"endLine":2545}]}],"otherwise":[{"kind":"assign","line":2547,"target":{"kind":"member","line":2547,"object":{"kind":"id","line":2547,"name":"lightgearn4"},"name":"state"},"value":{"kind":"id","line":2547,"name":"bulboff"},"objectAssignment":false,"endLine":2547}],"endLine":2548},{"kind":"if","line":2549,"branches":[{"condition":{"kind":"binary","line":2549,"op":">=","left":{"kind":"call","line":2549,"target":{"kind":"id","line":2549,"name":"aigears"},"args":[{"kind":"id","line":2549,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2549,"value":5},"temporary":true},"body":[{"kind":"assign","line":2550,"target":{"kind":"member","line":2550,"object":{"kind":"id","line":2550,"name":"lightgearn5"},"name":"state"},"value":{"kind":"id","line":2550,"name":"bulbon"},"objectAssignment":false,"endLine":2550}]}],"otherwise":[{"kind":"assign","line":2552,"target":{"kind":"member","line":2552,"object":{"kind":"id","line":2552,"name":"lightgearn5"},"name":"state"},"value":{"kind":"id","line":2552,"name":"bulboff"},"objectAssignment":false,"endLine":2552}],"endLine":2553},{"kind":"if","line":2554,"branches":[{"condition":{"kind":"binary","line":2554,"op":">=","left":{"kind":"call","line":2554,"target":{"kind":"id","line":2554,"name":"aigears"},"args":[{"kind":"id","line":2554,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2554,"value":6},"temporary":true},"body":[{"kind":"assign","line":2555,"target":{"kind":"member","line":2555,"object":{"kind":"id","line":2555,"name":"lightgearn6"},"name":"state"},"value":{"kind":"id","line":2555,"name":"bulbon"},"objectAssignment":false,"endLine":2555}]}],"otherwise":[{"kind":"assign","line":2557,"target":{"kind":"member","line":2557,"object":{"kind":"id","line":2557,"name":"lightgearn6"},"name":"state"},"value":{"kind":"id","line":2557,"name":"bulboff"},"objectAssignment":false,"endLine":2557}],"endLine":2558}],"visibility":null,"endLine":2560},
 // VB 2564: ' ------------------------------------------------------------------------------------------------ 

 // VB 2565: ' Places

 // VB 2566: ' ------------------------------------------------------------------------------------------------ 

 // VB 2568: ' Call when we do combo left/right ramp within 10 seconds

 // VB 2569: '
{"kind":"procedure","line":2570,"name":"overtake","procedureKind":"function","mode":null,"params":[],"body":[{"kind":"dim","line":2572,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":2572},{"kind":"assign","line":2573,"target":{"kind":"id","line":2573,"name":"delay"},"value":{"kind":"literal","line":2573,"value":0},"objectAssignment":false,"endLine":2573},
   // VB 2575: 'AddDebugText "Overtake()"

   // VB 2577: ' A real overtake ?	
{"kind":"if","line":2578,"branches":[{"condition":{"kind":"binary","line":2578,"op":">","left":{"kind":"call","line":2578,"target":{"kind":"id","line":2578,"name":"aiplaces"},"args":[{"kind":"id","line":2578,"name":"icurrentplayer"}]},"right":{"kind":"call","line":2578,"target":{"kind":"id","line":2578,"name":"aiplaceslit"},"args":[{"kind":"id","line":2578,"name":"icurrentplayer"}]},"temporary":true},"body":[
       // VB 2580: ' Score 1M      
{"kind":"invoke","line":2581,"expression":{"kind":"call","line":2581,"target":{"kind":"id","line":2581,"name":"addscore"},"args":[{"kind":"literal","line":2581,"value":1000000}]},"endLine":2581},
       // VB 2583: ' Show message
{"kind":"invoke","line":2584,"expression":{"kind":"call","line":2584,"target":{"kind":"id","line":2584,"name":"huddmd_flush"},"args":[]},"endLine":2584},{"kind":"invoke","line":2585,"expression":{"kind":"call","line":2585,"target":{"kind":"id","line":2585,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2585,"value":"[il2][as60][sf1][ef23]"},{"kind":"id","line":2585,"name":"denone"},{"kind":"literal","line":2585,"value":1380}]},"endLine":2585},{"kind":"invoke","line":2586,"expression":{"kind":"call","line":2586,"target":{"kind":"id","line":2586,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2586,"value":"[il2][sf24][ef27][rf24]"},{"kind":"id","line":2586,"name":"denone"},{"kind":"literal","line":2586,"value":0}]},"endLine":2586},{"kind":"invoke","line":2587,"expression":{"kind":"call","line":2587,"target":{"kind":"id","line":2587,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2587,"value":"[f1][xc][y49]O V E R T A K E"},{"kind":"id","line":2587,"name":"dewipeleft"},{"kind":"literal","line":2587,"value":0}]},"endLine":2587},{"kind":"invoke","line":2588,"expression":{"kind":"call","line":2588,"target":{"kind":"id","line":2588,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2588,"value":"[f1][xc][y49][b]O V E R T A K E[/b]"},{"kind":"id","line":2588,"name":"denone"},{"kind":"literal","line":2588,"value":1300}]},"endLine":2588},{"kind":"invoke","line":2589,"expression":{"kind":"call","line":2589,"target":{"kind":"id","line":2589,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2589,"value":"[f1][xc][y49] "},{"kind":"id","line":2589,"name":"dewiperight"},{"kind":"literal","line":2589,"value":300}]},"endLine":2589},{"kind":"invoke","line":2590,"expression":{"kind":"call","line":2590,"target":{"kind":"id","line":2590,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2590,"value":"[na] "},{"kind":"id","line":2590,"name":"denone"},{"kind":"literal","line":2590,"value":50}]},"endLine":2590},
       // VB 2592: ' Increase places
{"kind":"assign","line":2593,"target":{"kind":"call","line":2593,"target":{"kind":"id","line":2593,"name":"aiplaces"},"args":[{"kind":"id","line":2593,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2593,"op":"-","left":{"kind":"call","line":2593,"target":{"kind":"id","line":2593,"name":"aiplaces"},"args":[{"kind":"id","line":2593,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2593,"value":1}},"objectAssignment":false,"endLine":2593},
       // VB 2596: ' Music
{"kind":"if","line":2597,"branches":[{"condition":{"kind":"binary","line":2597,"op":"=","left":{"kind":"call","line":2597,"target":{"kind":"id","line":2597,"name":"aiplaces"},"args":[{"kind":"id","line":2597,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2597,"value":1},"temporary":true},"body":[{"kind":"invoke","line":2598,"expression":{"kind":"call","line":2598,"target":{"kind":"id","line":2598,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2598,"value":"inter_1st_place_44"}]},"endLine":2598}]}],"otherwise":[{"kind":"invoke","line":2600,"expression":{"kind":"call","line":2600,"target":{"kind":"id","line":2600,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2600,"value":"inter_overtake_36"}]},"endLine":2600}],"endLine":2601},
       // VB 2604: ' Lit increase Speed
{"kind":"if","line":2605,"branches":[{"condition":{"kind":"binary","line":2605,"op":"<","left":{"kind":"call","line":2605,"target":{"kind":"id","line":2605,"name":"aispeedslit"},"args":[{"kind":"id","line":2605,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2605,"value":12},"temporary":true},"body":[{"kind":"assign","line":2606,"target":{"kind":"call","line":2606,"target":{"kind":"id","line":2606,"name":"aispeedslit"},"args":[{"kind":"id","line":2606,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2606,"op":"+","left":{"kind":"call","line":2606,"target":{"kind":"id","line":2606,"name":"aispeedslit"},"args":[{"kind":"id","line":2606,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2606,"value":1}},"objectAssignment":false,"endLine":2606},{"kind":"invoke","line":2607,"expression":{"kind":"call","line":2607,"target":{"kind":"id","line":2607,"name":"showspeeds"},"args":[]},"endLine":2607}]}],"otherwise":[],"endLine":2608},
       // VB 2610: ' Lit places
{"kind":"invoke","line":2611,"expression":{"kind":"call","line":2611,"target":{"kind":"id","line":2611,"name":"showplaces"},"args":[]},"endLine":2611},
       // VB 2613: ' Check If we finish the course
{"kind":"invoke","line":2614,"expression":{"kind":"call","line":2614,"target":{"kind":"id","line":2614,"name":"checkplaces"},"args":[]},"endLine":2614},{"kind":"assign","line":2616,"target":{"kind":"id","line":2616,"name":"delay"},"value":{"kind":"literal","line":2616,"value":3400},"objectAssignment":false,"endLine":2616}]}],"otherwise":[
     // VB 2619: ' No Overtake, just score 1 million

     // VB 2621: ' Score 1M
{"kind":"invoke","line":2622,"expression":{"kind":"call","line":2622,"target":{"kind":"id","line":2622,"name":"addscore"},"args":[{"kind":"literal","line":2622,"value":1000000}]},"endLine":2622},
     // VB 2624: ' Show message      
{"kind":"invoke","line":2625,"expression":{"kind":"call","line":2625,"target":{"kind":"id","line":2625,"name":"huddmd_flush"},"args":[]},"endLine":2625},{"kind":"invoke","line":2626,"expression":{"kind":"call","line":2626,"target":{"kind":"id","line":2626,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2626,"value":"[il1][as40][sf1][ef15]"},{"kind":"id","line":2626,"name":"denone"},{"kind":"literal","line":2626,"value":600}]},"endLine":2626},{"kind":"invoke","line":2627,"expression":{"kind":"call","line":2627,"target":{"kind":"id","line":2627,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2627,"value":"[il1][sf16][ef16]"},{"kind":"id","line":2627,"name":"denone"},{"kind":"literal","line":2627,"value":2160}]},"endLine":2627},{"kind":"invoke","line":2628,"expression":{"kind":"call","line":2628,"target":{"kind":"id","line":2628,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2628,"value":"[il1][as20][sf17][ef36]"},{"kind":"id","line":2628,"name":"denone"},{"kind":"literal","line":2628,"value":400}]},"endLine":2628},{"kind":"invoke","line":2629,"expression":{"kind":"call","line":2629,"target":{"kind":"id","line":2629,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2629,"value":"[na] "},{"kind":"id","line":2629,"name":"denone"},{"kind":"literal","line":2629,"value":50}]},"endLine":2629},
     // VB 2631: ' Music
{"kind":"invoke","line":2632,"expression":{"kind":"call","line":2632,"target":{"kind":"id","line":2632,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2632,"value":"inter_add_million_43"}]},"endLine":2632},{"kind":"assign","line":2634,"target":{"kind":"id","line":2634,"name":"delay"},"value":{"kind":"literal","line":2634,"value":3400},"objectAssignment":false,"endLine":2634}],"endLine":2636},{"kind":"assign","line":2639,"target":{"kind":"id","line":2639,"name":"overtake"},"value":{"kind":"id","line":2639,"name":"delay"},"objectAssignment":false,"endLine":2639}],"visibility":null,"endLine":2641},
 // VB 2645: ' Timer needed for combo left/right ramps

 // VB 2646: '
{"kind":"procedure","line":2647,"name":"timerleftovertake_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2649: 'AddDebugText "TimerLeftOverTake_Expired()"
{"kind":"assign","line":2651,"target":{"kind":"member","line":2651,"object":{"kind":"id","line":2651,"name":"timerleftovertake"},"name":"enabled"},"value":{"kind":"id","line":2651,"name":"false"},"objectAssignment":false,"endLine":2651},{"kind":"assign","line":2653,"target":{"kind":"id","line":2653,"name":"bleftovertake"},"value":{"kind":"id","line":2653,"name":"false"},"objectAssignment":false,"endLine":2653}],"visibility":null,"endLine":2655},
 // VB 2659: ' Timer needed for combo left/right ramps

 // VB 2660: '
{"kind":"procedure","line":2661,"name":"timerrightovertake_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2663: 'AddDebugText "TimerRightOverTake_Expired()"
{"kind":"assign","line":2665,"target":{"kind":"member","line":2665,"object":{"kind":"id","line":2665,"name":"timerrightovertake"},"name":"enabled"},"value":{"kind":"id","line":2665,"name":"false"},"objectAssignment":false,"endLine":2665},{"kind":"assign","line":2667,"target":{"kind":"id","line":2667,"name":"brightovertake"},"value":{"kind":"id","line":2667,"name":"false"},"objectAssignment":false,"endLine":2667}],"visibility":null,"endLine":2669},
 // VB 2673: ' Check If 1st places is reach

 // VB 2674: '
{"kind":"procedure","line":2675,"name":"checkplaces","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2677: 'AddDebugText "CheckPlaces()"
{"kind":"if","line":2680,"branches":[{"condition":{"kind":"binary","line":2680,"op":"=","left":{"kind":"call","line":2680,"target":{"kind":"id","line":2680,"name":"aiplaces"},"args":[{"kind":"id","line":2680,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2680,"value":1},"temporary":true},"body":[{"kind":"assign","line":2681,"target":{"kind":"member","line":2681,"object":{"kind":"id","line":2681,"name":"lightjp"},"name":"state"},"value":{"kind":"id","line":2681,"name":"bulbblink"},"objectAssignment":false,"endLine":2681},{"kind":"assign","line":2682,"target":{"kind":"id","line":2682,"name":"bjackpot"},"value":{"kind":"id","line":2682,"name":"true"},"objectAssignment":false,"endLine":2682},{"kind":"assign","line":2683,"target":{"kind":"member","line":2683,"object":{"kind":"id","line":2683,"name":"timerjackpot"},"name":"interval"},"value":{"kind":"literal","line":2683,"value":30000},"objectAssignment":false,"endLine":2683},{"kind":"assign","line":2684,"target":{"kind":"member","line":2684,"object":{"kind":"id","line":2684,"name":"timerjackpot"},"name":"enabled"},"value":{"kind":"id","line":2684,"name":"true"},"objectAssignment":false,"endLine":2684},
       // VB 2686: ' lit turbo mode (abGoal)	
{"kind":"assign","line":2687,"target":{"kind":"call","line":2687,"target":{"kind":"id","line":2687,"name":"abgoal"},"args":[{"kind":"id","line":2687,"name":"icurrentplayer"}]},"value":{"kind":"id","line":2687,"name":"true"},"objectAssignment":false,"endLine":2687},{"kind":"invoke","line":2688,"expression":{"kind":"call","line":2688,"target":{"kind":"id","line":2688,"name":"showgoal"},"args":[]},"endLine":2688}]}],"otherwise":[],"endLine":2690}],"visibility":null,"endLine":2691},
 // VB 2695: ' Set places lights

 // VB 2696: '
{"kind":"procedure","line":2697,"name":"showplaces","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2699: 'AddDebugText "ShowPlaces()"
{"kind":"if","line":2701,"branches":[{"condition":{"kind":"binary","line":2701,"op":"<=","left":{"kind":"call","line":2701,"target":{"kind":"id","line":2701,"name":"aiplaces"},"args":[{"kind":"id","line":2701,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2701,"value":10},"temporary":true},"body":[{"kind":"assign","line":2702,"target":{"kind":"member","line":2702,"object":{"kind":"id","line":2702,"name":"lightpos10"},"name":"state"},"value":{"kind":"id","line":2702,"name":"bulbon"},"objectAssignment":false,"endLine":2702}]}],"otherwise":[{"kind":"if","line":2704,"branches":[{"condition":{"kind":"binary","line":2704,"op":"<=","left":{"kind":"call","line":2704,"target":{"kind":"id","line":2704,"name":"aiplaceslit"},"args":[{"kind":"id","line":2704,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2704,"value":10},"temporary":true},"body":[{"kind":"assign","line":2705,"target":{"kind":"member","line":2705,"object":{"kind":"id","line":2705,"name":"lightpos10"},"name":"state"},"value":{"kind":"id","line":2705,"name":"bulbblink"},"objectAssignment":false,"endLine":2705}]}],"otherwise":[{"kind":"assign","line":2707,"target":{"kind":"member","line":2707,"object":{"kind":"id","line":2707,"name":"lightpos10"},"name":"state"},"value":{"kind":"id","line":2707,"name":"bulboff"},"objectAssignment":false,"endLine":2707}],"endLine":2708}],"endLine":2709},{"kind":"if","line":2710,"branches":[{"condition":{"kind":"binary","line":2710,"op":"<=","left":{"kind":"call","line":2710,"target":{"kind":"id","line":2710,"name":"aiplaces"},"args":[{"kind":"id","line":2710,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2710,"value":9},"temporary":true},"body":[{"kind":"assign","line":2711,"target":{"kind":"member","line":2711,"object":{"kind":"id","line":2711,"name":"lightpos9"},"name":"state"},"value":{"kind":"id","line":2711,"name":"bulbon"},"objectAssignment":false,"endLine":2711}]}],"otherwise":[{"kind":"if","line":2713,"branches":[{"condition":{"kind":"binary","line":2713,"op":"<=","left":{"kind":"call","line":2713,"target":{"kind":"id","line":2713,"name":"aiplaceslit"},"args":[{"kind":"id","line":2713,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2713,"value":9},"temporary":true},"body":[{"kind":"assign","line":2714,"target":{"kind":"member","line":2714,"object":{"kind":"id","line":2714,"name":"lightpos9"},"name":"state"},"value":{"kind":"id","line":2714,"name":"bulbblink"},"objectAssignment":false,"endLine":2714}]}],"otherwise":[{"kind":"assign","line":2716,"target":{"kind":"member","line":2716,"object":{"kind":"id","line":2716,"name":"lightpos9"},"name":"state"},"value":{"kind":"id","line":2716,"name":"bulboff"},"objectAssignment":false,"endLine":2716}],"endLine":2717}],"endLine":2718},{"kind":"if","line":2719,"branches":[{"condition":{"kind":"binary","line":2719,"op":"<=","left":{"kind":"call","line":2719,"target":{"kind":"id","line":2719,"name":"aiplaces"},"args":[{"kind":"id","line":2719,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2719,"value":8},"temporary":true},"body":[{"kind":"assign","line":2720,"target":{"kind":"member","line":2720,"object":{"kind":"id","line":2720,"name":"lightpos8"},"name":"state"},"value":{"kind":"id","line":2720,"name":"bulbon"},"objectAssignment":false,"endLine":2720}]}],"otherwise":[{"kind":"if","line":2722,"branches":[{"condition":{"kind":"binary","line":2722,"op":"<=","left":{"kind":"call","line":2722,"target":{"kind":"id","line":2722,"name":"aiplaceslit"},"args":[{"kind":"id","line":2722,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2722,"value":8},"temporary":true},"body":[{"kind":"assign","line":2723,"target":{"kind":"member","line":2723,"object":{"kind":"id","line":2723,"name":"lightpos8"},"name":"state"},"value":{"kind":"id","line":2723,"name":"bulbblink"},"objectAssignment":false,"endLine":2723}]}],"otherwise":[{"kind":"assign","line":2725,"target":{"kind":"member","line":2725,"object":{"kind":"id","line":2725,"name":"lightpos8"},"name":"state"},"value":{"kind":"id","line":2725,"name":"bulboff"},"objectAssignment":false,"endLine":2725}],"endLine":2726}],"endLine":2727},{"kind":"if","line":2728,"branches":[{"condition":{"kind":"binary","line":2728,"op":"<=","left":{"kind":"call","line":2728,"target":{"kind":"id","line":2728,"name":"aiplaces"},"args":[{"kind":"id","line":2728,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2728,"value":7},"temporary":true},"body":[{"kind":"assign","line":2729,"target":{"kind":"member","line":2729,"object":{"kind":"id","line":2729,"name":"lightpos7"},"name":"state"},"value":{"kind":"id","line":2729,"name":"bulbon"},"objectAssignment":false,"endLine":2729}]}],"otherwise":[{"kind":"if","line":2731,"branches":[{"condition":{"kind":"binary","line":2731,"op":"<=","left":{"kind":"call","line":2731,"target":{"kind":"id","line":2731,"name":"aiplaceslit"},"args":[{"kind":"id","line":2731,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2731,"value":7},"temporary":true},"body":[{"kind":"assign","line":2732,"target":{"kind":"member","line":2732,"object":{"kind":"id","line":2732,"name":"lightpos7"},"name":"state"},"value":{"kind":"id","line":2732,"name":"bulbblink"},"objectAssignment":false,"endLine":2732}]}],"otherwise":[{"kind":"assign","line":2734,"target":{"kind":"member","line":2734,"object":{"kind":"id","line":2734,"name":"lightpos7"},"name":"state"},"value":{"kind":"id","line":2734,"name":"bulboff"},"objectAssignment":false,"endLine":2734}],"endLine":2735}],"endLine":2736},{"kind":"if","line":2737,"branches":[{"condition":{"kind":"binary","line":2737,"op":"<=","left":{"kind":"call","line":2737,"target":{"kind":"id","line":2737,"name":"aiplaces"},"args":[{"kind":"id","line":2737,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2737,"value":6},"temporary":true},"body":[{"kind":"assign","line":2738,"target":{"kind":"member","line":2738,"object":{"kind":"id","line":2738,"name":"lightpos6"},"name":"state"},"value":{"kind":"id","line":2738,"name":"bulbon"},"objectAssignment":false,"endLine":2738}]}],"otherwise":[{"kind":"if","line":2740,"branches":[{"condition":{"kind":"binary","line":2740,"op":"<=","left":{"kind":"call","line":2740,"target":{"kind":"id","line":2740,"name":"aiplaceslit"},"args":[{"kind":"id","line":2740,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2740,"value":6},"temporary":true},"body":[{"kind":"assign","line":2741,"target":{"kind":"member","line":2741,"object":{"kind":"id","line":2741,"name":"lightpos6"},"name":"state"},"value":{"kind":"id","line":2741,"name":"bulbblink"},"objectAssignment":false,"endLine":2741}]}],"otherwise":[{"kind":"assign","line":2743,"target":{"kind":"member","line":2743,"object":{"kind":"id","line":2743,"name":"lightpos6"},"name":"state"},"value":{"kind":"id","line":2743,"name":"bulboff"},"objectAssignment":false,"endLine":2743}],"endLine":2744}],"endLine":2745},{"kind":"if","line":2746,"branches":[{"condition":{"kind":"binary","line":2746,"op":"<=","left":{"kind":"call","line":2746,"target":{"kind":"id","line":2746,"name":"aiplaces"},"args":[{"kind":"id","line":2746,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2746,"value":5},"temporary":true},"body":[{"kind":"assign","line":2747,"target":{"kind":"member","line":2747,"object":{"kind":"id","line":2747,"name":"lightpos5"},"name":"state"},"value":{"kind":"id","line":2747,"name":"bulbon"},"objectAssignment":false,"endLine":2747}]}],"otherwise":[{"kind":"if","line":2749,"branches":[{"condition":{"kind":"binary","line":2749,"op":"<=","left":{"kind":"call","line":2749,"target":{"kind":"id","line":2749,"name":"aiplaceslit"},"args":[{"kind":"id","line":2749,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2749,"value":5},"temporary":true},"body":[{"kind":"assign","line":2750,"target":{"kind":"member","line":2750,"object":{"kind":"id","line":2750,"name":"lightpos5"},"name":"state"},"value":{"kind":"id","line":2750,"name":"bulbblink"},"objectAssignment":false,"endLine":2750}]}],"otherwise":[{"kind":"assign","line":2752,"target":{"kind":"member","line":2752,"object":{"kind":"id","line":2752,"name":"lightpos5"},"name":"state"},"value":{"kind":"id","line":2752,"name":"bulboff"},"objectAssignment":false,"endLine":2752}],"endLine":2753}],"endLine":2754},{"kind":"if","line":2755,"branches":[{"condition":{"kind":"binary","line":2755,"op":"<=","left":{"kind":"call","line":2755,"target":{"kind":"id","line":2755,"name":"aiplaces"},"args":[{"kind":"id","line":2755,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2755,"value":4},"temporary":true},"body":[{"kind":"assign","line":2756,"target":{"kind":"member","line":2756,"object":{"kind":"id","line":2756,"name":"lightpos4"},"name":"state"},"value":{"kind":"id","line":2756,"name":"bulbon"},"objectAssignment":false,"endLine":2756}]}],"otherwise":[{"kind":"if","line":2758,"branches":[{"condition":{"kind":"binary","line":2758,"op":"<=","left":{"kind":"call","line":2758,"target":{"kind":"id","line":2758,"name":"aiplaceslit"},"args":[{"kind":"id","line":2758,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2758,"value":4},"temporary":true},"body":[{"kind":"assign","line":2759,"target":{"kind":"member","line":2759,"object":{"kind":"id","line":2759,"name":"lightpos4"},"name":"state"},"value":{"kind":"id","line":2759,"name":"bulbblink"},"objectAssignment":false,"endLine":2759}]}],"otherwise":[{"kind":"assign","line":2761,"target":{"kind":"member","line":2761,"object":{"kind":"id","line":2761,"name":"lightpos4"},"name":"state"},"value":{"kind":"id","line":2761,"name":"bulboff"},"objectAssignment":false,"endLine":2761}],"endLine":2762}],"endLine":2763},{"kind":"if","line":2764,"branches":[{"condition":{"kind":"binary","line":2764,"op":"<=","left":{"kind":"call","line":2764,"target":{"kind":"id","line":2764,"name":"aiplaces"},"args":[{"kind":"id","line":2764,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2764,"value":3},"temporary":true},"body":[{"kind":"assign","line":2765,"target":{"kind":"member","line":2765,"object":{"kind":"id","line":2765,"name":"lightpos3"},"name":"state"},"value":{"kind":"id","line":2765,"name":"bulbon"},"objectAssignment":false,"endLine":2765}]}],"otherwise":[{"kind":"if","line":2767,"branches":[{"condition":{"kind":"binary","line":2767,"op":"<=","left":{"kind":"call","line":2767,"target":{"kind":"id","line":2767,"name":"aiplaceslit"},"args":[{"kind":"id","line":2767,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2767,"value":3},"temporary":true},"body":[{"kind":"assign","line":2768,"target":{"kind":"member","line":2768,"object":{"kind":"id","line":2768,"name":"lightpos3"},"name":"state"},"value":{"kind":"id","line":2768,"name":"bulbblink"},"objectAssignment":false,"endLine":2768}]}],"otherwise":[{"kind":"assign","line":2770,"target":{"kind":"member","line":2770,"object":{"kind":"id","line":2770,"name":"lightpos3"},"name":"state"},"value":{"kind":"id","line":2770,"name":"bulboff"},"objectAssignment":false,"endLine":2770}],"endLine":2771}],"endLine":2772},{"kind":"if","line":2773,"branches":[{"condition":{"kind":"binary","line":2773,"op":"<=","left":{"kind":"call","line":2773,"target":{"kind":"id","line":2773,"name":"aiplaces"},"args":[{"kind":"id","line":2773,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2773,"value":2},"temporary":true},"body":[{"kind":"assign","line":2774,"target":{"kind":"member","line":2774,"object":{"kind":"id","line":2774,"name":"lightpos2"},"name":"state"},"value":{"kind":"id","line":2774,"name":"bulbon"},"objectAssignment":false,"endLine":2774}]}],"otherwise":[{"kind":"if","line":2776,"branches":[{"condition":{"kind":"binary","line":2776,"op":"<=","left":{"kind":"call","line":2776,"target":{"kind":"id","line":2776,"name":"aiplaceslit"},"args":[{"kind":"id","line":2776,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2776,"value":2},"temporary":true},"body":[{"kind":"assign","line":2777,"target":{"kind":"member","line":2777,"object":{"kind":"id","line":2777,"name":"lightpos2"},"name":"state"},"value":{"kind":"id","line":2777,"name":"bulbblink"},"objectAssignment":false,"endLine":2777}]}],"otherwise":[{"kind":"assign","line":2779,"target":{"kind":"member","line":2779,"object":{"kind":"id","line":2779,"name":"lightpos2"},"name":"state"},"value":{"kind":"id","line":2779,"name":"bulboff"},"objectAssignment":false,"endLine":2779}],"endLine":2780}],"endLine":2781},{"kind":"if","line":2782,"branches":[{"condition":{"kind":"binary","line":2782,"op":"<=","left":{"kind":"call","line":2782,"target":{"kind":"id","line":2782,"name":"aiplaces"},"args":[{"kind":"id","line":2782,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2782,"value":1},"temporary":true},"body":[{"kind":"assign","line":2783,"target":{"kind":"member","line":2783,"object":{"kind":"id","line":2783,"name":"lightpos1"},"name":"state"},"value":{"kind":"id","line":2783,"name":"bulbon"},"objectAssignment":false,"endLine":2783}]}],"otherwise":[{"kind":"if","line":2785,"branches":[{"condition":{"kind":"binary","line":2785,"op":"<=","left":{"kind":"call","line":2785,"target":{"kind":"id","line":2785,"name":"aiplaceslit"},"args":[{"kind":"id","line":2785,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2785,"value":1},"temporary":true},"body":[{"kind":"assign","line":2786,"target":{"kind":"member","line":2786,"object":{"kind":"id","line":2786,"name":"lightpos1"},"name":"state"},"value":{"kind":"id","line":2786,"name":"bulbblink"},"objectAssignment":false,"endLine":2786}]}],"otherwise":[{"kind":"assign","line":2788,"target":{"kind":"member","line":2788,"object":{"kind":"id","line":2788,"name":"lightpos1"},"name":"state"},"value":{"kind":"id","line":2788,"name":"bulboff"},"objectAssignment":false,"endLine":2788}],"endLine":2789}],"endLine":2790}],"visibility":null,"endLine":2791},
 // VB 2795: ' ------------------------------------------------------------------------------------------------ 

 // VB 2796: ' Speed-O-Meter

 // VB 2797: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":2800,"name":"checkincreasespeed","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2802: 'AddDebugText "CheckIncreaseSpeed()"
{"kind":"if","line":2804,"branches":[{"condition":{"kind":"binary","line":2804,"op":">","left":{"kind":"call","line":2804,"target":{"kind":"id","line":2804,"name":"aispeedslit"},"args":[{"kind":"id","line":2804,"name":"icurrentplayer"}]},"right":{"kind":"call","line":2804,"target":{"kind":"id","line":2804,"name":"aispeeds"},"args":[{"kind":"id","line":2804,"name":"icurrentplayer"}]},"temporary":true},"body":[{"kind":"assign","line":2806,"target":{"kind":"call","line":2806,"target":{"kind":"id","line":2806,"name":"aispeeds"},"args":[{"kind":"id","line":2806,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2806,"op":"+","left":{"kind":"call","line":2806,"target":{"kind":"id","line":2806,"name":"aispeeds"},"args":[{"kind":"id","line":2806,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2806,"value":1}},"objectAssignment":false,"endLine":2806},
       // VB 2808: ' Dmd
{"kind":"invoke","line":2809,"expression":{"kind":"call","line":2809,"target":{"kind":"id","line":2809,"name":"huddmd_flush"},"args":[]},"endLine":2809},{"kind":"invoke","line":2810,"expression":{"kind":"call","line":2810,"target":{"kind":"id","line":2810,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2810,"value":"[f1][xc][y49][bf]INCREASE SPEED[/bf]"},{"kind":"id","line":2810,"name":"denone"},{"kind":"literal","line":2810,"value":1000}]},"endLine":2810},
       // VB 2812: ' Music 
{"kind":"invoke","line":2813,"expression":{"kind":"call","line":2813,"target":{"kind":"id","line":2813,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2813,"value":"inter_add_speed_41"}]},"endLine":2813},{"kind":"invoke","line":2815,"expression":{"kind":"call","line":2815,"target":{"kind":"id","line":2815,"name":"showspeeds"},"args":[]},"endLine":2815},
       // VB 2817: ' advance parts award every 2 increases speed
{"kind":"if","line":2818,"branches":[{"condition":{"kind":"binary","line":2818,"op":"and","left":{"kind":"binary","line":2818,"op":">=","left":{"kind":"call","line":2818,"target":{"kind":"id","line":2818,"name":"aispeeds"},"args":[{"kind":"id","line":2818,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2818,"value":2}},"right":{"kind":"binary","line":2818,"op":"=","left":{"kind":"binary","line":2818,"op":"mod","left":{"kind":"call","line":2818,"target":{"kind":"id","line":2818,"name":"aispeeds"},"args":[{"kind":"id","line":2818,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2818,"value":2}},"right":{"kind":"literal","line":2818,"value":0}},"temporary":true},"body":[{"kind":"if","line":2820,"branches":[{"condition":{"kind":"binary","line":2820,"op":"<","left":{"kind":"call","line":2820,"target":{"kind":"id","line":2820,"name":"aipartslit"},"args":[{"kind":"id","line":2820,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2820,"value":6},"temporary":true},"body":[{"kind":"assign","line":2821,"target":{"kind":"call","line":2821,"target":{"kind":"id","line":2821,"name":"aipartslit"},"args":[{"kind":"id","line":2821,"name":"icurrentplayer"}]},"value":{"kind":"binary","line":2821,"op":"+","left":{"kind":"call","line":2821,"target":{"kind":"id","line":2821,"name":"aipartslit"},"args":[{"kind":"id","line":2821,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2821,"value":1}},"objectAssignment":false,"endLine":2821},{"kind":"invoke","line":2823,"expression":{"kind":"call","line":2823,"target":{"kind":"id","line":2823,"name":"showparts"},"args":[]},"endLine":2823}]}],"otherwise":[],"endLine":2824}]}],"otherwise":[
         // VB 2828: ' show a message and score 250000	
{"kind":"invoke","line":2829,"expression":{"kind":"call","line":2829,"target":{"kind":"id","line":2829,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2829,"value":" "},{"kind":"id","line":2829,"name":"denone"},{"kind":"literal","line":2829,"value":50}]},"endLine":2829},{"kind":"invoke","line":2830,"expression":{"kind":"call","line":2830,"target":{"kind":"id","line":2830,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2830,"value":"[f1][xc][y49]PRESS THE PEDAL TO THE M"},{"kind":"id","line":2830,"name":"sescrollleft"},{"kind":"literal","line":2830,"value":0}]},"endLine":2830},{"kind":"invoke","line":2831,"expression":{"kind":"call","line":2831,"target":{"kind":"id","line":2831,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2831,"value":"[f1][xc][y49]ETAL                    "},{"kind":"id","line":2831,"name":"sescrollleft"},{"kind":"literal","line":2831,"value":0}]},"endLine":2831},{"kind":"invoke","line":2832,"expression":{"kind":"call","line":2832,"target":{"kind":"id","line":2832,"name":"huddmd_queue"},"args":[{"kind":"literal","line":2832,"value":"[f1][xc][y49]                        "},{"kind":"id","line":2832,"name":"sescrollleft"},{"kind":"literal","line":2832,"value":800}]},"endLine":2832},{"kind":"invoke","line":2834,"expression":{"kind":"call","line":2834,"target":{"kind":"id","line":2834,"name":"addscore"},"args":[{"kind":"literal","line":2834,"value":250000}]},"endLine":2834}],"endLine":2836}]}],"otherwise":[],"endLine":2838}],"visibility":null,"endLine":2840},
 // VB 2844: ' Set Speed-o-meter lights

 // VB 2845: '
{"kind":"procedure","line":2846,"name":"showspeeds","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2848: 'AddDebugText "ShowSpeeds()"
{"kind":"if","line":2850,"branches":[{"condition":{"kind":"binary","line":2850,"op":"<","left":{"kind":"call","line":2850,"target":{"kind":"id","line":2850,"name":"aispeeds"},"args":[{"kind":"id","line":2850,"name":"icurrentplayer"}]},"right":{"kind":"call","line":2850,"target":{"kind":"id","line":2850,"name":"aispeedslit"},"args":[{"kind":"id","line":2850,"name":"icurrentplayer"}]},"temporary":true},"body":[{"kind":"assign","line":2851,"target":{"kind":"member","line":2851,"object":{"kind":"id","line":2851,"name":"lightincreasespeed"},"name":"state"},"value":{"kind":"id","line":2851,"name":"bulbblink"},"objectAssignment":false,"endLine":2851}]}],"otherwise":[{"kind":"assign","line":2853,"target":{"kind":"member","line":2853,"object":{"kind":"id","line":2853,"name":"lightincreasespeed"},"name":"state"},"value":{"kind":"id","line":2853,"name":"bulboff"},"objectAssignment":false,"endLine":2853}],"endLine":2854},{"kind":"if","line":2856,"branches":[{"condition":{"kind":"binary","line":2856,"op":">=","left":{"kind":"call","line":2856,"target":{"kind":"id","line":2856,"name":"aispeeds"},"args":[{"kind":"id","line":2856,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2856,"value":1},"temporary":true},"body":[{"kind":"assign","line":2857,"target":{"kind":"member","line":2857,"object":{"kind":"id","line":2857,"name":"lightmph25"},"name":"state"},"value":{"kind":"id","line":2857,"name":"bulbon"},"objectAssignment":false,"endLine":2857}]}],"otherwise":[{"kind":"assign","line":2859,"target":{"kind":"member","line":2859,"object":{"kind":"id","line":2859,"name":"lightmph25"},"name":"state"},"value":{"kind":"id","line":2859,"name":"bulboff"},"objectAssignment":false,"endLine":2859}],"endLine":2865},
   // VB 2860: 'If (aiSpeedsLit(iCurrentPlayer) >= 1) Then

   // VB 2861: '	LightMph25.State = BulbBlink

   // VB 2862: 'Else 

   // VB 2863: '	LightMph25.State = BulbOff

   // VB 2864: 'End If
{"kind":"if","line":2866,"branches":[{"condition":{"kind":"binary","line":2866,"op":">=","left":{"kind":"call","line":2866,"target":{"kind":"id","line":2866,"name":"aispeeds"},"args":[{"kind":"id","line":2866,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2866,"value":2},"temporary":true},"body":[{"kind":"assign","line":2867,"target":{"kind":"member","line":2867,"object":{"kind":"id","line":2867,"name":"lightmph50"},"name":"state"},"value":{"kind":"id","line":2867,"name":"bulbon"},"objectAssignment":false,"endLine":2867}]}],"otherwise":[{"kind":"assign","line":2869,"target":{"kind":"member","line":2869,"object":{"kind":"id","line":2869,"name":"lightmph50"},"name":"state"},"value":{"kind":"id","line":2869,"name":"bulboff"},"objectAssignment":false,"endLine":2869}],"endLine":2875},
   // VB 2870: 'If (aiSpeedsLit(iCurrentPlayer) >= 2) Then

   // VB 2871: '	LightMph50.State = BulbBlink

   // VB 2872: 'Else 

   // VB 2873: '	LightMph50.State = BulbOff

   // VB 2874: 'End If
{"kind":"if","line":2876,"branches":[{"condition":{"kind":"binary","line":2876,"op":">=","left":{"kind":"call","line":2876,"target":{"kind":"id","line":2876,"name":"aispeeds"},"args":[{"kind":"id","line":2876,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2876,"value":3},"temporary":true},"body":[{"kind":"assign","line":2877,"target":{"kind":"member","line":2877,"object":{"kind":"id","line":2877,"name":"lightmph75"},"name":"state"},"value":{"kind":"id","line":2877,"name":"bulbon"},"objectAssignment":false,"endLine":2877}]}],"otherwise":[{"kind":"assign","line":2879,"target":{"kind":"member","line":2879,"object":{"kind":"id","line":2879,"name":"lightmph75"},"name":"state"},"value":{"kind":"id","line":2879,"name":"bulboff"},"objectAssignment":false,"endLine":2879}],"endLine":2885},
   // VB 2880: 'If (aiSpeedsLit(iCurrentPlayer) >= 3) Then

   // VB 2881: '	LightMph75.State = BulbBlink

   // VB 2882: 'Else 

   // VB 2883: '	LightMph75.State = BulbOff

   // VB 2884: 'End If
{"kind":"if","line":2886,"branches":[{"condition":{"kind":"binary","line":2886,"op":">=","left":{"kind":"call","line":2886,"target":{"kind":"id","line":2886,"name":"aispeeds"},"args":[{"kind":"id","line":2886,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2886,"value":4},"temporary":true},"body":[{"kind":"assign","line":2887,"target":{"kind":"member","line":2887,"object":{"kind":"id","line":2887,"name":"lightmph100"},"name":"state"},"value":{"kind":"id","line":2887,"name":"bulbon"},"objectAssignment":false,"endLine":2887}]}],"otherwise":[{"kind":"assign","line":2889,"target":{"kind":"member","line":2889,"object":{"kind":"id","line":2889,"name":"lightmph100"},"name":"state"},"value":{"kind":"id","line":2889,"name":"bulboff"},"objectAssignment":false,"endLine":2889}],"endLine":2895},
   // VB 2890: 'If (aiSpeedsLit(iCurrentPlayer) >= 4) Then

   // VB 2891: '	LightMph100.State = BulbBlink

   // VB 2892: 'Else 

   // VB 2893: '	LightMph100.State = BulbOff

   // VB 2894: 'End If
{"kind":"if","line":2896,"branches":[{"condition":{"kind":"binary","line":2896,"op":">=","left":{"kind":"call","line":2896,"target":{"kind":"id","line":2896,"name":"aispeeds"},"args":[{"kind":"id","line":2896,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2896,"value":5},"temporary":true},"body":[{"kind":"assign","line":2897,"target":{"kind":"member","line":2897,"object":{"kind":"id","line":2897,"name":"lightmph125"},"name":"state"},"value":{"kind":"id","line":2897,"name":"bulbon"},"objectAssignment":false,"endLine":2897}]}],"otherwise":[{"kind":"assign","line":2899,"target":{"kind":"member","line":2899,"object":{"kind":"id","line":2899,"name":"lightmph125"},"name":"state"},"value":{"kind":"id","line":2899,"name":"bulboff"},"objectAssignment":false,"endLine":2899}],"endLine":2905},
   // VB 2900: 'If (aiSpeedsLit(iCurrentPlayer) >= 5) Then

   // VB 2901: '	LightMph125.State = BulbBlink

   // VB 2902: 'Else 

   // VB 2903: '	LightMph125.State = BulbOff

   // VB 2904: 'End If
{"kind":"if","line":2906,"branches":[{"condition":{"kind":"binary","line":2906,"op":">=","left":{"kind":"call","line":2906,"target":{"kind":"id","line":2906,"name":"aispeeds"},"args":[{"kind":"id","line":2906,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2906,"value":6},"temporary":true},"body":[{"kind":"assign","line":2907,"target":{"kind":"member","line":2907,"object":{"kind":"id","line":2907,"name":"lightmph150"},"name":"state"},"value":{"kind":"id","line":2907,"name":"bulbon"},"objectAssignment":false,"endLine":2907}]}],"otherwise":[{"kind":"assign","line":2909,"target":{"kind":"member","line":2909,"object":{"kind":"id","line":2909,"name":"lightmph150"},"name":"state"},"value":{"kind":"id","line":2909,"name":"bulboff"},"objectAssignment":false,"endLine":2909}],"endLine":2915},
   // VB 2910: 'If (aiSpeedsLit(iCurrentPlayer) >= 6) Then

   // VB 2911: '	LightMph150.State = BulbBlink

   // VB 2912: 'Else 

   // VB 2913: '	LightMph150.State = BulbOff

   // VB 2914: 'End If
{"kind":"if","line":2916,"branches":[{"condition":{"kind":"binary","line":2916,"op":">=","left":{"kind":"call","line":2916,"target":{"kind":"id","line":2916,"name":"aispeeds"},"args":[{"kind":"id","line":2916,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2916,"value":7},"temporary":true},"body":[{"kind":"assign","line":2917,"target":{"kind":"member","line":2917,"object":{"kind":"id","line":2917,"name":"lightmph175"},"name":"state"},"value":{"kind":"id","line":2917,"name":"bulbon"},"objectAssignment":false,"endLine":2917}]}],"otherwise":[{"kind":"assign","line":2919,"target":{"kind":"member","line":2919,"object":{"kind":"id","line":2919,"name":"lightmph175"},"name":"state"},"value":{"kind":"id","line":2919,"name":"bulboff"},"objectAssignment":false,"endLine":2919}],"endLine":2925},
   // VB 2920: 'If (aiSpeedsLit(iCurrentPlayer) >= 7) Then

   // VB 2921: '	LightMph175.State = BulbBlink

   // VB 2922: 'Else 

   // VB 2923: '	LightMph175.State = BulbOff

   // VB 2924: 'End If
{"kind":"if","line":2926,"branches":[{"condition":{"kind":"binary","line":2926,"op":">=","left":{"kind":"call","line":2926,"target":{"kind":"id","line":2926,"name":"aispeeds"},"args":[{"kind":"id","line":2926,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2926,"value":8},"temporary":true},"body":[{"kind":"assign","line":2927,"target":{"kind":"member","line":2927,"object":{"kind":"id","line":2927,"name":"lightmph200"},"name":"state"},"value":{"kind":"id","line":2927,"name":"bulbon"},"objectAssignment":false,"endLine":2927}]}],"otherwise":[{"kind":"assign","line":2929,"target":{"kind":"member","line":2929,"object":{"kind":"id","line":2929,"name":"lightmph200"},"name":"state"},"value":{"kind":"id","line":2929,"name":"bulboff"},"objectAssignment":false,"endLine":2929}],"endLine":2935},
   // VB 2930: 'If (aiSpeedsLit(iCurrentPlayer) >= 8) Then

   // VB 2931: '	LightMph200.State = BulbBlink

   // VB 2932: 'Else 

   // VB 2933: '	LightMph200.State = BulbOff

   // VB 2934: 'End If
{"kind":"if","line":2936,"branches":[{"condition":{"kind":"binary","line":2936,"op":">=","left":{"kind":"call","line":2936,"target":{"kind":"id","line":2936,"name":"aispeeds"},"args":[{"kind":"id","line":2936,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2936,"value":9},"temporary":true},"body":[{"kind":"assign","line":2937,"target":{"kind":"member","line":2937,"object":{"kind":"id","line":2937,"name":"lightmph225"},"name":"state"},"value":{"kind":"id","line":2937,"name":"bulbon"},"objectAssignment":false,"endLine":2937}]}],"otherwise":[{"kind":"assign","line":2939,"target":{"kind":"member","line":2939,"object":{"kind":"id","line":2939,"name":"lightmph225"},"name":"state"},"value":{"kind":"id","line":2939,"name":"bulboff"},"objectAssignment":false,"endLine":2939}],"endLine":2945},
   // VB 2940: 'If (aiSpeedsLit(iCurrentPlayer) >= 9) Then

   // VB 2941: '	LightMph225.State = BulbBlink

   // VB 2942: 'Else 

   // VB 2943: '	LightMph225.State = BulbOff

   // VB 2944: 'End If
{"kind":"if","line":2946,"branches":[{"condition":{"kind":"binary","line":2946,"op":">=","left":{"kind":"call","line":2946,"target":{"kind":"id","line":2946,"name":"aispeeds"},"args":[{"kind":"id","line":2946,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2946,"value":10},"temporary":true},"body":[{"kind":"assign","line":2947,"target":{"kind":"member","line":2947,"object":{"kind":"id","line":2947,"name":"lightmph250"},"name":"state"},"value":{"kind":"id","line":2947,"name":"bulbon"},"objectAssignment":false,"endLine":2947}]}],"otherwise":[{"kind":"assign","line":2949,"target":{"kind":"member","line":2949,"object":{"kind":"id","line":2949,"name":"lightmph250"},"name":"state"},"value":{"kind":"id","line":2949,"name":"bulboff"},"objectAssignment":false,"endLine":2949}],"endLine":2955},
   // VB 2950: 'If (aiSpeedsLit(iCurrentPlayer) >= 10) Then

   // VB 2951: '	LightMph250.State = BulbBlink

   // VB 2952: 'Else 

   // VB 2953: '	LightMph250.State = BulbOff

   // VB 2954: 'End If
{"kind":"if","line":2956,"branches":[{"condition":{"kind":"binary","line":2956,"op":">=","left":{"kind":"call","line":2956,"target":{"kind":"id","line":2956,"name":"aispeeds"},"args":[{"kind":"id","line":2956,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2956,"value":11},"temporary":true},"body":[{"kind":"assign","line":2957,"target":{"kind":"member","line":2957,"object":{"kind":"id","line":2957,"name":"lightmph275"},"name":"state"},"value":{"kind":"id","line":2957,"name":"bulbon"},"objectAssignment":false,"endLine":2957}]}],"otherwise":[{"kind":"assign","line":2959,"target":{"kind":"member","line":2959,"object":{"kind":"id","line":2959,"name":"lightmph275"},"name":"state"},"value":{"kind":"id","line":2959,"name":"bulboff"},"objectAssignment":false,"endLine":2959}],"endLine":2965},
   // VB 2960: 'If (aiSpeedsLit(iCurrentPlayer) >= 11) Then

   // VB 2961: '	LightMph275.State = BulbBlink

   // VB 2962: 'Else 

   // VB 2963: '	LightMph275.State = BulbOff

   // VB 2964: 'End If
{"kind":"if","line":2966,"branches":[{"condition":{"kind":"binary","line":2966,"op":">=","left":{"kind":"call","line":2966,"target":{"kind":"id","line":2966,"name":"aispeeds"},"args":[{"kind":"id","line":2966,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2966,"value":12},"temporary":true},"body":[{"kind":"assign","line":2967,"target":{"kind":"member","line":2967,"object":{"kind":"id","line":2967,"name":"lightmph300"},"name":"state"},"value":{"kind":"id","line":2967,"name":"bulbon"},"objectAssignment":false,"endLine":2967}]}],"otherwise":[{"kind":"assign","line":2969,"target":{"kind":"member","line":2969,"object":{"kind":"id","line":2969,"name":"lightmph300"},"name":"state"},"value":{"kind":"id","line":2969,"name":"bulboff"},"objectAssignment":false,"endLine":2969}],"endLine":2975}],"visibility":null,"endLine":2976},
 // VB 2970: 'If (aiSpeedsLit(iCurrentPlayer) >= 12) Then

 // VB 2971: '	LightMph300.State = BulbBlink

 // VB 2972: 'Else 

 // VB 2973: '	LightMph300.State = BulbOff

 // VB 2974: 'End If

 // VB 2980: ' ------------------------------------------------------------------------------------------------ 

 // VB 2981: ' Car Upgrades

 // VB 2982: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":2984,"name":"checkpart1","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 2986: 'AddDebugText "CheckPart1()"
{"kind":"if","line":2988,"branches":[{"condition":{"kind":"binary","line":2988,"op":"and","left":{"kind":"binary","line":2988,"op":">=","left":{"kind":"call","line":2988,"target":{"kind":"id","line":2988,"name":"aipartslit"},"args":[{"kind":"id","line":2988,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2988,"value":1}},"right":{"kind":"binary","line":2988,"op":"=","left":{"kind":"call","line":2988,"target":{"kind":"id","line":2988,"name":"aiparts"},"args":[{"kind":"id","line":2988,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":2988,"value":0}},"temporary":true},"body":[
       // VB 2990: ' Award 5M
{"kind":"invoke","line":2991,"expression":{"kind":"call","line":2991,"target":{"kind":"id","line":2991,"name":"addscore"},"args":[{"kind":"literal","line":2991,"value":5000000}]},"endLine":2991},{"kind":"assign","line":2993,"target":{"kind":"call","line":2993,"target":{"kind":"id","line":2993,"name":"aiparts"},"args":[{"kind":"id","line":2993,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":2993,"value":1},"objectAssignment":false,"endLine":2993},
       // VB 2996: ' Music
{"kind":"invoke","line":2997,"expression":{"kind":"call","line":2997,"target":{"kind":"id","line":2997,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":2997,"value":"inter_upgrade_32"}]},"endLine":2997},
       // VB 2999: ' Message
{"kind":"invoke","line":3000,"expression":{"kind":"call","line":3000,"target":{"kind":"id","line":3000,"name":"huddmd_flush"},"args":[]},"endLine":3000},{"kind":"invoke","line":3001,"expression":{"kind":"call","line":3001,"target":{"kind":"id","line":3001,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3001,"value":"[f1][x0][y49]YOU HAVE THE SPOILER-KIT"},{"kind":"id","line":3001,"name":"sescrollleft"},{"kind":"literal","line":3001,"value":0}]},"endLine":3001},{"kind":"invoke","line":3002,"expression":{"kind":"call","line":3002,"target":{"kind":"id","line":3002,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3002,"value":"[f1][x0][y49]                        "},{"kind":"id","line":3002,"name":"sescrollleft"},{"kind":"literal","line":3002,"value":0}]},"endLine":3002},{"kind":"invoke","line":3004,"expression":{"kind":"call","line":3004,"target":{"kind":"id","line":3004,"name":"showparts"},"args":[]},"endLine":3004}]}],"otherwise":[],"endLine":3005}],"visibility":null,"endLine":3007},{"kind":"procedure","line":3010,"name":"checkpart2","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3012: 'AddDebugText "CheckPart2()"
{"kind":"if","line":3014,"branches":[{"condition":{"kind":"binary","line":3014,"op":"and","left":{"kind":"binary","line":3014,"op":">=","left":{"kind":"call","line":3014,"target":{"kind":"id","line":3014,"name":"aipartslit"},"args":[{"kind":"id","line":3014,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3014,"value":2}},"right":{"kind":"binary","line":3014,"op":"=","left":{"kind":"call","line":3014,"target":{"kind":"id","line":3014,"name":"aiparts"},"args":[{"kind":"id","line":3014,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3014,"value":1}},"temporary":true},"body":[
       // VB 3016: ' Award 5M
{"kind":"invoke","line":3017,"expression":{"kind":"call","line":3017,"target":{"kind":"id","line":3017,"name":"addscore"},"args":[{"kind":"literal","line":3017,"value":5000000}]},"endLine":3017},{"kind":"assign","line":3019,"target":{"kind":"call","line":3019,"target":{"kind":"id","line":3019,"name":"aiparts"},"args":[{"kind":"id","line":3019,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3019,"value":2},"objectAssignment":false,"endLine":3019},
       // VB 3021: ' Music
{"kind":"invoke","line":3022,"expression":{"kind":"call","line":3022,"target":{"kind":"id","line":3022,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3022,"value":"inter_upgrade_32"}]},"endLine":3022},
       // VB 3024: ' Message
{"kind":"invoke","line":3025,"expression":{"kind":"call","line":3025,"target":{"kind":"id","line":3025,"name":"huddmd_flush"},"args":[]},"endLine":3025},{"kind":"invoke","line":3026,"expression":{"kind":"call","line":3026,"target":{"kind":"id","line":3026,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3026,"value":"[f1][xc][y49]YOU HAVE THE TURBO-CHARG"},{"kind":"id","line":3026,"name":"sescrollleft"},{"kind":"literal","line":3026,"value":0}]},"endLine":3026},{"kind":"invoke","line":3027,"expression":{"kind":"call","line":3027,"target":{"kind":"id","line":3027,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3027,"value":"[f1][xc][y49]ER                      "},{"kind":"id","line":3027,"name":"sescrollleft"},{"kind":"literal","line":3027,"value":0}]},"endLine":3027},{"kind":"invoke","line":3028,"expression":{"kind":"call","line":3028,"target":{"kind":"id","line":3028,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3028,"value":"[f1][xc][y49]                        "},{"kind":"id","line":3028,"name":"sescrollleft"},{"kind":"literal","line":3028,"value":0}]},"endLine":3028},{"kind":"invoke","line":3030,"expression":{"kind":"call","line":3030,"target":{"kind":"id","line":3030,"name":"showparts"},"args":[]},"endLine":3030}]}],"otherwise":[],"endLine":3032}],"visibility":null,"endLine":3034},{"kind":"procedure","line":3037,"name":"checkpart3","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3039: 'AddDebugText "CheckPart3()"
{"kind":"if","line":3041,"branches":[{"condition":{"kind":"binary","line":3041,"op":"and","left":{"kind":"binary","line":3041,"op":">=","left":{"kind":"call","line":3041,"target":{"kind":"id","line":3041,"name":"aipartslit"},"args":[{"kind":"id","line":3041,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3041,"value":3}},"right":{"kind":"binary","line":3041,"op":"=","left":{"kind":"call","line":3041,"target":{"kind":"id","line":3041,"name":"aiparts"},"args":[{"kind":"id","line":3041,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3041,"value":2}},"temporary":true},"body":[
       // VB 3043: ' Award 5M
{"kind":"invoke","line":3044,"expression":{"kind":"call","line":3044,"target":{"kind":"id","line":3044,"name":"addscore"},"args":[{"kind":"literal","line":3044,"value":5000000}]},"endLine":3044},{"kind":"assign","line":3046,"target":{"kind":"call","line":3046,"target":{"kind":"id","line":3046,"name":"aiparts"},"args":[{"kind":"id","line":3046,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3046,"value":3},"objectAssignment":false,"endLine":3046},
       // VB 3048: ' Music
{"kind":"invoke","line":3049,"expression":{"kind":"call","line":3049,"target":{"kind":"id","line":3049,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3049,"value":"inter_upgrade_32"}]},"endLine":3049},
       // VB 3051: ' Message
{"kind":"invoke","line":3052,"expression":{"kind":"call","line":3052,"target":{"kind":"id","line":3052,"name":"huddmd_flush"},"args":[]},"endLine":3052},{"kind":"invoke","line":3053,"expression":{"kind":"call","line":3053,"target":{"kind":"id","line":3053,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3053,"value":"[f1][xc][y49]YOU HAVE THE HI-SPEED WI"},{"kind":"id","line":3053,"name":"sescrollleft"},{"kind":"literal","line":3053,"value":0}]},"endLine":3053},{"kind":"invoke","line":3054,"expression":{"kind":"call","line":3054,"target":{"kind":"id","line":3054,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3054,"value":"[f1][xc][y49]NG                      "},{"kind":"id","line":3054,"name":"sescrollleft"},{"kind":"literal","line":3054,"value":0}]},"endLine":3054},{"kind":"invoke","line":3055,"expression":{"kind":"call","line":3055,"target":{"kind":"id","line":3055,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3055,"value":"[f1][xc][y49]                        "},{"kind":"id","line":3055,"name":"sescrollleft"},{"kind":"literal","line":3055,"value":0}]},"endLine":3055},{"kind":"invoke","line":3058,"expression":{"kind":"call","line":3058,"target":{"kind":"id","line":3058,"name":"showparts"},"args":[]},"endLine":3058}]}],"otherwise":[],"endLine":3059}],"visibility":null,"endLine":3061},{"kind":"procedure","line":3065,"name":"checkpart4","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3067: 'AddDebugText "CheckPart4()"
{"kind":"if","line":3069,"branches":[{"condition":{"kind":"binary","line":3069,"op":"and","left":{"kind":"binary","line":3069,"op":">=","left":{"kind":"call","line":3069,"target":{"kind":"id","line":3069,"name":"aipartslit"},"args":[{"kind":"id","line":3069,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3069,"value":4}},"right":{"kind":"binary","line":3069,"op":"=","left":{"kind":"call","line":3069,"target":{"kind":"id","line":3069,"name":"aiparts"},"args":[{"kind":"id","line":3069,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3069,"value":3}},"temporary":true},"body":[
       // VB 3071: ' Award 5M
{"kind":"invoke","line":3072,"expression":{"kind":"call","line":3072,"target":{"kind":"id","line":3072,"name":"addscore"},"args":[{"kind":"literal","line":3072,"value":5000000}]},"endLine":3072},{"kind":"assign","line":3074,"target":{"kind":"call","line":3074,"target":{"kind":"id","line":3074,"name":"aiparts"},"args":[{"kind":"id","line":3074,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3074,"value":4},"objectAssignment":false,"endLine":3074},
       // VB 3076: ' Music
{"kind":"invoke","line":3077,"expression":{"kind":"call","line":3077,"target":{"kind":"id","line":3077,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3077,"value":"inter_upgrade_32"}]},"endLine":3077},
       // VB 3079: ' Message
{"kind":"invoke","line":3080,"expression":{"kind":"call","line":3080,"target":{"kind":"id","line":3080,"name":"huddmd_flush"},"args":[]},"endLine":3080},{"kind":"invoke","line":3081,"expression":{"kind":"call","line":3081,"target":{"kind":"id","line":3081,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3081,"value":"[f1][xc][y49]YOU HAVE THE SPORTS-BUMP"},{"kind":"id","line":3081,"name":"sescrollleft"},{"kind":"literal","line":3081,"value":0}]},"endLine":3081},{"kind":"invoke","line":3082,"expression":{"kind":"call","line":3082,"target":{"kind":"id","line":3082,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3082,"value":"[f1][xc][y49]ERS                     "},{"kind":"id","line":3082,"name":"sescrollleft"},{"kind":"literal","line":3082,"value":0}]},"endLine":3082},{"kind":"invoke","line":3083,"expression":{"kind":"call","line":3083,"target":{"kind":"id","line":3083,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3083,"value":"[f1][xc][y49]                        "},{"kind":"id","line":3083,"name":"sescrollleft"},{"kind":"literal","line":3083,"value":0}]},"endLine":3083},{"kind":"invoke","line":3086,"expression":{"kind":"call","line":3086,"target":{"kind":"id","line":3086,"name":"showparts"},"args":[]},"endLine":3086}]}],"otherwise":[],"endLine":3087}],"visibility":null,"endLine":3089},{"kind":"procedure","line":3092,"name":"checkpart5","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3094: 'AddDebugText "CheckPart5()"
{"kind":"if","line":3096,"branches":[{"condition":{"kind":"binary","line":3096,"op":"and","left":{"kind":"binary","line":3096,"op":">=","left":{"kind":"call","line":3096,"target":{"kind":"id","line":3096,"name":"aipartslit"},"args":[{"kind":"id","line":3096,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3096,"value":5}},"right":{"kind":"binary","line":3096,"op":"=","left":{"kind":"call","line":3096,"target":{"kind":"id","line":3096,"name":"aiparts"},"args":[{"kind":"id","line":3096,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3096,"value":4}},"temporary":true},"body":[
       // VB 3098: ' Award 5M
{"kind":"invoke","line":3099,"expression":{"kind":"call","line":3099,"target":{"kind":"id","line":3099,"name":"addscore"},"args":[{"kind":"literal","line":3099,"value":5000000}]},"endLine":3099},{"kind":"assign","line":3101,"target":{"kind":"call","line":3101,"target":{"kind":"id","line":3101,"name":"aiparts"},"args":[{"kind":"id","line":3101,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3101,"value":5},"objectAssignment":false,"endLine":3101},
       // VB 3103: ' Music
{"kind":"invoke","line":3104,"expression":{"kind":"call","line":3104,"target":{"kind":"id","line":3104,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3104,"value":"inter_upgrade_32"}]},"endLine":3104},
       // VB 3106: ' Message
{"kind":"invoke","line":3107,"expression":{"kind":"call","line":3107,"target":{"kind":"id","line":3107,"name":"huddmd_flush"},"args":[]},"endLine":3107},{"kind":"invoke","line":3108,"expression":{"kind":"call","line":3108,"target":{"kind":"id","line":3108,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3108,"value":"[f1][xc][y49]YOU HAVE THE POWER STEER"},{"kind":"id","line":3108,"name":"sescrollleft"},{"kind":"literal","line":3108,"value":0}]},"endLine":3108},{"kind":"invoke","line":3109,"expression":{"kind":"call","line":3109,"target":{"kind":"id","line":3109,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3109,"value":"[f1][xc][y49]ING                     "},{"kind":"id","line":3109,"name":"sescrollleft"},{"kind":"literal","line":3109,"value":0}]},"endLine":3109},{"kind":"invoke","line":3110,"expression":{"kind":"call","line":3110,"target":{"kind":"id","line":3110,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3110,"value":"[f1][xc][y49]                        "},{"kind":"id","line":3110,"name":"sescrollleft"},{"kind":"literal","line":3110,"value":0}]},"endLine":3110},{"kind":"invoke","line":3113,"expression":{"kind":"call","line":3113,"target":{"kind":"id","line":3113,"name":"showparts"},"args":[]},"endLine":3113}]}],"otherwise":[],"endLine":3114}],"visibility":null,"endLine":3117},
 // VB 3120: ' Set Upgrade car part lights

 // VB 3121: '
{"kind":"procedure","line":3122,"name":"showparts","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3124: 'AddDebugText "ShowParts()"
{"kind":"if","line":3127,"branches":[{"condition":{"kind":"binary","line":3127,"op":">=","left":{"kind":"call","line":3127,"target":{"kind":"id","line":3127,"name":"aiparts"},"args":[{"kind":"id","line":3127,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3127,"value":1},"temporary":true},"body":[{"kind":"assign","line":3128,"target":{"kind":"member","line":3128,"object":{"kind":"id","line":3128,"name":"lightgo1"},"name":"state"},"value":{"kind":"id","line":3128,"name":"bulboff"},"objectAssignment":false,"endLine":3128},{"kind":"assign","line":3129,"target":{"kind":"member","line":3129,"object":{"kind":"id","line":3129,"name":"lightupgrade1a"},"name":"state"},"value":{"kind":"id","line":3129,"name":"bulbblink"},"objectAssignment":false,"endLine":3129},{"kind":"assign","line":3130,"target":{"kind":"member","line":3130,"object":{"kind":"id","line":3130,"name":"lightupgrade1b"},"name":"state"},"value":{"kind":"id","line":3130,"name":"bulbblink"},"objectAssignment":false,"endLine":3130}]}],"otherwise":[{"kind":"if","line":3132,"branches":[{"condition":{"kind":"binary","line":3132,"op":"and","left":{"kind":"binary","line":3132,"op":">=","left":{"kind":"call","line":3132,"target":{"kind":"id","line":3132,"name":"aipartslit"},"args":[{"kind":"id","line":3132,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3132,"value":1}},"right":{"kind":"binary","line":3132,"op":"=","left":{"kind":"call","line":3132,"target":{"kind":"id","line":3132,"name":"aiparts"},"args":[{"kind":"id","line":3132,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3132,"value":0}},"temporary":true},"body":[{"kind":"assign","line":3133,"target":{"kind":"member","line":3133,"object":{"kind":"id","line":3133,"name":"lightgo1"},"name":"state"},"value":{"kind":"id","line":3133,"name":"bulbblink"},"objectAssignment":false,"endLine":3133}]}],"otherwise":[{"kind":"assign","line":3135,"target":{"kind":"member","line":3135,"object":{"kind":"id","line":3135,"name":"lightgo1"},"name":"state"},"value":{"kind":"id","line":3135,"name":"bulboff"},"objectAssignment":false,"endLine":3135}],"endLine":3136},{"kind":"assign","line":3137,"target":{"kind":"member","line":3137,"object":{"kind":"id","line":3137,"name":"lightupgrade1a"},"name":"state"},"value":{"kind":"id","line":3137,"name":"bulboff"},"objectAssignment":false,"endLine":3137},{"kind":"assign","line":3138,"target":{"kind":"member","line":3138,"object":{"kind":"id","line":3138,"name":"lightupgrade1b"},"name":"state"},"value":{"kind":"id","line":3138,"name":"bulboff"},"objectAssignment":false,"endLine":3138}],"endLine":3139},{"kind":"if","line":3141,"branches":[{"condition":{"kind":"binary","line":3141,"op":">=","left":{"kind":"call","line":3141,"target":{"kind":"id","line":3141,"name":"aiparts"},"args":[{"kind":"id","line":3141,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3141,"value":2},"temporary":true},"body":[{"kind":"assign","line":3142,"target":{"kind":"member","line":3142,"object":{"kind":"id","line":3142,"name":"lightgo2"},"name":"state"},"value":{"kind":"id","line":3142,"name":"bulboff"},"objectAssignment":false,"endLine":3142},{"kind":"assign","line":3143,"target":{"kind":"member","line":3143,"object":{"kind":"id","line":3143,"name":"lightupgrade2"},"name":"state"},"value":{"kind":"id","line":3143,"name":"bulbblink"},"objectAssignment":false,"endLine":3143}]}],"otherwise":[{"kind":"if","line":3145,"branches":[{"condition":{"kind":"binary","line":3145,"op":"and","left":{"kind":"binary","line":3145,"op":">=","left":{"kind":"call","line":3145,"target":{"kind":"id","line":3145,"name":"aipartslit"},"args":[{"kind":"id","line":3145,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3145,"value":2}},"right":{"kind":"binary","line":3145,"op":"=","left":{"kind":"call","line":3145,"target":{"kind":"id","line":3145,"name":"aiparts"},"args":[{"kind":"id","line":3145,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3145,"value":1}},"temporary":true},"body":[{"kind":"assign","line":3146,"target":{"kind":"member","line":3146,"object":{"kind":"id","line":3146,"name":"lightgo2"},"name":"state"},"value":{"kind":"id","line":3146,"name":"bulbblink"},"objectAssignment":false,"endLine":3146}]}],"otherwise":[{"kind":"assign","line":3148,"target":{"kind":"member","line":3148,"object":{"kind":"id","line":3148,"name":"lightgo2"},"name":"state"},"value":{"kind":"id","line":3148,"name":"bulboff"},"objectAssignment":false,"endLine":3148}],"endLine":3149},{"kind":"assign","line":3150,"target":{"kind":"member","line":3150,"object":{"kind":"id","line":3150,"name":"lightupgrade2"},"name":"state"},"value":{"kind":"id","line":3150,"name":"bulboff"},"objectAssignment":false,"endLine":3150}],"endLine":3151},{"kind":"if","line":3153,"branches":[{"condition":{"kind":"binary","line":3153,"op":">=","left":{"kind":"call","line":3153,"target":{"kind":"id","line":3153,"name":"aiparts"},"args":[{"kind":"id","line":3153,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3153,"value":3},"temporary":true},"body":[{"kind":"assign","line":3154,"target":{"kind":"member","line":3154,"object":{"kind":"id","line":3154,"name":"lightgo3"},"name":"state"},"value":{"kind":"id","line":3154,"name":"bulboff"},"objectAssignment":false,"endLine":3154},{"kind":"assign","line":3155,"target":{"kind":"member","line":3155,"object":{"kind":"id","line":3155,"name":"lightupgrade3a"},"name":"state"},"value":{"kind":"id","line":3155,"name":"bulbblink"},"objectAssignment":false,"endLine":3155},{"kind":"assign","line":3156,"target":{"kind":"member","line":3156,"object":{"kind":"id","line":3156,"name":"lightupgrade3b"},"name":"state"},"value":{"kind":"id","line":3156,"name":"bulbblink"},"objectAssignment":false,"endLine":3156},{"kind":"assign","line":3157,"target":{"kind":"member","line":3157,"object":{"kind":"id","line":3157,"name":"lightupgrade3c"},"name":"state"},"value":{"kind":"id","line":3157,"name":"bulbblink"},"objectAssignment":false,"endLine":3157},{"kind":"assign","line":3158,"target":{"kind":"member","line":3158,"object":{"kind":"id","line":3158,"name":"lightupgrade3d"},"name":"state"},"value":{"kind":"id","line":3158,"name":"bulbblink"},"objectAssignment":false,"endLine":3158}]}],"otherwise":[{"kind":"if","line":3160,"branches":[{"condition":{"kind":"binary","line":3160,"op":"and","left":{"kind":"binary","line":3160,"op":">=","left":{"kind":"call","line":3160,"target":{"kind":"id","line":3160,"name":"aipartslit"},"args":[{"kind":"id","line":3160,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3160,"value":3}},"right":{"kind":"binary","line":3160,"op":"=","left":{"kind":"call","line":3160,"target":{"kind":"id","line":3160,"name":"aiparts"},"args":[{"kind":"id","line":3160,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3160,"value":2}},"temporary":true},"body":[{"kind":"assign","line":3161,"target":{"kind":"member","line":3161,"object":{"kind":"id","line":3161,"name":"lightgo3"},"name":"state"},"value":{"kind":"id","line":3161,"name":"bulbblink"},"objectAssignment":false,"endLine":3161}]}],"otherwise":[{"kind":"assign","line":3163,"target":{"kind":"member","line":3163,"object":{"kind":"id","line":3163,"name":"lightgo3"},"name":"state"},"value":{"kind":"id","line":3163,"name":"bulboff"},"objectAssignment":false,"endLine":3163}],"endLine":3164},{"kind":"assign","line":3165,"target":{"kind":"member","line":3165,"object":{"kind":"id","line":3165,"name":"lightupgrade3a"},"name":"state"},"value":{"kind":"id","line":3165,"name":"bulboff"},"objectAssignment":false,"endLine":3165},{"kind":"assign","line":3166,"target":{"kind":"member","line":3166,"object":{"kind":"id","line":3166,"name":"lightupgrade3b"},"name":"state"},"value":{"kind":"id","line":3166,"name":"bulboff"},"objectAssignment":false,"endLine":3166},{"kind":"assign","line":3167,"target":{"kind":"member","line":3167,"object":{"kind":"id","line":3167,"name":"lightupgrade3c"},"name":"state"},"value":{"kind":"id","line":3167,"name":"bulboff"},"objectAssignment":false,"endLine":3167},{"kind":"assign","line":3168,"target":{"kind":"member","line":3168,"object":{"kind":"id","line":3168,"name":"lightupgrade3d"},"name":"state"},"value":{"kind":"id","line":3168,"name":"bulboff"},"objectAssignment":false,"endLine":3168}],"endLine":3169},{"kind":"if","line":3171,"branches":[{"condition":{"kind":"binary","line":3171,"op":">=","left":{"kind":"call","line":3171,"target":{"kind":"id","line":3171,"name":"aiparts"},"args":[{"kind":"id","line":3171,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3171,"value":4},"temporary":true},"body":[{"kind":"assign","line":3172,"target":{"kind":"member","line":3172,"object":{"kind":"id","line":3172,"name":"lightgo4"},"name":"state"},"value":{"kind":"id","line":3172,"name":"bulboff"},"objectAssignment":false,"endLine":3172},{"kind":"assign","line":3173,"target":{"kind":"member","line":3173,"object":{"kind":"id","line":3173,"name":"lightupgrade4"},"name":"state"},"value":{"kind":"id","line":3173,"name":"bulbblink"},"objectAssignment":false,"endLine":3173}]}],"otherwise":[{"kind":"if","line":3175,"branches":[{"condition":{"kind":"binary","line":3175,"op":"and","left":{"kind":"binary","line":3175,"op":">=","left":{"kind":"call","line":3175,"target":{"kind":"id","line":3175,"name":"aipartslit"},"args":[{"kind":"id","line":3175,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3175,"value":4}},"right":{"kind":"binary","line":3175,"op":"=","left":{"kind":"call","line":3175,"target":{"kind":"id","line":3175,"name":"aiparts"},"args":[{"kind":"id","line":3175,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3175,"value":3}},"temporary":true},"body":[{"kind":"assign","line":3176,"target":{"kind":"member","line":3176,"object":{"kind":"id","line":3176,"name":"lightgo4"},"name":"state"},"value":{"kind":"id","line":3176,"name":"bulbblink"},"objectAssignment":false,"endLine":3176}]}],"otherwise":[{"kind":"assign","line":3178,"target":{"kind":"member","line":3178,"object":{"kind":"id","line":3178,"name":"lightgo4"},"name":"state"},"value":{"kind":"id","line":3178,"name":"bulboff"},"objectAssignment":false,"endLine":3178}],"endLine":3179},{"kind":"assign","line":3180,"target":{"kind":"member","line":3180,"object":{"kind":"id","line":3180,"name":"lightupgrade4"},"name":"state"},"value":{"kind":"id","line":3180,"name":"bulboff"},"objectAssignment":false,"endLine":3180}],"endLine":3181},{"kind":"if","line":3183,"branches":[{"condition":{"kind":"binary","line":3183,"op":">=","left":{"kind":"call","line":3183,"target":{"kind":"id","line":3183,"name":"aiparts"},"args":[{"kind":"id","line":3183,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3183,"value":5},"temporary":true},"body":[{"kind":"assign","line":3184,"target":{"kind":"member","line":3184,"object":{"kind":"id","line":3184,"name":"lightgo5"},"name":"state"},"value":{"kind":"id","line":3184,"name":"bulboff"},"objectAssignment":false,"endLine":3184},{"kind":"assign","line":3185,"target":{"kind":"member","line":3185,"object":{"kind":"id","line":3185,"name":"lightupgrade5"},"name":"state"},"value":{"kind":"id","line":3185,"name":"bulbblink"},"objectAssignment":false,"endLine":3185}]}],"otherwise":[{"kind":"if","line":3187,"branches":[{"condition":{"kind":"binary","line":3187,"op":"and","left":{"kind":"binary","line":3187,"op":">=","left":{"kind":"call","line":3187,"target":{"kind":"id","line":3187,"name":"aipartslit"},"args":[{"kind":"id","line":3187,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3187,"value":5}},"right":{"kind":"binary","line":3187,"op":"=","left":{"kind":"call","line":3187,"target":{"kind":"id","line":3187,"name":"aiparts"},"args":[{"kind":"id","line":3187,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":3187,"value":4}},"temporary":true},"body":[{"kind":"assign","line":3188,"target":{"kind":"member","line":3188,"object":{"kind":"id","line":3188,"name":"lightgo5"},"name":"state"},"value":{"kind":"id","line":3188,"name":"bulbblink"},"objectAssignment":false,"endLine":3188}]}],"otherwise":[{"kind":"assign","line":3190,"target":{"kind":"member","line":3190,"object":{"kind":"id","line":3190,"name":"lightgo5"},"name":"state"},"value":{"kind":"id","line":3190,"name":"bulboff"},"objectAssignment":false,"endLine":3190}],"endLine":3191},{"kind":"assign","line":3192,"target":{"kind":"member","line":3192,"object":{"kind":"id","line":3192,"name":"lightupgrade5"},"name":"state"},"value":{"kind":"id","line":3192,"name":"bulboff"},"objectAssignment":false,"endLine":3192}],"endLine":3193}],"visibility":null,"endLine":3195},
 // VB 3199: ' ------------------------------------------------------------------------------------------------ 

 // VB 3200: ' OffRoad

 // VB 3201: ' ------------------------------------------------------------------------------------------------ 

 // VB 3203: ' Add Special points for OffRoad

 // VB 3204: '
{"kind":"procedure","line":3205,"name":"addoffroadpoints","procedureKind":"sub","mode":null,"params":[{"name":"points","byval":false}],"body":[
   // VB 3207: 'AddDebugText "AddOffRoadPoints(" & points & ")"
{"kind":"if","line":3209,"branches":[{"condition":{"kind":"binary","line":3209,"op":"=","left":{"kind":"id","line":3209,"name":"fptilted"},"right":{"kind":"id","line":3209,"name":"false"},"temporary":true},"body":[
       // VB 3211: ' add the points to the current players score variable	
{"kind":"assign","line":3212,"target":{"kind":"id","line":3212,"name":"aioffroadpoints"},"value":{"kind":"binary","line":3212,"op":"+","left":{"kind":"id","line":3212,"name":"aioffroadpoints"},"right":{"kind":"id","line":3212,"name":"points"}},"objectAssignment":false,"endLine":3212},{"kind":"invoke","line":3213,"expression":{"kind":"call","line":3213,"target":{"kind":"id","line":3213,"name":"updatedmd"},"args":[]},"endLine":3213}]}],"otherwise":[],"endLine":3215}],"visibility":null,"endLine":3216},
 // VB 3218: ' Start Off-Road immediately or after Turbo Mode end

 // VB 3219: '
{"kind":"procedure","line":3220,"name":"startoffroad","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3222: 'AddDebugText "StartOffroad()"
{"kind":"if","line":3225,"branches":[{"condition":{"kind":"binary","line":3225,"op":"=","left":{"kind":"id","line":3225,"name":"bturbomodeactive"},"right":{"kind":"id","line":3225,"name":"false"},"temporary":true},"body":[{"kind":"invoke","line":3226,"expression":{"kind":"call","line":3226,"target":{"kind":"id","line":3226,"name":"startoffroadreally"},"args":[]},"endLine":3226}]}],"otherwise":[{"kind":"assign","line":3228,"target":{"kind":"id","line":3228,"name":"bturbomodelaunchoffroad"},"value":{"kind":"id","line":3228,"name":"true"},"objectAssignment":false,"endLine":3228}],"endLine":3229}],"visibility":null,"endLine":3230},
 // VB 3233: ' Start Off-Road

 // VB 3234: '
{"kind":"procedure","line":3235,"name":"startoffroadreally","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3237: 'AddDebugText "StartOffroadReally()"
{"kind":"assign","line":3239,"target":{"kind":"id","line":3239,"name":"boffroadactive"},"value":{"kind":"id","line":3239,"name":"true"},"objectAssignment":false,"endLine":3239},{"kind":"assign","line":3240,"target":{"kind":"id","line":3240,"name":"aioffroadcounter"},"value":{"kind":"literal","line":3240,"value":25},"objectAssignment":false,"endLine":3240},{"kind":"assign","line":3242,"target":{"kind":"member","line":3242,"object":{"kind":"id","line":3242,"name":"timeroffroad"},"name":"interval"},"value":{"kind":"literal","line":3242,"value":25000},"objectAssignment":false,"endLine":3242},{"kind":"assign","line":3243,"target":{"kind":"member","line":3243,"object":{"kind":"id","line":3243,"name":"timeroffroad"},"name":"enabled"},"value":{"kind":"id","line":3243,"name":"true"},"objectAssignment":false,"endLine":3243},{"kind":"assign","line":3245,"target":{"kind":"member","line":3245,"object":{"kind":"id","line":3245,"name":"timeroffroadcounter"},"name":"interval"},"value":{"kind":"literal","line":3245,"value":2000},"objectAssignment":false,"endLine":3245},{"kind":"assign","line":3246,"target":{"kind":"member","line":3246,"object":{"kind":"id","line":3246,"name":"timeroffroadcounter"},"name":"enabled"},"value":{"kind":"id","line":3246,"name":"true"},"objectAssignment":false,"endLine":3246},
   // VB 3248: ' Dmd

   // VB 3249: '	HudDmd_Flush

   // VB 3250: '	HudDmd_Queue "[f1][xc][y49]GO FOR SOME OFF-ROAD", deScrollLeft , 1000

   // VB 3251: '	HudDmd_Queue " ", deScrollLeft , 1000
{"kind":"invoke","line":3252,"expression":{"kind":"call","line":3252,"target":{"kind":"member","line":3252,"object":{"kind":"id","line":3252,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":3252},{"kind":"assign","line":3253,"target":{"kind":"member","line":3253,"object":{"kind":"id","line":3253,"name":"huddmd"},"name":"text"},"value":{"kind":"literal","line":3253,"value":""},"objectAssignment":false,"endLine":3253},{"kind":"invoke","line":3254,"expression":{"kind":"call","line":3254,"target":{"kind":"member","line":3254,"object":{"kind":"id","line":3254,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"literal","line":3254,"value":"[na][f1][xc][y49]GO FOR SOME OFF-ROAD"},{"kind":"id","line":3254,"name":"descrollleft"},{"kind":"literal","line":3254,"value":1000},{"kind":"id","line":3254,"name":"true"}]},"endLine":3254},{"kind":"invoke","line":3255,"expression":{"kind":"call","line":3255,"target":{"kind":"member","line":3255,"object":{"kind":"id","line":3255,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"literal","line":3255,"value":" "},{"kind":"id","line":3255,"name":"descrollleft"},{"kind":"literal","line":3255,"value":1000},{"kind":"id","line":3255,"name":"true"}]},"endLine":3255},
   // VB 3257: ' Music
{"kind":"invoke","line":3258,"expression":{"kind":"call","line":3258,"target":{"kind":"id","line":3258,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3258,"value":"music_offroad_start_55"},{"kind":"id","line":3258,"name":"true"},{"kind":"id","line":3258,"name":"false"}]},"endLine":3258},{"kind":"invoke","line":3259,"expression":{"kind":"call","line":3259,"target":{"kind":"id","line":3259,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3259,"value":"music_offroads_loop_57"},{"kind":"id","line":3259,"name":"false"},{"kind":"id","line":3259,"name":"true"}]},"endLine":3259}],"visibility":null,"endLine":3261},
 // VB 3264: ' Timer Off-Road event

 // VB 3265: '
{"kind":"procedure","line":3266,"name":"timeroffroad_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3268: 'AddDebugText "TimerOffroad_Expired()"
{"kind":"assign","line":3270,"target":{"kind":"member","line":3270,"object":{"kind":"id","line":3270,"name":"timeroffroad"},"name":"enabled"},"value":{"kind":"id","line":3270,"name":"false"},"objectAssignment":false,"endLine":3270},{"kind":"assign","line":3272,"target":{"kind":"id","line":3272,"name":"boffroadactive"},"value":{"kind":"id","line":3272,"name":"false"},"objectAssignment":false,"endLine":3272},{"kind":"assign","line":3273,"target":{"kind":"id","line":3273,"name":"aioffroadcounter"},"value":{"kind":"literal","line":3273,"value":0},"objectAssignment":false,"endLine":3273},
   // VB 3275: ' Show end message
{"kind":"invoke","line":3276,"expression":{"kind":"call","line":3276,"target":{"kind":"id","line":3276,"name":"huddmd_flush"},"args":[]},"endLine":3276},{"kind":"if","line":3277,"branches":[{"condition":{"kind":"binary","line":3277,"op":"=","left":{"kind":"id","line":3277,"name":"aioffroadpoints"},"right":{"kind":"literal","line":3277,"value":0},"temporary":true},"body":[{"kind":"invoke","line":3278,"expression":{"kind":"call","line":3278,"target":{"kind":"id","line":3278,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3278,"value":"[f1][xc][y49]TIME OUT - NO BONUS"},{"kind":"id","line":3278,"name":"denone"},{"kind":"literal","line":3278,"value":1500}]},"endLine":3278}]}],"otherwise":[{"kind":"invoke","line":3280,"expression":{"kind":"call","line":3280,"target":{"kind":"id","line":3280,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3280,"value":"[f1][xc][y49]OFFROAD TOTAL"},{"kind":"id","line":3280,"name":"denone"},{"kind":"literal","line":3280,"value":1000}]},"endLine":3280},{"kind":"invoke","line":3281,"expression":{"kind":"call","line":3281,"target":{"kind":"id","line":3281,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3281,"value":"[f1][xc][y49]OFFROAD TOTAL"},{"kind":"id","line":3281,"name":"dewiperight"},{"kind":"literal","line":3281,"value":500}]},"endLine":3281},{"kind":"invoke","line":3282,"expression":{"kind":"call","line":3282,"target":{"kind":"id","line":3282,"name":"huddmd_queue"},"args":[{"kind":"binary","line":3282,"op":"&","left":{"kind":"binary","line":3282,"op":"&","left":{"kind":"binary","line":3282,"op":"&","left":{"kind":"binary","line":3282,"op":"&","left":{"kind":"literal","line":3282,"value":"[b][f1][xc][y49]"},"right":{"kind":"call","line":3282,"target":{"kind":"id","line":3282,"name":"cstr"},"args":[{"kind":"id","line":3282,"name":"aioffroadpoints"}]}},"right":{"kind":"literal","line":3282,"value":"[f1][xc][y49]"}},"right":{"kind":"call","line":3282,"target":{"kind":"id","line":3282,"name":"getseparator"},"args":[{"kind":"call","line":3282,"target":{"kind":"id","line":3282,"name":"cstr"},"args":[{"kind":"id","line":3282,"name":"aioffroadpoints"}]},{"kind":"call","line":3282,"target":{"kind":"id","line":3282,"name":"len"},"args":[{"kind":"call","line":3282,"target":{"kind":"id","line":3282,"name":"cstr"},"args":[{"kind":"id","line":3282,"name":"aioffroadpoints"}]}]}]}},"right":{"kind":"literal","line":3282,"value":"[/b]"}},{"kind":"id","line":3282,"name":"denone"},{"kind":"literal","line":3282,"value":1500}]},"endLine":3282}],"endLine":3283},
   // VB 3285: ' Music
{"kind":"invoke","line":3286,"expression":{"kind":"call","line":3286,"target":{"kind":"id","line":3286,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3286,"value":"music_offroads_end_59"},{"kind":"id","line":3286,"name":"true"},{"kind":"id","line":3286,"name":"false"}]},"endLine":3286},{"kind":"if","line":3289,"branches":[{"condition":{"kind":"binary","line":3289,"op":"=","left":{"kind":"id","line":3289,"name":"boffroadlaunchturbomode"},"right":{"kind":"id","line":3289,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":3290,"target":{"kind":"id","line":3290,"name":"boffroadlaunchturbomode"},"value":{"kind":"id","line":3290,"name":"false"},"objectAssignment":false,"endLine":3290},{"kind":"invoke","line":3291,"expression":{"kind":"call","line":3291,"target":{"kind":"id","line":3291,"name":"startturbomodereally"},"args":[]},"endLine":3291}]}],"otherwise":[
     // VB 3294: ' Restart main music
{"kind":"invoke","line":3295,"expression":{"kind":"call","line":3295,"target":{"kind":"id","line":3295,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3295,"value":"music_ingame_start_02"},{"kind":"id","line":3295,"name":"false"},{"kind":"id","line":3295,"name":"false"}]},"endLine":3295},{"kind":"invoke","line":3296,"expression":{"kind":"call","line":3296,"target":{"kind":"id","line":3296,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3296,"value":"music_ingame_loop_05"},{"kind":"id","line":3296,"name":"false"},{"kind":"id","line":3296,"name":"true"}]},"endLine":3296}],"endLine":3297}],"visibility":null,"endLine":3299},{"kind":"procedure","line":3301,"name":"timeroffroadcounter_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3303: 'AddDebugText "TimerOffroadCounter_Expired()"
{"kind":"assign","line":3305,"target":{"kind":"member","line":3305,"object":{"kind":"id","line":3305,"name":"timeroffroadcounter"},"name":"enabled"},"value":{"kind":"id","line":3305,"name":"false"},"objectAssignment":false,"endLine":3305},{"kind":"if","line":3307,"branches":[{"condition":{"kind":"binary","line":3307,"op":"=","left":{"kind":"id","line":3307,"name":"boffroadactive"},"right":{"kind":"id","line":3307,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":3308,"target":{"kind":"id","line":3308,"name":"aioffroadcounter"},"value":{"kind":"binary","line":3308,"op":"-","left":{"kind":"id","line":3308,"name":"aioffroadcounter"},"right":{"kind":"literal","line":3308,"value":1}},"objectAssignment":false,"endLine":3308},{"kind":"invoke","line":3309,"expression":{"kind":"call","line":3309,"target":{"kind":"id","line":3309,"name":"updatedmd"},"args":[]},"endLine":3309},{"kind":"if","line":3311,"branches":[{"condition":{"kind":"binary","line":3311,"op":">","left":{"kind":"id","line":3311,"name":"aioffroadcounter"},"right":{"kind":"literal","line":3311,"value":0},"temporary":true},"body":[{"kind":"assign","line":3312,"target":{"kind":"member","line":3312,"object":{"kind":"id","line":3312,"name":"timeroffroadcounter"},"name":"interval"},"value":{"kind":"literal","line":3312,"value":1000},"objectAssignment":false,"endLine":3312},{"kind":"assign","line":3313,"target":{"kind":"member","line":3313,"object":{"kind":"id","line":3313,"name":"timeroffroadcounter"},"name":"enabled"},"value":{"kind":"id","line":3313,"name":"true"},"objectAssignment":false,"endLine":3313}]}],"otherwise":[],"endLine":3314}]}],"otherwise":[],"endLine":3316}],"visibility":null,"endLine":3319},
 // VB 3322: ' ------------------------------------------------------------------------------------------------ 

 // VB 3323: ' TurboMode

 // VB 3324: ' ------------------------------------------------------------------------------------------------ 

 // VB 3326: ' Add Special points for Turbo Mode

 // VB 3327: '
{"kind":"procedure","line":3328,"name":"addturbomodepoints","procedureKind":"sub","mode":null,"params":[{"name":"points","byval":false}],"body":[
   // VB 3330: 'AddDebugText "AddTurboModePoints(" & points & ")"
{"kind":"if","line":3332,"branches":[{"condition":{"kind":"binary","line":3332,"op":"=","left":{"kind":"id","line":3332,"name":"fptilted"},"right":{"kind":"id","line":3332,"name":"false"},"temporary":true},"body":[
       // VB 3334: ' add the points to the current players score variable	
{"kind":"assign","line":3335,"target":{"kind":"id","line":3335,"name":"aiturbomodepoints"},"value":{"kind":"binary","line":3335,"op":"+","left":{"kind":"id","line":3335,"name":"aiturbomodepoints"},"right":{"kind":"id","line":3335,"name":"points"}},"objectAssignment":false,"endLine":3335}]}],"otherwise":[],"endLine":3337}],"visibility":null,"endLine":3338},{"kind":"procedure","line":3341,"name":"checkturbomode","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3343: 'AddDebugText "CheckTurboMode()"
{"kind":"if","line":3345,"branches":[{"condition":{"kind":"binary","line":3345,"op":"=","left":{"kind":"call","line":3345,"target":{"kind":"id","line":3345,"name":"abgoal"},"args":[{"kind":"id","line":3345,"name":"icurrentplayer"}]},"right":{"kind":"id","line":3345,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":3346,"target":{"kind":"call","line":3346,"target":{"kind":"id","line":3346,"name":"abgoal"},"args":[{"kind":"id","line":3346,"name":"icurrentplayer"}]},"value":{"kind":"id","line":3346,"name":"false"},"objectAssignment":false,"endLine":3346},{"kind":"invoke","line":3348,"expression":{"kind":"call","line":3348,"target":{"kind":"id","line":3348,"name":"startturbomode"},"args":[]},"endLine":3348}]}],"otherwise":[],"endLine":3349}],"visibility":null,"endLine":3351},
 // VB 3353: ' Start Turbo Mode immediately or after Off-Road end

 // VB 3354: '
{"kind":"procedure","line":3355,"name":"startturbomode","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3357: 'AddDebugText "StartTurboMode()"
{"kind":"if","line":3359,"branches":[{"condition":{"kind":"binary","line":3359,"op":"=","left":{"kind":"id","line":3359,"name":"boffroadactive"},"right":{"kind":"id","line":3359,"name":"false"},"temporary":true},"body":[{"kind":"invoke","line":3360,"expression":{"kind":"call","line":3360,"target":{"kind":"id","line":3360,"name":"startturbomodereally"},"args":[]},"endLine":3360}]}],"otherwise":[{"kind":"assign","line":3362,"target":{"kind":"id","line":3362,"name":"boffroadlaunchturbomode"},"value":{"kind":"id","line":3362,"name":"true"},"objectAssignment":false,"endLine":3362}],"endLine":3363}],"visibility":null,"endLine":3364},
 // VB 3367: ' Start Turbo Mode

 // VB 3368: '
{"kind":"procedure","line":3369,"name":"startturbomodereally","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3371: 'AddDebugText "StartTurboModeReally()"
{"kind":"assign","line":3373,"target":{"kind":"id","line":3373,"name":"bturbomodeactive"},"value":{"kind":"id","line":3373,"name":"true"},"objectAssignment":false,"endLine":3373},{"kind":"assign","line":3375,"target":{"kind":"member","line":3375,"object":{"kind":"id","line":3375,"name":"timerturbomode"},"name":"interval"},"value":{"kind":"literal","line":3375,"value":30000},"objectAssignment":false,"endLine":3375},{"kind":"assign","line":3376,"target":{"kind":"member","line":3376,"object":{"kind":"id","line":3376,"name":"timerturbomode"},"name":"enabled"},"value":{"kind":"id","line":3376,"name":"true"},"objectAssignment":false,"endLine":3376},{"kind":"assign","line":3378,"target":{"kind":"member","line":3378,"object":{"kind":"id","line":3378,"name":"timerturbomodecounter"},"name":"interval"},"value":{"kind":"literal","line":3378,"value":2000},"objectAssignment":false,"endLine":3378},{"kind":"assign","line":3379,"target":{"kind":"member","line":3379,"object":{"kind":"id","line":3379,"name":"timerturbomodecounter"},"name":"enabled"},"value":{"kind":"id","line":3379,"name":"true"},"objectAssignment":false,"endLine":3379},{"kind":"assign","line":3381,"target":{"kind":"id","line":3381,"name":"aiturbomodecounter"},"value":{"kind":"literal","line":3381,"value":30},"objectAssignment":false,"endLine":3381},{"kind":"assign","line":3383,"target":{"kind":"member","line":3383,"object":{"kind":"id","line":3383,"name":"lightgoal"},"name":"state"},"value":{"kind":"id","line":3383,"name":"bulbon"},"objectAssignment":false,"endLine":3383},
   // VB 3385: ' Dmd
{"kind":"invoke","line":3386,"expression":{"kind":"call","line":3386,"target":{"kind":"member","line":3386,"object":{"kind":"id","line":3386,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":3386},{"kind":"assign","line":3387,"target":{"kind":"member","line":3387,"object":{"kind":"id","line":3387,"name":"huddmd"},"name":"text"},"value":{"kind":"literal","line":3387,"value":"[na]"},"objectAssignment":false,"endLine":3387},{"kind":"invoke","line":3388,"expression":{"kind":"call","line":3388,"target":{"kind":"member","line":3388,"object":{"kind":"id","line":3388,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"literal","line":3388,"value":"[f1][xc][y49]LOOPS AND TRAPS SCORE 5000000"},{"kind":"id","line":3388,"name":"descrollleft"},{"kind":"literal","line":3388,"value":1000},{"kind":"id","line":3388,"name":"true"}]},"endLine":3388},{"kind":"invoke","line":3389,"expression":{"kind":"call","line":3389,"target":{"kind":"member","line":3389,"object":{"kind":"id","line":3389,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"literal","line":3389,"value":" "},{"kind":"id","line":3389,"name":"descrollleft"},{"kind":"literal","line":3389,"value":1000},{"kind":"id","line":3389,"name":"true"}]},"endLine":3389},
   // VB 3391: ' Music

   // VB 3392: 'FPR_PlayInterMusic "inter_goal_45"
{"kind":"invoke","line":3393,"expression":{"kind":"call","line":3393,"target":{"kind":"id","line":3393,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3393,"value":"inter_goal_45"},{"kind":"id","line":3393,"name":"true"},{"kind":"id","line":3393,"name":"false"}]},"endLine":3393},{"kind":"invoke","line":3394,"expression":{"kind":"call","line":3394,"target":{"kind":"id","line":3394,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3394,"value":"music_turbomode_start_33"},{"kind":"id","line":3394,"name":"false"},{"kind":"id","line":3394,"name":"false"}]},"endLine":3394},{"kind":"invoke","line":3395,"expression":{"kind":"call","line":3395,"target":{"kind":"id","line":3395,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3395,"value":"music_turbomode_loop_34"},{"kind":"id","line":3395,"name":"false"},{"kind":"id","line":3395,"name":"true"}]},"endLine":3395}],"visibility":null,"endLine":3397},
 // VB 3400: ' Timer Turbo Mode event

 // VB 3401: '
{"kind":"procedure","line":3402,"name":"timerturbomode_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3404: 'AddDebugText "TimerTurboMode_Expired()"

   // VB 3406: ' Disable timer
{"kind":"assign","line":3407,"target":{"kind":"member","line":3407,"object":{"kind":"id","line":3407,"name":"timerturbomode"},"name":"enabled"},"value":{"kind":"id","line":3407,"name":"false"},"objectAssignment":false,"endLine":3407},
   // VB 3409: ' Stop Turbo Mode		
{"kind":"assign","line":3410,"target":{"kind":"id","line":3410,"name":"bturbomodeactive"},"value":{"kind":"id","line":3410,"name":"false"},"objectAssignment":false,"endLine":3410},
   // VB 3412: ' Reset aiGears and aiPlaces
{"kind":"assign","line":3413,"target":{"kind":"call","line":3413,"target":{"kind":"id","line":3413,"name":"aigears"},"args":[{"kind":"id","line":3413,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3413,"value":1},"objectAssignment":false,"endLine":3413},{"kind":"assign","line":3414,"target":{"kind":"call","line":3414,"target":{"kind":"id","line":3414,"name":"aiplaces"},"args":[{"kind":"id","line":3414,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3414,"value":11},"objectAssignment":false,"endLine":3414},{"kind":"assign","line":3415,"target":{"kind":"call","line":3415,"target":{"kind":"id","line":3415,"name":"aiplaceslit"},"args":[{"kind":"id","line":3415,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3415,"value":11},"objectAssignment":false,"endLine":3415},
   // VB 3417: ' Unlit turbo mode (abGoal)	
{"kind":"assign","line":3418,"target":{"kind":"call","line":3418,"target":{"kind":"id","line":3418,"name":"abgoal"},"args":[{"kind":"id","line":3418,"name":"icurrentplayer"}]},"value":{"kind":"id","line":3418,"name":"false"},"objectAssignment":false,"endLine":3418},
   // VB 3420: ' Update lights
{"kind":"invoke","line":3421,"expression":{"kind":"call","line":3421,"target":{"kind":"id","line":3421,"name":"showgears"},"args":[]},"endLine":3421},{"kind":"invoke","line":3422,"expression":{"kind":"call","line":3422,"target":{"kind":"id","line":3422,"name":"showplaces"},"args":[]},"endLine":3422},{"kind":"invoke","line":3423,"expression":{"kind":"call","line":3423,"target":{"kind":"id","line":3423,"name":"showgoal"},"args":[]},"endLine":3423},
   // VB 3425: ' Show end message
{"kind":"invoke","line":3426,"expression":{"kind":"call","line":3426,"target":{"kind":"id","line":3426,"name":"huddmd_flush"},"args":[]},"endLine":3426},{"kind":"if","line":3427,"branches":[{"condition":{"kind":"binary","line":3427,"op":"=","left":{"kind":"id","line":3427,"name":"aiturbomodepoints"},"right":{"kind":"literal","line":3427,"value":0},"temporary":true},"body":[{"kind":"invoke","line":3428,"expression":{"kind":"call","line":3428,"target":{"kind":"id","line":3428,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3428,"value":"[f1][xc][y49]TIME OUT - NO BONUS"},{"kind":"id","line":3428,"name":"denone"},{"kind":"literal","line":3428,"value":1500}]},"endLine":3428}]}],"otherwise":[{"kind":"invoke","line":3430,"expression":{"kind":"call","line":3430,"target":{"kind":"id","line":3430,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3430,"value":"[f1][xc][y49]TURBO MODE TOTAL"},{"kind":"id","line":3430,"name":"denone"},{"kind":"literal","line":3430,"value":1000}]},"endLine":3430},{"kind":"invoke","line":3431,"expression":{"kind":"call","line":3431,"target":{"kind":"id","line":3431,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3431,"value":"[f1][xc][y49]TURBO MODE TOTAL"},{"kind":"id","line":3431,"name":"dewiperight"},{"kind":"literal","line":3431,"value":500}]},"endLine":3431},{"kind":"invoke","line":3432,"expression":{"kind":"call","line":3432,"target":{"kind":"id","line":3432,"name":"huddmd_queue"},"args":[{"kind":"binary","line":3432,"op":"&","left":{"kind":"binary","line":3432,"op":"&","left":{"kind":"binary","line":3432,"op":"&","left":{"kind":"binary","line":3432,"op":"&","left":{"kind":"literal","line":3432,"value":"[b][f1][xc][y49]"},"right":{"kind":"call","line":3432,"target":{"kind":"id","line":3432,"name":"cstr"},"args":[{"kind":"id","line":3432,"name":"aiturbomodepoints"}]}},"right":{"kind":"literal","line":3432,"value":"[f1][xc][y49]"}},"right":{"kind":"call","line":3432,"target":{"kind":"id","line":3432,"name":"getseparator"},"args":[{"kind":"call","line":3432,"target":{"kind":"id","line":3432,"name":"cstr"},"args":[{"kind":"id","line":3432,"name":"aiturbomodepoints"}]},{"kind":"call","line":3432,"target":{"kind":"id","line":3432,"name":"len"},"args":[{"kind":"call","line":3432,"target":{"kind":"id","line":3432,"name":"cstr"},"args":[{"kind":"id","line":3432,"name":"aiturbomodepoints"}]}]}]}},"right":{"kind":"literal","line":3432,"value":"[/b]"}},{"kind":"id","line":3432,"name":"denone"},{"kind":"literal","line":3432,"value":1500}]},"endLine":3432}],"endLine":3433},
   // VB 3435: ' Music
{"kind":"invoke","line":3436,"expression":{"kind":"call","line":3436,"target":{"kind":"id","line":3436,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3436,"value":"music_turbomode_end_35"},{"kind":"id","line":3436,"name":"true"},{"kind":"id","line":3436,"name":"false"}]},"endLine":3436},
   // VB 3439: ' Check If we must launch Off-Road
{"kind":"if","line":3440,"branches":[{"condition":{"kind":"binary","line":3440,"op":"=","left":{"kind":"id","line":3440,"name":"bturbomodelaunchoffroad"},"right":{"kind":"id","line":3440,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":3441,"target":{"kind":"id","line":3441,"name":"bturbomodelaunchoffroad"},"value":{"kind":"id","line":3441,"name":"false"},"objectAssignment":false,"endLine":3441},{"kind":"invoke","line":3443,"expression":{"kind":"call","line":3443,"target":{"kind":"id","line":3443,"name":"startoffroadreally"},"args":[]},"endLine":3443}]}],"otherwise":[
     // VB 3446: ' Restart main music
{"kind":"invoke","line":3447,"expression":{"kind":"call","line":3447,"target":{"kind":"id","line":3447,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3447,"value":"music_ingame_start_02"},{"kind":"id","line":3447,"name":"false"},{"kind":"id","line":3447,"name":"false"}]},"endLine":3447},{"kind":"invoke","line":3448,"expression":{"kind":"call","line":3448,"target":{"kind":"id","line":3448,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3448,"value":"music_ingame_loop_05"},{"kind":"id","line":3448,"name":"false"},{"kind":"id","line":3448,"name":"true"}]},"endLine":3448}],"endLine":3450}],"visibility":null,"endLine":3452},{"kind":"procedure","line":3454,"name":"timerturbomodecounter_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3456: 'AddDebugText "TimerTurboMode_Expired()"

   // VB 3458: ' Disable timer
{"kind":"assign","line":3459,"target":{"kind":"member","line":3459,"object":{"kind":"id","line":3459,"name":"timerturbomodecounter"},"name":"enabled"},"value":{"kind":"id","line":3459,"name":"false"},"objectAssignment":false,"endLine":3459},{"kind":"if","line":3462,"branches":[{"condition":{"kind":"binary","line":3462,"op":"=","left":{"kind":"id","line":3462,"name":"bturbomodeactive"},"right":{"kind":"id","line":3462,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":3463,"target":{"kind":"id","line":3463,"name":"aiturbomodecounter"},"value":{"kind":"binary","line":3463,"op":"-","left":{"kind":"id","line":3463,"name":"aiturbomodecounter"},"right":{"kind":"literal","line":3463,"value":1}},"objectAssignment":false,"endLine":3463},{"kind":"invoke","line":3464,"expression":{"kind":"call","line":3464,"target":{"kind":"id","line":3464,"name":"updatedmd"},"args":[]},"endLine":3464},{"kind":"if","line":3466,"branches":[{"condition":{"kind":"binary","line":3466,"op":">","left":{"kind":"id","line":3466,"name":"aiturbomodecounter"},"right":{"kind":"literal","line":3466,"value":0},"temporary":true},"body":[{"kind":"assign","line":3467,"target":{"kind":"member","line":3467,"object":{"kind":"id","line":3467,"name":"timerturbomodecounter"},"name":"interval"},"value":{"kind":"literal","line":3467,"value":1000},"objectAssignment":false,"endLine":3467},{"kind":"assign","line":3468,"target":{"kind":"member","line":3468,"object":{"kind":"id","line":3468,"name":"timerturbomodecounter"},"name":"enabled"},"value":{"kind":"id","line":3468,"name":"true"},"objectAssignment":false,"endLine":3468}]}],"otherwise":[],"endLine":3469}]}],"otherwise":[],"endLine":3471}],"visibility":null,"endLine":3472},
 // VB 3479: ' ------------------------------------------------------------------------------------------------ 

 // VB 3480: ' Goal

 // VB 3481: ' ------------------------------------------------------------------------------------------------ 

 // VB 3483: ' Set Goal light

 // VB 3484: '
{"kind":"procedure","line":3485,"name":"showgoal","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3487: 'AddDebugText "ShowGoal()"
{"kind":"if","line":3489,"branches":[{"condition":{"kind":"binary","line":3489,"op":"=","left":{"kind":"call","line":3489,"target":{"kind":"id","line":3489,"name":"abgoal"},"args":[{"kind":"id","line":3489,"name":"icurrentplayer"}]},"right":{"kind":"id","line":3489,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":3490,"target":{"kind":"member","line":3490,"object":{"kind":"id","line":3490,"name":"lightgoal"},"name":"state"},"value":{"kind":"id","line":3490,"name":"bulbblink"},"objectAssignment":false,"endLine":3490}]}],"otherwise":[{"kind":"assign","line":3492,"target":{"kind":"member","line":3492,"object":{"kind":"id","line":3492,"name":"lightgoal"},"name":"state"},"value":{"kind":"id","line":3492,"name":"bulboff"},"objectAssignment":false,"endLine":3492}],"endLine":3493}],"visibility":null,"endLine":3495},
 // VB 3499: ' ------------------------------------------------------------------------------------------------ 

 // VB 3500: ' Jackpot

 // VB 3501: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":3503,"name":"checkjackpot","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3505: 'AddDebugText "CheckJackpot()"
{"kind":"if","line":3507,"branches":[{"condition":{"kind":"binary","line":3507,"op":"=","left":{"kind":"id","line":3507,"name":"bjackpot"},"right":{"kind":"id","line":3507,"name":"true"},"temporary":true},"body":[
       // VB 3508: ' get jackpot
{"kind":"invoke","line":3509,"expression":{"kind":"call","line":3509,"target":{"kind":"id","line":3509,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3509,"value":"[f1][xc][y49]JACKPOT"},{"kind":"id","line":3509,"name":"denone"},{"kind":"literal","line":3509,"value":1000}]},"endLine":3509},
       // VB 3511: 'Music
{"kind":"invoke","line":3512,"expression":{"kind":"call","line":3512,"target":{"kind":"id","line":3512,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3512,"value":"inter_jackpot_37"}]},"endLine":3512},{"kind":"invoke","line":3514,"expression":{"kind":"call","line":3514,"target":{"kind":"id","line":3514,"name":"addscore"},"args":[{"kind":"literal","line":3514,"value":10000000}]},"endLine":3514},{"kind":"invoke","line":3516,"expression":{"kind":"call","line":3516,"target":{"kind":"id","line":3516,"name":"timerjackpot_expired"},"args":[]},"endLine":3516},
       // VB 3518: 'lit super jackpot
{"kind":"assign","line":3519,"target":{"kind":"member","line":3519,"object":{"kind":"id","line":3519,"name":"lightsuper"},"name":"state"},"value":{"kind":"id","line":3519,"name":"bulbblink"},"objectAssignment":false,"endLine":3519},{"kind":"assign","line":3521,"target":{"kind":"id","line":3521,"name":"bsuperjackpot"},"value":{"kind":"id","line":3521,"name":"true"},"objectAssignment":false,"endLine":3521},{"kind":"assign","line":3522,"target":{"kind":"member","line":3522,"object":{"kind":"id","line":3522,"name":"timersuperjackpot"},"name":"interval"},"value":{"kind":"literal","line":3522,"value":20000},"objectAssignment":false,"endLine":3522},{"kind":"assign","line":3523,"target":{"kind":"member","line":3523,"object":{"kind":"id","line":3523,"name":"timersuperjackpot"},"name":"enabled"},"value":{"kind":"id","line":3523,"name":"true"},"objectAssignment":false,"endLine":3523}]}],"otherwise":[],"endLine":3524}],"visibility":null,"endLine":3526},
 // VB 3528: ' Jackpot timer event

 // VB 3529: '
{"kind":"procedure","line":3530,"name":"timerjackpot_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3532: 'AddDebugText "TimerJackpot_Expired()"
{"kind":"assign","line":3534,"target":{"kind":"member","line":3534,"object":{"kind":"id","line":3534,"name":"timerjackpot"},"name":"enabled"},"value":{"kind":"id","line":3534,"name":"false"},"objectAssignment":false,"endLine":3534},{"kind":"assign","line":3536,"target":{"kind":"id","line":3536,"name":"bjackpot"},"value":{"kind":"id","line":3536,"name":"false"},"objectAssignment":false,"endLine":3536},{"kind":"assign","line":3538,"target":{"kind":"member","line":3538,"object":{"kind":"id","line":3538,"name":"lightjp"},"name":"state"},"value":{"kind":"id","line":3538,"name":"bulboff"},"objectAssignment":false,"endLine":3538}],"visibility":null,"endLine":3540},
 // VB 3544: ' ------------------------------------------------------------------------------------------------ 

 // VB 3545: ' Super Jackpot

 // VB 3546: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":3548,"name":"checksuperjackpot","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3550: 'AddDebugText "CheckSuperJackpot()"
{"kind":"if","line":3552,"branches":[{"condition":{"kind":"binary","line":3552,"op":"=","left":{"kind":"id","line":3552,"name":"bsuperjackpot"},"right":{"kind":"id","line":3552,"name":"true"},"temporary":true},"body":[
       // VB 3554: ' Dmd
{"kind":"invoke","line":3555,"expression":{"kind":"call","line":3555,"target":{"kind":"id","line":3555,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3555,"value":"[f1][xc][y49]SUPER JACKPOT"},{"kind":"id","line":3555,"name":"denone"},{"kind":"literal","line":3555,"value":1000}]},"endLine":3555},
       // VB 3557: 'Music
{"kind":"invoke","line":3558,"expression":{"kind":"call","line":3558,"target":{"kind":"id","line":3558,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3558,"value":"inter_super_jackpot_40"}]},"endLine":3558},{"kind":"assign","line":3560,"target":{"kind":"member","line":3560,"object":{"kind":"id","line":3560,"name":"lightsuper"},"name":"state"},"value":{"kind":"id","line":3560,"name":"bulbon"},"objectAssignment":false,"endLine":3560},{"kind":"invoke","line":3561,"expression":{"kind":"call","line":3561,"target":{"kind":"id","line":3561,"name":"addscore"},"args":[{"kind":"literal","line":3561,"value":50000000}]},"endLine":3561},{"kind":"invoke","line":3562,"expression":{"kind":"call","line":3562,"target":{"kind":"id","line":3562,"name":"timersuperjackpot_expired"},"args":[]},"endLine":3562}]}],"otherwise":[],"endLine":3564}],"visibility":null,"endLine":3566},
 // VB 3569: ' Super Jackpot timer event

 // VB 3570: '
{"kind":"procedure","line":3571,"name":"timersuperjackpot_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3573: 'AddDebugText "TimerSuperJackpot_Expired()"
{"kind":"assign","line":3575,"target":{"kind":"member","line":3575,"object":{"kind":"id","line":3575,"name":"timersuperjackpot"},"name":"enabled"},"value":{"kind":"id","line":3575,"name":"false"},"objectAssignment":false,"endLine":3575},{"kind":"assign","line":3577,"target":{"kind":"id","line":3577,"name":"bsuperjackpot"},"value":{"kind":"id","line":3577,"name":"false"},"objectAssignment":false,"endLine":3577},{"kind":"assign","line":3579,"target":{"kind":"member","line":3579,"object":{"kind":"id","line":3579,"name":"lightsuper"},"name":"state"},"value":{"kind":"id","line":3579,"name":"bulboff"},"objectAssignment":false,"endLine":3579}],"visibility":null,"endLine":3580},
 // VB 3584: ' ------------------------------------------------------------------------------------------------ 

 // VB 3585: ' Jump

 // VB 3586: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":3588,"name":"checkjump","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3590: 'AddDebugText "CheckJump()"
{"kind":"if","line":3592,"branches":[{"condition":{"kind":"binary","line":3592,"op":"=","left":{"kind":"member","line":3592,"object":{"kind":"id","line":3592,"name":"lightjump"},"name":"state"},"right":{"kind":"id","line":3592,"name":"bulbblink"},"temporary":true},"body":[
       // VB 3594: ' get jump
{"kind":"assign","line":3595,"target":{"kind":"member","line":3595,"object":{"kind":"id","line":3595,"name":"lightjump"},"name":"state"},"value":{"kind":"id","line":3595,"name":"bulboff"},"objectAssignment":false,"endLine":3595},
       // VB 3597: 'Dmd
{"kind":"invoke","line":3598,"expression":{"kind":"call","line":3598,"target":{"kind":"id","line":3598,"name":"huddmd_flush"},"args":[]},"endLine":3598},{"kind":"invoke","line":3599,"expression":{"kind":"call","line":3599,"target":{"kind":"id","line":3599,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3599,"value":"[f1][xc][y49]JUMP JUMP JUMP JUMP"},{"kind":"id","line":3599,"name":"senone"},{"kind":"literal","line":3599,"value":500}]},"endLine":3599},{"kind":"invoke","line":3600,"expression":{"kind":"call","line":3600,"target":{"kind":"id","line":3600,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3600,"value":"inter_jump_39"}]},"endLine":3600},{"kind":"invoke","line":3603,"expression":{"kind":"call","line":3603,"target":{"kind":"id","line":3603,"name":"addscore"},"args":[{"kind":"literal","line":3603,"value":10000000}]},"endLine":3603}]}],"otherwise":[],"endLine":3605}],"visibility":null,"endLine":3607},
 // VB 3611: ' ------------------------------------------------------------------------------------------------ 

 // VB 3612: ' Extraball

 // VB 3613: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":3615,"name":"checkextraball","procedureKind":"function","mode":null,"params":[],"body":[{"kind":"dim","line":3616,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":3616},{"kind":"assign","line":3617,"target":{"kind":"id","line":3617,"name":"delay"},"value":{"kind":"literal","line":3617,"value":0},"objectAssignment":false,"endLine":3617},
   // VB 3618: 'AddDebugText "CheckExtraball()"
{"kind":"if","line":3620,"branches":[{"condition":{"kind":"binary","line":3620,"op":"=","left":{"kind":"member","line":3620,"object":{"kind":"id","line":3620,"name":"lightextraball"},"name":"state"},"right":{"kind":"id","line":3620,"name":"bulbblink"},"temporary":true},"body":[
       // VB 3622: ' Dmd
{"kind":"invoke","line":3623,"expression":{"kind":"call","line":3623,"target":{"kind":"id","line":3623,"name":"huddmd_flush"},"args":[]},"endLine":3623},{"kind":"invoke","line":3624,"expression":{"kind":"call","line":3624,"target":{"kind":"id","line":3624,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3624,"value":"[f1][xc][y49][b]EXTRA BALL[/b]"},{"kind":"id","line":3624,"name":"denone"},{"kind":"literal","line":3624,"value":1000}]},"endLine":3624},
       // VB 3626: ' Music
{"kind":"invoke","line":3627,"expression":{"kind":"call","line":3627,"target":{"kind":"id","line":3627,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3627,"value":"inter_extraball_27"}]},"endLine":3627},{"kind":"assign","line":3630,"target":{"kind":"member","line":3630,"object":{"kind":"id","line":3630,"name":"lightextraball"},"name":"state"},"value":{"kind":"id","line":3630,"name":"bulboff"},"objectAssignment":false,"endLine":3630},{"kind":"assign","line":3631,"target":{"kind":"member","line":3631,"object":{"kind":"id","line":3631,"name":"lightextraballlit"},"name":"state"},"value":{"kind":"id","line":3631,"name":"bulbon"},"objectAssignment":false,"endLine":3631},{"kind":"assign","line":3632,"target":{"kind":"call","line":3632,"target":{"kind":"id","line":3632,"name":"aiextraballsawards"},"args":[{"kind":"id","line":3632,"name":"icurrentplayer"}]},"value":{"kind":"literal","line":3632,"value":1},"objectAssignment":false,"endLine":3632},{"kind":"assign","line":3634,"target":{"kind":"id","line":3634,"name":"delay"},"value":{"kind":"literal","line":3634,"value":1000},"objectAssignment":false,"endLine":3634}]}],"otherwise":[],"endLine":3636},{"kind":"assign","line":3638,"target":{"kind":"id","line":3638,"name":"checkextraball"},"value":{"kind":"id","line":3638,"name":"delay"},"objectAssignment":false,"endLine":3638}],"visibility":null,"endLine":3640},
 // VB 3644: ' ------------------------------------------------------------------------------------------------ 

 // VB 3645: ' Hold Bonus

 // VB 3646: ' ------------------------------------------------------------------------------------------------ 
{"kind":"procedure","line":3648,"name":"checkholdbonus","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3650: 'AddDebugText "CheckHoldBonus()"
{"kind":"if","line":3652,"branches":[{"condition":{"kind":"binary","line":3652,"op":"=","left":{"kind":"member","line":3652,"object":{"kind":"id","line":3652,"name":"lighthb"},"name":"state"},"right":{"kind":"id","line":3652,"name":"bulbblink"},"temporary":true},"body":[
       // VB 3654: ' Dmd
{"kind":"invoke","line":3655,"expression":{"kind":"call","line":3655,"target":{"kind":"id","line":3655,"name":"huddmd_flush"},"args":[]},"endLine":3655},{"kind":"invoke","line":3656,"expression":{"kind":"call","line":3656,"target":{"kind":"id","line":3656,"name":"huddmd_queue"},"args":[{"kind":"literal","line":3656,"value":"[f1][xc][y49][bf]BONUS HELD[/bf]"},{"kind":"id","line":3656,"name":"denone"},{"kind":"literal","line":3656,"value":1000}]},"endLine":3656},
       // VB 3658: ' Music
{"kind":"invoke","line":3659,"expression":{"kind":"call","line":3659,"target":{"kind":"id","line":3659,"name":"fpr_playintermusic"},"args":[{"kind":"literal","line":3659,"value":"inter_hold_bonus_30"}]},"endLine":3659},{"kind":"assign","line":3661,"target":{"kind":"member","line":3661,"object":{"kind":"id","line":3661,"name":"lighthb"},"name":"state"},"value":{"kind":"id","line":3661,"name":"bulbon"},"objectAssignment":false,"endLine":3661},{"kind":"assign","line":3662,"target":{"kind":"call","line":3662,"target":{"kind":"id","line":3662,"name":"abholdbonus"},"args":[{"kind":"id","line":3662,"name":"icurrentplayer"}]},"value":{"kind":"id","line":3662,"name":"true"},"objectAssignment":false,"endLine":3662}]}],"otherwise":[],"endLine":3663}],"visibility":null,"endLine":3665},
 // VB 3669: ' ================================================================================================

 // VB 3670: ' Table Object Script Events 

 // VB 3671: ' ================================================================================================

 // VB 3673: '

 // VB 3674: ' Left Outlane event

 // VB 3675: '
{"kind":"procedure","line":3676,"name":"triggerleftoutlane_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3678: 'AddDebugText "TriggerLeftOutlane_Hit()"

   // VB 3680: ' Sound
{"kind":"invoke","line":3681,"expression":{"kind":"call","line":3681,"target":{"kind":"id","line":3681,"name":"playsound"},"args":[{"kind":"literal","line":3681,"value":"sound_trigger"}]},"endLine":3681},
   // VB 3683: ' Music 
{"kind":"invoke","line":3684,"expression":{"kind":"call","line":3684,"target":{"kind":"id","line":3684,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3684,"value":"music_sliding_38"},{"kind":"id","line":3684,"name":"true"},{"kind":"id","line":3684,"name":"false"}]},"endLine":3684},
   // VB 3686: ' scoring
{"kind":"invoke","line":3687,"expression":{"kind":"call","line":3687,"target":{"kind":"id","line":3687,"name":"addscore"},"args":[{"kind":"literal","line":3687,"value":50070}]},"endLine":3687},{"kind":"invoke","line":3688,"expression":{"kind":"call","line":3688,"target":{"kind":"id","line":3688,"name":"addbonus"},"args":[{"kind":"literal","line":3688,"value":3470}]},"endLine":3688},
   // VB 3690: ' Update last switch hit   
{"kind":"assign","line":3691,"target":{"kind":"id","line":3691,"name":"plastswitchhit"},"value":{"kind":"id","line":3691,"name":"triggerleftoutlane"},"objectAssignment":true,"endLine":3691}],"visibility":null,"endLine":3693},
 // VB 3696: '

 // VB 3697: ' Left Inlane event

 // VB 3698: '
{"kind":"procedure","line":3699,"name":"triggerleftinlane_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3701: 'AddDebugText "TriggerLeftInlane_Hit()"

   // VB 3703: ' Sound
{"kind":"invoke","line":3704,"expression":{"kind":"call","line":3704,"target":{"kind":"id","line":3704,"name":"playsound"},"args":[{"kind":"literal","line":3704,"value":"sound_trigger"}]},"endLine":3704},
   // VB 3706: ' Scoring
{"kind":"invoke","line":3707,"expression":{"kind":"call","line":3707,"target":{"kind":"id","line":3707,"name":"addscore"},"args":[{"kind":"literal","line":3707,"value":10010}]},"endLine":3707},{"kind":"invoke","line":3708,"expression":{"kind":"call","line":3708,"target":{"kind":"id","line":3708,"name":"addbonus"},"args":[{"kind":"literal","line":3708,"value":1030}]},"endLine":3708},
   // VB 3710: ' Update last switch hit 
{"kind":"assign","line":3711,"target":{"kind":"id","line":3711,"name":"plastswitchhit"},"value":{"kind":"id","line":3711,"name":"triggerleftinlane"},"objectAssignment":true,"endLine":3711}],"visibility":null,"endLine":3713},
 // VB 3716: '

 // VB 3717: ' Left Slingshot

 // VB 3718: '
{"kind":"procedure","line":3719,"name":"slingshotleft_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3721: 'AddDebugText "SlingshotLeft_Hit()"

   // VB 3723: ' Sound
{"kind":"invoke","line":3724,"expression":{"kind":"call","line":3724,"target":{"kind":"id","line":3724,"name":"playsound"},"args":[{"kind":"literal","line":3724,"value":"sound_slingshot_left"}]},"endLine":3724},
   // VB 3726: ' Scoring
{"kind":"invoke","line":3727,"expression":{"kind":"call","line":3727,"target":{"kind":"id","line":3727,"name":"addscore"},"args":[{"kind":"literal","line":3727,"value":510}]},"endLine":3727},{"kind":"invoke","line":3728,"expression":{"kind":"call","line":3728,"target":{"kind":"id","line":3728,"name":"addbonus"},"args":[{"kind":"literal","line":3728,"value":0}]},"endLine":3728},
   // VB 3730: ' Special score If Off-Road is active
{"kind":"if","line":3731,"branches":[{"condition":{"kind":"binary","line":3731,"op":"=","left":{"kind":"id","line":3731,"name":"boffroadactive"},"right":{"kind":"id","line":3731,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3732,"expression":{"kind":"call","line":3732,"target":{"kind":"id","line":3732,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3732,"value":100000}]},"endLine":3732}]}],"otherwise":[],"endLine":3733},
   // VB 3735: ' Active hammer
{"kind":"invoke","line":3736,"expression":{"kind":"call","line":3736,"target":{"kind":"member","line":3736,"object":{"kind":"id","line":3736,"name":"slingshotleft"},"name":"solenoidpulse"},"args":[]},"endLine":3736},
   // VB 3738: ' Update last switch hit
{"kind":"assign","line":3739,"target":{"kind":"id","line":3739,"name":"plastswitchhit"},"value":{"kind":"id","line":3739,"name":"slingshotleft"},"objectAssignment":true,"endLine":3739}],"visibility":null,"endLine":3741},
 // VB 3744: '

 // VB 3745: ' Right Slingshot

 // VB 3746: '
{"kind":"procedure","line":3747,"name":"slingshotright_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3749: 'AddDebugText "SlingshotRight_Hit()"

   // VB 3751: ' Sound
{"kind":"invoke","line":3752,"expression":{"kind":"call","line":3752,"target":{"kind":"id","line":3752,"name":"playsound"},"args":[{"kind":"literal","line":3752,"value":"sound_slingshot_right"}]},"endLine":3752},
   // VB 3754: ' Scoring
{"kind":"invoke","line":3755,"expression":{"kind":"call","line":3755,"target":{"kind":"id","line":3755,"name":"addscore"},"args":[{"kind":"literal","line":3755,"value":510}]},"endLine":3755},{"kind":"invoke","line":3756,"expression":{"kind":"call","line":3756,"target":{"kind":"id","line":3756,"name":"addbonus"},"args":[{"kind":"literal","line":3756,"value":0}]},"endLine":3756},
   // VB 3758: ' Special score If Off-Road is active
{"kind":"if","line":3759,"branches":[{"condition":{"kind":"binary","line":3759,"op":"=","left":{"kind":"id","line":3759,"name":"boffroadactive"},"right":{"kind":"id","line":3759,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3760,"expression":{"kind":"call","line":3760,"target":{"kind":"id","line":3760,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3760,"value":100000}]},"endLine":3760}]}],"otherwise":[],"endLine":3761},
   // VB 3763: ' Active hammer
{"kind":"invoke","line":3764,"expression":{"kind":"call","line":3764,"target":{"kind":"member","line":3764,"object":{"kind":"id","line":3764,"name":"slingshotright"},"name":"solenoidpulse"},"args":[]},"endLine":3764},
   // VB 3766: ' Update last switch hit	
{"kind":"assign","line":3767,"target":{"kind":"id","line":3767,"name":"plastswitchhit"},"value":{"kind":"id","line":3767,"name":"slingshotright"},"objectAssignment":true,"endLine":3767}],"visibility":null,"endLine":3769},
 // VB 3772: '

 // VB 3773: ' Right Inlane

 // VB 3774: '
{"kind":"procedure","line":3775,"name":"triggerrightinlane_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3777: 'AddDebugText "TriggerRightInlane_Hit()"

   // VB 3779: ' Sound
{"kind":"invoke","line":3780,"expression":{"kind":"call","line":3780,"target":{"kind":"id","line":3780,"name":"playsound"},"args":[{"kind":"literal","line":3780,"value":"sound_trigger"}]},"endLine":3780},
   // VB 3782: ' scoring
{"kind":"invoke","line":3783,"expression":{"kind":"call","line":3783,"target":{"kind":"id","line":3783,"name":"addscore"},"args":[{"kind":"literal","line":3783,"value":10010}]},"endLine":3783},{"kind":"invoke","line":3784,"expression":{"kind":"call","line":3784,"target":{"kind":"id","line":3784,"name":"addbonus"},"args":[{"kind":"literal","line":3784,"value":1030}]},"endLine":3784},
   // VB 3786: ' Update last switch hit
{"kind":"assign","line":3787,"target":{"kind":"id","line":3787,"name":"plastswitchhit"},"value":{"kind":"id","line":3787,"name":"triggerrightinlane"},"objectAssignment":true,"endLine":3787}],"visibility":null,"endLine":3789},
 // VB 3792: '

 // VB 3793: ' Right Outlane

 // VB 3794: '
{"kind":"procedure","line":3795,"name":"triggerrightoutlane_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3797: 'AddDebugText "TriggerRightOutlane_Hit()"

   // VB 3799: ' Sound
{"kind":"invoke","line":3800,"expression":{"kind":"call","line":3800,"target":{"kind":"id","line":3800,"name":"playsound"},"args":[{"kind":"literal","line":3800,"value":"sound_trigger"}]},"endLine":3800},
   // VB 3802: ' Music
{"kind":"invoke","line":3803,"expression":{"kind":"call","line":3803,"target":{"kind":"id","line":3803,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":3803,"value":"music_sliding_38"},{"kind":"id","line":3803,"name":"true"},{"kind":"id","line":3803,"name":"false"}]},"endLine":3803},
   // VB 3805: ' Scoring
{"kind":"invoke","line":3806,"expression":{"kind":"call","line":3806,"target":{"kind":"id","line":3806,"name":"addscore"},"args":[{"kind":"literal","line":3806,"value":50070}]},"endLine":3806},{"kind":"invoke","line":3807,"expression":{"kind":"call","line":3807,"target":{"kind":"id","line":3807,"name":"addbonus"},"args":[{"kind":"literal","line":3807,"value":3470}]},"endLine":3807},
   // VB 3809: ' Update last switch hit
{"kind":"assign","line":3810,"target":{"kind":"id","line":3810,"name":"plastswitchhit"},"value":{"kind":"id","line":3810,"name":"triggerrightoutlane"},"objectAssignment":true,"endLine":3810}],"visibility":null,"endLine":3812},
 // VB 3815: '

 // VB 3816: ' B target event

 // VB 3817: '
{"kind":"procedure","line":3818,"name":"targetburnin1_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3820: 'AddDebugText "TargetBurnin1_Hit()"

   // VB 3822: ' Sound
{"kind":"invoke","line":3823,"expression":{"kind":"call","line":3823,"target":{"kind":"id","line":3823,"name":"playsound"},"args":[{"kind":"literal","line":3823,"value":"sound_blip"}]},"endLine":3823},
   // VB 3825: ' scoring
{"kind":"invoke","line":3826,"expression":{"kind":"call","line":3826,"target":{"kind":"id","line":3826,"name":"addscore"},"args":[{"kind":"literal","line":3826,"value":7510}]},"endLine":3826},{"kind":"invoke","line":3827,"expression":{"kind":"call","line":3827,"target":{"kind":"id","line":3827,"name":"addbonus"},"args":[{"kind":"literal","line":3827,"value":550}]},"endLine":3827},
   // VB 3829: ' Special score If Off-Road is active
{"kind":"if","line":3830,"branches":[{"condition":{"kind":"binary","line":3830,"op":"=","left":{"kind":"id","line":3830,"name":"boffroadactive"},"right":{"kind":"id","line":3830,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3831,"expression":{"kind":"call","line":3831,"target":{"kind":"id","line":3831,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3831,"value":100000}]},"endLine":3831}]}],"otherwise":[],"endLine":3832},
   // VB 3834: ' light B 
{"kind":"assign","line":3835,"target":{"kind":"member","line":3835,"object":{"kind":"id","line":3835,"name":"lightburnin1"},"name":"state"},"value":{"kind":"id","line":3835,"name":"bulbon"},"objectAssignment":false,"endLine":3835},
   // VB 3837: ' Check If B-U-R is complete
{"kind":"invoke","line":3838,"expression":{"kind":"call","line":3838,"target":{"kind":"id","line":3838,"name":"checkburninlights1"},"args":[]},"endLine":3838},
   // VB 3840: ' Update last switch hit
{"kind":"assign","line":3841,"target":{"kind":"id","line":3841,"name":"plastswitchhit"},"value":{"kind":"id","line":3841,"name":"targetburnin1"},"objectAssignment":true,"endLine":3841}],"visibility":null,"endLine":3843},
 // VB 3846: '

 // VB 3847: ' U target event

 // VB 3848: '
{"kind":"procedure","line":3849,"name":"targetburnin2_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3851: 'AddDebugText "TargetBurnin2_Hit()"

   // VB 3853: ' Sound
{"kind":"invoke","line":3854,"expression":{"kind":"call","line":3854,"target":{"kind":"id","line":3854,"name":"playsound"},"args":[{"kind":"literal","line":3854,"value":"sound_blip"}]},"endLine":3854},
   // VB 3856: ' scoring
{"kind":"invoke","line":3857,"expression":{"kind":"call","line":3857,"target":{"kind":"id","line":3857,"name":"addscore"},"args":[{"kind":"literal","line":3857,"value":7510}]},"endLine":3857},{"kind":"invoke","line":3858,"expression":{"kind":"call","line":3858,"target":{"kind":"id","line":3858,"name":"addbonus"},"args":[{"kind":"literal","line":3858,"value":550}]},"endLine":3858},
   // VB 3860: ' Special score If Off-Road is active
{"kind":"if","line":3861,"branches":[{"condition":{"kind":"binary","line":3861,"op":"=","left":{"kind":"id","line":3861,"name":"boffroadactive"},"right":{"kind":"id","line":3861,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3862,"expression":{"kind":"call","line":3862,"target":{"kind":"id","line":3862,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3862,"value":100000}]},"endLine":3862}]}],"otherwise":[],"endLine":3863},
   // VB 3865: ' light U 
{"kind":"assign","line":3866,"target":{"kind":"member","line":3866,"object":{"kind":"id","line":3866,"name":"lightburnin2"},"name":"state"},"value":{"kind":"id","line":3866,"name":"bulbon"},"objectAssignment":false,"endLine":3866},
   // VB 3868: ' Check If B-U-R is complete
{"kind":"invoke","line":3869,"expression":{"kind":"call","line":3869,"target":{"kind":"id","line":3869,"name":"checkburninlights1"},"args":[]},"endLine":3869},
   // VB 3871: ' Update last switch hit
{"kind":"assign","line":3872,"target":{"kind":"id","line":3872,"name":"plastswitchhit"},"value":{"kind":"id","line":3872,"name":"targetburnin2"},"objectAssignment":true,"endLine":3872}],"visibility":null,"endLine":3874},
 // VB 3877: '

 // VB 3878: ' R target event

 // VB 3879: '
{"kind":"procedure","line":3880,"name":"targetburnin3_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3882: 'AddDebugText "TargetBurnin3_Hit()"

   // VB 3884: ' Sound
{"kind":"invoke","line":3885,"expression":{"kind":"call","line":3885,"target":{"kind":"id","line":3885,"name":"playsound"},"args":[{"kind":"literal","line":3885,"value":"sound_blip"}]},"endLine":3885},
   // VB 3887: ' scoring
{"kind":"invoke","line":3888,"expression":{"kind":"call","line":3888,"target":{"kind":"id","line":3888,"name":"addscore"},"args":[{"kind":"literal","line":3888,"value":7510}]},"endLine":3888},{"kind":"invoke","line":3889,"expression":{"kind":"call","line":3889,"target":{"kind":"id","line":3889,"name":"addbonus"},"args":[{"kind":"literal","line":3889,"value":550}]},"endLine":3889},
   // VB 3891: ' Special score If Off-Road is active
{"kind":"if","line":3892,"branches":[{"condition":{"kind":"binary","line":3892,"op":"=","left":{"kind":"id","line":3892,"name":"boffroadactive"},"right":{"kind":"id","line":3892,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3893,"expression":{"kind":"call","line":3893,"target":{"kind":"id","line":3893,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3893,"value":100000}]},"endLine":3893}]}],"otherwise":[],"endLine":3894},
   // VB 3896: ' light R 
{"kind":"assign","line":3897,"target":{"kind":"member","line":3897,"object":{"kind":"id","line":3897,"name":"lightburnin3"},"name":"state"},"value":{"kind":"id","line":3897,"name":"bulbon"},"objectAssignment":false,"endLine":3897},
   // VB 3899: ' Check If B-U-R is complete
{"kind":"invoke","line":3900,"expression":{"kind":"call","line":3900,"target":{"kind":"id","line":3900,"name":"checkburninlights1"},"args":[]},"endLine":3900},
   // VB 3902: ' Update last switch hit
{"kind":"assign","line":3903,"target":{"kind":"id","line":3903,"name":"plastswitchhit"},"value":{"kind":"id","line":3903,"name":"targetburnin3"},"objectAssignment":true,"endLine":3903}],"visibility":null,"endLine":3905},
 // VB 3908: '

 // VB 3909: ' N target event

 // VB 3910: '
{"kind":"procedure","line":3911,"name":"targetburnin4_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3913: 'AddDebugText "TargetBurnin4_Hit()"

   // VB 3915: ' Sound
{"kind":"invoke","line":3916,"expression":{"kind":"call","line":3916,"target":{"kind":"id","line":3916,"name":"playsound"},"args":[{"kind":"literal","line":3916,"value":"sound_blip"}]},"endLine":3916},
   // VB 3918: ' scoring
{"kind":"invoke","line":3919,"expression":{"kind":"call","line":3919,"target":{"kind":"id","line":3919,"name":"addscore"},"args":[{"kind":"literal","line":3919,"value":7520}]},"endLine":3919},{"kind":"invoke","line":3920,"expression":{"kind":"call","line":3920,"target":{"kind":"id","line":3920,"name":"addbonus"},"args":[{"kind":"literal","line":3920,"value":550}]},"endLine":3920},
   // VB 3922: ' Special score If Off-Road is active
{"kind":"if","line":3923,"branches":[{"condition":{"kind":"binary","line":3923,"op":"=","left":{"kind":"id","line":3923,"name":"boffroadactive"},"right":{"kind":"id","line":3923,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3924,"expression":{"kind":"call","line":3924,"target":{"kind":"id","line":3924,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3924,"value":100000}]},"endLine":3924}]}],"otherwise":[],"endLine":3925},
   // VB 3927: ' light N
{"kind":"assign","line":3928,"target":{"kind":"member","line":3928,"object":{"kind":"id","line":3928,"name":"lightburnin4"},"name":"state"},"value":{"kind":"id","line":3928,"name":"bulbon"},"objectAssignment":false,"endLine":3928},
   // VB 3930: ' Check If N-I-N is complete
{"kind":"invoke","line":3931,"expression":{"kind":"call","line":3931,"target":{"kind":"id","line":3931,"name":"checkburninlights2"},"args":[]},"endLine":3931},
   // VB 3933: ' Update last switch hit
{"kind":"assign","line":3934,"target":{"kind":"id","line":3934,"name":"plastswitchhit"},"value":{"kind":"id","line":3934,"name":"targetburnin4"},"objectAssignment":true,"endLine":3934}],"visibility":null,"endLine":3936},
 // VB 3939: '

 // VB 3940: ' I target event

 // VB 3941: '
{"kind":"procedure","line":3942,"name":"targetburnin5_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3944: 'AddDebugText "TargetBurnin5_Hit()"

   // VB 3946: ' Sound
{"kind":"invoke","line":3947,"expression":{"kind":"call","line":3947,"target":{"kind":"id","line":3947,"name":"playsound"},"args":[{"kind":"literal","line":3947,"value":"sound_blip"}]},"endLine":3947},
   // VB 3949: ' scoring
{"kind":"invoke","line":3950,"expression":{"kind":"call","line":3950,"target":{"kind":"id","line":3950,"name":"addscore"},"args":[{"kind":"literal","line":3950,"value":7520}]},"endLine":3950},{"kind":"invoke","line":3951,"expression":{"kind":"call","line":3951,"target":{"kind":"id","line":3951,"name":"addbonus"},"args":[{"kind":"literal","line":3951,"value":550}]},"endLine":3951},
   // VB 3953: ' Special score If Off-Road is active
{"kind":"if","line":3954,"branches":[{"condition":{"kind":"binary","line":3954,"op":"=","left":{"kind":"id","line":3954,"name":"boffroadactive"},"right":{"kind":"id","line":3954,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3955,"expression":{"kind":"call","line":3955,"target":{"kind":"id","line":3955,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3955,"value":100000}]},"endLine":3955}]}],"otherwise":[],"endLine":3956},
   // VB 3958: ' Light I 
{"kind":"assign","line":3959,"target":{"kind":"member","line":3959,"object":{"kind":"id","line":3959,"name":"lightburnin5"},"name":"state"},"value":{"kind":"id","line":3959,"name":"bulbon"},"objectAssignment":false,"endLine":3959},
   // VB 3961: ' Check If N-I-N is complete
{"kind":"invoke","line":3962,"expression":{"kind":"call","line":3962,"target":{"kind":"id","line":3962,"name":"checkburninlights2"},"args":[]},"endLine":3962},
   // VB 3964: ' Update last switch hit
{"kind":"assign","line":3965,"target":{"kind":"id","line":3965,"name":"plastswitchhit"},"value":{"kind":"id","line":3965,"name":"targetburnin5"},"objectAssignment":true,"endLine":3965}],"visibility":null,"endLine":3967},
 // VB 3970: '

 // VB 3971: ' N target event

 // VB 3972: '
{"kind":"procedure","line":3973,"name":"targetburnin6_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 3975: 'AddDebugText "TargetBurnin6_Hit()"

   // VB 3977: ' Sound
{"kind":"invoke","line":3978,"expression":{"kind":"call","line":3978,"target":{"kind":"id","line":3978,"name":"playsound"},"args":[{"kind":"literal","line":3978,"value":"sound_blip"}]},"endLine":3978},
   // VB 3980: ' scoring
{"kind":"invoke","line":3981,"expression":{"kind":"call","line":3981,"target":{"kind":"id","line":3981,"name":"addscore"},"args":[{"kind":"literal","line":3981,"value":7520}]},"endLine":3981},{"kind":"invoke","line":3982,"expression":{"kind":"call","line":3982,"target":{"kind":"id","line":3982,"name":"addbonus"},"args":[{"kind":"literal","line":3982,"value":550}]},"endLine":3982},
   // VB 3984: ' Special score If Off-Road is active
{"kind":"if","line":3985,"branches":[{"condition":{"kind":"binary","line":3985,"op":"=","left":{"kind":"id","line":3985,"name":"boffroadactive"},"right":{"kind":"id","line":3985,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":3986,"expression":{"kind":"call","line":3986,"target":{"kind":"id","line":3986,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":3986,"value":100000}]},"endLine":3986}]}],"otherwise":[],"endLine":3987},
   // VB 3989: ' Light N
{"kind":"assign","line":3990,"target":{"kind":"member","line":3990,"object":{"kind":"id","line":3990,"name":"lightburnin6"},"name":"state"},"value":{"kind":"id","line":3990,"name":"bulbon"},"objectAssignment":false,"endLine":3990},
   // VB 3992: ' Check If N-I-N is complete
{"kind":"invoke","line":3993,"expression":{"kind":"call","line":3993,"target":{"kind":"id","line":3993,"name":"checkburninlights2"},"args":[]},"endLine":3993},
   // VB 3995: ' Update last switch hit
{"kind":"assign","line":3996,"target":{"kind":"id","line":3996,"name":"plastswitchhit"},"value":{"kind":"id","line":3996,"name":"targetburnin6"},"objectAssignment":true,"endLine":3996}],"visibility":null,"endLine":3998},
 // VB 4001: '

 // VB 4002: ' P target event

 // VB 4003: '
{"kind":"procedure","line":4004,"name":"triggerpit1_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4006: 'AddDebugText "TriggerPit1_Hit()"

   // VB 4008: ' Sound
{"kind":"invoke","line":4009,"expression":{"kind":"call","line":4009,"target":{"kind":"id","line":4009,"name":"playsound"},"args":[{"kind":"literal","line":4009,"value":"sound_blip"}]},"endLine":4009},
   // VB 4011: ' scoring
{"kind":"invoke","line":4012,"expression":{"kind":"call","line":4012,"target":{"kind":"id","line":4012,"name":"addscore"},"args":[{"kind":"literal","line":4012,"value":10020}]},"endLine":4012},{"kind":"invoke","line":4013,"expression":{"kind":"call","line":4013,"target":{"kind":"id","line":4013,"name":"addbonus"},"args":[{"kind":"literal","line":4013,"value":1010}]},"endLine":4013},
   // VB 4015: ' Light P 
{"kind":"assign","line":4016,"target":{"kind":"member","line":4016,"object":{"kind":"id","line":4016,"name":"lightpit1"},"name":"state"},"value":{"kind":"id","line":4016,"name":"bulbon"},"objectAssignment":false,"endLine":4016},
   // VB 4018: ' Check If P-I-T is complete
{"kind":"invoke","line":4019,"expression":{"kind":"call","line":4019,"target":{"kind":"id","line":4019,"name":"checkpitlights"},"args":[]},"endLine":4019},
   // VB 4021: ' Update last switch hit
{"kind":"assign","line":4022,"target":{"kind":"id","line":4022,"name":"plastswitchhit"},"value":{"kind":"id","line":4022,"name":"triggerpit1"},"objectAssignment":true,"endLine":4022}],"visibility":null,"endLine":4024},
 // VB 4027: '

 // VB 4028: ' I target event

 // VB 4029: '
{"kind":"procedure","line":4030,"name":"triggerpit2_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4032: 'AddDebugText "TriggerPit2_Hit()"

   // VB 4034: ' Sound
{"kind":"invoke","line":4035,"expression":{"kind":"call","line":4035,"target":{"kind":"id","line":4035,"name":"playsound"},"args":[{"kind":"literal","line":4035,"value":"sound_blip"}]},"endLine":4035},
   // VB 4037: ' scoring
{"kind":"invoke","line":4038,"expression":{"kind":"call","line":4038,"target":{"kind":"id","line":4038,"name":"addscore"},"args":[{"kind":"literal","line":4038,"value":10020}]},"endLine":4038},{"kind":"invoke","line":4039,"expression":{"kind":"call","line":4039,"target":{"kind":"id","line":4039,"name":"addbonus"},"args":[{"kind":"literal","line":4039,"value":1010}]},"endLine":4039},
   // VB 4041: ' Light I
{"kind":"assign","line":4042,"target":{"kind":"member","line":4042,"object":{"kind":"id","line":4042,"name":"lightpit2"},"name":"state"},"value":{"kind":"id","line":4042,"name":"bulbon"},"objectAssignment":false,"endLine":4042},
   // VB 4044: ' Check If P-I-T is complete
{"kind":"invoke","line":4045,"expression":{"kind":"call","line":4045,"target":{"kind":"id","line":4045,"name":"checkpitlights"},"args":[]},"endLine":4045},
   // VB 4047: ' Update last switch hit
{"kind":"assign","line":4048,"target":{"kind":"id","line":4048,"name":"plastswitchhit"},"value":{"kind":"id","line":4048,"name":"triggerpit2"},"objectAssignment":true,"endLine":4048}],"visibility":null,"endLine":4050},
 // VB 4053: '

 // VB 4054: ' T target event

 // VB 4055: '
{"kind":"procedure","line":4056,"name":"triggerpit3_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4058: 'AddDebugText "TriggerPit3_Hit()"

   // VB 4060: ' Sound
{"kind":"invoke","line":4061,"expression":{"kind":"call","line":4061,"target":{"kind":"id","line":4061,"name":"playsound"},"args":[{"kind":"literal","line":4061,"value":"sound_blip"}]},"endLine":4061},
   // VB 4063: ' scoring
{"kind":"invoke","line":4064,"expression":{"kind":"call","line":4064,"target":{"kind":"id","line":4064,"name":"addscore"},"args":[{"kind":"literal","line":4064,"value":10020}]},"endLine":4064},{"kind":"invoke","line":4065,"expression":{"kind":"call","line":4065,"target":{"kind":"id","line":4065,"name":"addbonus"},"args":[{"kind":"literal","line":4065,"value":1010}]},"endLine":4065},
   // VB 4067: ' Light T
{"kind":"assign","line":4068,"target":{"kind":"member","line":4068,"object":{"kind":"id","line":4068,"name":"lightpit3"},"name":"state"},"value":{"kind":"id","line":4068,"name":"bulbon"},"objectAssignment":false,"endLine":4068},
   // VB 4070: ' Check If P-I-T is complete
{"kind":"invoke","line":4071,"expression":{"kind":"call","line":4071,"target":{"kind":"id","line":4071,"name":"checkpitlights"},"args":[]},"endLine":4071},
   // VB 4073: ' Update last switch hit
{"kind":"assign","line":4074,"target":{"kind":"id","line":4074,"name":"plastswitchhit"},"value":{"kind":"id","line":4074,"name":"triggerpit3"},"objectAssignment":true,"endLine":4074}],"visibility":null,"endLine":4076},
 // VB 4079: '

 // VB 4080: ' Pit Stop kicker

 // VB 4081: '
{"kind":"procedure","line":4082,"name":"kickerpitstop_hit","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4084,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":4084},{"kind":"dim","line":4085,"declarations":[{"name":"delay2","dimensions":null,"value":null}],"preserve":false,"endLine":4085},{"kind":"assign","line":4086,"target":{"kind":"id","line":4086,"name":"delay"},"value":{"kind":"literal","line":4086,"value":0},"objectAssignment":false,"endLine":4086},{"kind":"assign","line":4087,"target":{"kind":"id","line":4087,"name":"delay2"},"value":{"kind":"literal","line":4087,"value":0},"objectAssignment":false,"endLine":4087},
   // VB 4089: 'AddDebugText "KickerPitStop_Hit()"

   // VB 4091: ' Sound
{"kind":"invoke","line":4092,"expression":{"kind":"call","line":4092,"target":{"kind":"id","line":4092,"name":"playsound"},"args":[{"kind":"literal","line":4092,"value":"sound_trigger"}]},"endLine":4092},
   // VB 4094: ' scoring
{"kind":"invoke","line":4095,"expression":{"kind":"call","line":4095,"target":{"kind":"id","line":4095,"name":"addscore"},"args":[{"kind":"literal","line":4095,"value":0}]},"endLine":4095},{"kind":"invoke","line":4096,"expression":{"kind":"call","line":4096,"target":{"kind":"id","line":4096,"name":"addbonus"},"args":[{"kind":"literal","line":4096,"value":0}]},"endLine":4096},
   // VB 4098: ' Special score If Turbo Mode is active
{"kind":"if","line":4099,"branches":[{"condition":{"kind":"binary","line":4099,"op":"=","left":{"kind":"id","line":4099,"name":"bturbomodeactive"},"right":{"kind":"id","line":4099,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4100,"expression":{"kind":"call","line":4100,"target":{"kind":"id","line":4100,"name":"addturbomodepoints"},"args":[{"kind":"literal","line":4100,"value":5000000}]},"endLine":4100}]}],"otherwise":[],"endLine":4101},
   // VB 4103: ' Collect Super Jackpot
{"kind":"if","line":4104,"branches":[{"condition":{"kind":"binary","line":4104,"op":"=","left":{"kind":"id","line":4104,"name":"bsuperjackpot"},"right":{"kind":"id","line":4104,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":4105,"target":{"kind":"id","line":4105,"name":"delay"},"value":{"kind":"literal","line":4105,"value":1100},"objectAssignment":false,"endLine":4105}]}],"otherwise":[],"endLine":4106},{"kind":"invoke","line":4107,"expression":{"kind":"call","line":4107,"target":{"kind":"id","line":4107,"name":"checksuperjackpot"},"args":[]},"endLine":4107},
   // VB 4109: ' Hold bonus
{"kind":"if","line":4110,"branches":[{"condition":{"kind":"binary","line":4110,"op":"=","left":{"kind":"member","line":4110,"object":{"kind":"id","line":4110,"name":"lighthb"},"name":"state"},"right":{"kind":"id","line":4110,"name":"bulbblink"},"temporary":true},"body":[{"kind":"assign","line":4111,"target":{"kind":"id","line":4111,"name":"delay2"},"value":{"kind":"literal","line":4111,"value":1100},"objectAssignment":false,"endLine":4111}]}],"otherwise":[],"endLine":4112},{"kind":"if","line":4113,"branches":[{"condition":{"kind":"binary","line":4113,"op":">","left":{"kind":"id","line":4113,"name":"delay"},"right":{"kind":"literal","line":4113,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4114,"expression":{"kind":"call","line":4114,"target":{"kind":"member","line":4114,"object":{"kind":"id","line":4114,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4114,"value":"CheckHoldBonus()"},{"kind":"id","line":4114,"name":"delay"}]},"endLine":4114}]}],"otherwise":[{"kind":"invoke","line":4116,"expression":{"kind":"call","line":4116,"target":{"kind":"id","line":4116,"name":"checkholdbonus"},"args":[]},"endLine":4116}],"endLine":4117},
   // VB 4119: ' Turbo Mode	
{"kind":"if","line":4120,"branches":[{"condition":{"kind":"binary","line":4120,"op":">","left":{"kind":"binary","line":4120,"op":"+","left":{"kind":"id","line":4120,"name":"delay"},"right":{"kind":"id","line":4120,"name":"delay2"}},"right":{"kind":"literal","line":4120,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4121,"expression":{"kind":"call","line":4121,"target":{"kind":"member","line":4121,"object":{"kind":"id","line":4121,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4121,"value":"CheckTurboMode()"},{"kind":"binary","line":4121,"op":"+","left":{"kind":"id","line":4121,"name":"delay"},"right":{"kind":"id","line":4121,"name":"delay2"}}]},"endLine":4121}]}],"otherwise":[{"kind":"invoke","line":4123,"expression":{"kind":"call","line":4123,"target":{"kind":"id","line":4123,"name":"checkturbomode"},"args":[]},"endLine":4123}],"endLine":4124},
   // VB 4127: ' Start timer for kicking ball
{"kind":"assign","line":4128,"target":{"kind":"member","line":4128,"object":{"kind":"id","line":4128,"name":"timerpitstop"},"name":"interval"},"value":{"kind":"literal","line":4128,"value":1000},"objectAssignment":false,"endLine":4128},{"kind":"assign","line":4129,"target":{"kind":"member","line":4129,"object":{"kind":"id","line":4129,"name":"timerpitstop"},"name":"enabled"},"value":{"kind":"id","line":4129,"name":"true"},"objectAssignment":false,"endLine":4129},
   // VB 4131: ' Update last switch hit
{"kind":"assign","line":4132,"target":{"kind":"id","line":4132,"name":"plastswitchhit"},"value":{"kind":"id","line":4132,"name":"kickerpitstop"},"objectAssignment":true,"endLine":4132}],"visibility":null,"endLine":4134},
 // VB 4137: '

 // VB 4138: ' Pit Stop timer event

 // VB 4139: '
{"kind":"procedure","line":4140,"name":"timerpitstop_expired","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4142: 'AddDebugText "TimerPitStop_Expired()"	
{"kind":"assign","line":4144,"target":{"kind":"member","line":4144,"object":{"kind":"id","line":4144,"name":"lightsuper"},"name":"state"},"value":{"kind":"id","line":4144,"name":"bulboff"},"objectAssignment":false,"endLine":4144},{"kind":"assign","line":4146,"target":{"kind":"member","line":4146,"object":{"kind":"id","line":4146,"name":"timerpitstop"},"name":"enabled"},"value":{"kind":"id","line":4146,"name":"false"},"objectAssignment":false,"endLine":4146},{"kind":"invoke","line":4147,"expression":{"kind":"call","line":4147,"target":{"kind":"member","line":4147,"object":{"kind":"id","line":4147,"name":"kickerpitstop"},"name":"solenoidpulse"},"args":[]},"endLine":4147},
   // VB 4149: ' Sound
{"kind":"invoke","line":4150,"expression":{"kind":"call","line":4150,"target":{"kind":"id","line":4150,"name":"playsound"},"args":[{"kind":"literal","line":4150,"value":"sound_trigger"}]},"endLine":4150}],"visibility":null,"endLine":4152},
 // VB 4155: '

 // VB 4156: ' Left Ramp Trigger

 // VB 4157: '
{"kind":"procedure","line":4158,"name":"triggerrampleft_hit","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4160,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":4160},{"kind":"assign","line":4161,"target":{"kind":"id","line":4161,"name":"delay"},"value":{"kind":"literal","line":4161,"value":0},"objectAssignment":false,"endLine":4161},
   // VB 4163: 'AddDebugText "TriggerRampLeft_Hit()"	

   // VB 4165: ' scoring
{"kind":"invoke","line":4166,"expression":{"kind":"call","line":4166,"target":{"kind":"id","line":4166,"name":"addscore"},"args":[{"kind":"binary","line":4166,"op":"+","left":{"kind":"literal","line":4166,"value":25030},"right":{"kind":"binary","line":4166,"op":"*","left":{"kind":"call","line":4166,"target":{"kind":"id","line":4166,"name":"aispeeds"},"args":[{"kind":"id","line":4166,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":4166,"value":25000}}}]},"endLine":4166},{"kind":"invoke","line":4167,"expression":{"kind":"call","line":4167,"target":{"kind":"id","line":4167,"name":"addbonus"},"args":[{"kind":"literal","line":4167,"value":1060}]},"endLine":4167},
   // VB 4169: ' Special score If Turbo Mode is active
{"kind":"if","line":4170,"branches":[{"condition":{"kind":"binary","line":4170,"op":"=","left":{"kind":"id","line":4170,"name":"bturbomodeactive"},"right":{"kind":"id","line":4170,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4171,"expression":{"kind":"call","line":4171,"target":{"kind":"id","line":4171,"name":"addturbomodepoints"},"args":[{"kind":"literal","line":4171,"value":5000000}]},"endLine":4171}]}],"otherwise":[],"endLine":4172},
   // VB 4175: ' Check If we overtake
{"kind":"if","line":4176,"branches":[{"condition":{"kind":"binary","line":4176,"op":"=","left":{"kind":"id","line":4176,"name":"bleftovertake"},"right":{"kind":"id","line":4176,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":4177,"target":{"kind":"id","line":4177,"name":"delay"},"value":{"kind":"call","line":4177,"target":{"kind":"id","line":4177,"name":"overtake"},"args":[]},"objectAssignment":false,"endLine":4177},{"kind":"invoke","line":4178,"expression":{"kind":"call","line":4178,"target":{"kind":"id","line":4178,"name":"timerleftovertake_expired"},"args":[]},"endLine":4178}]}],"otherwise":[],"endLine":4179},
   // VB 4182: ' Add a mile
{"kind":"if","line":4183,"branches":[{"condition":{"kind":"binary","line":4183,"op":">","left":{"kind":"id","line":4183,"name":"delay"},"right":{"kind":"literal","line":4183,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4184,"expression":{"kind":"call","line":4184,"target":{"kind":"member","line":4184,"object":{"kind":"id","line":4184,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4184,"value":"AddMile()"},{"kind":"id","line":4184,"name":"delay"}]},"endLine":4184}]}],"otherwise":[{"kind":"invoke","line":4186,"expression":{"kind":"call","line":4186,"target":{"kind":"id","line":4186,"name":"addmile"},"args":[]},"endLine":4186}],"endLine":4187},
   // VB 4190: ' Start timer for overtake
{"kind":"assign","line":4191,"target":{"kind":"id","line":4191,"name":"brightovertake"},"value":{"kind":"id","line":4191,"name":"true"},"objectAssignment":false,"endLine":4191},{"kind":"assign","line":4192,"target":{"kind":"member","line":4192,"object":{"kind":"id","line":4192,"name":"timerrightovertake"},"name":"interval"},"value":{"kind":"literal","line":4192,"value":10000},"objectAssignment":false,"endLine":4192},{"kind":"assign","line":4193,"target":{"kind":"member","line":4193,"object":{"kind":"id","line":4193,"name":"timerrightovertake"},"name":"enabled"},"value":{"kind":"id","line":4193,"name":"true"},"objectAssignment":false,"endLine":4193},
   // VB 4195: ' Update last switch hit
{"kind":"assign","line":4196,"target":{"kind":"id","line":4196,"name":"plastswitchhit"},"value":{"kind":"id","line":4196,"name":"triggerrampleft"},"objectAssignment":true,"endLine":4196}],"visibility":null,"endLine":4198},
 // VB 4201: '

 // VB 4202: ' Right Ramp Trigger

 // VB 4203: '
{"kind":"procedure","line":4204,"name":"triggerrampright_hit","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4206,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":4206},{"kind":"assign","line":4207,"target":{"kind":"id","line":4207,"name":"delay"},"value":{"kind":"literal","line":4207,"value":0},"objectAssignment":false,"endLine":4207},
   // VB 4209: 'AddDebugText "TriggerRampRight_Hit()"	

   // VB 4211: ' scoring
{"kind":"invoke","line":4212,"expression":{"kind":"call","line":4212,"target":{"kind":"id","line":4212,"name":"addscore"},"args":[{"kind":"binary","line":4212,"op":"+","left":{"kind":"literal","line":4212,"value":25030},"right":{"kind":"binary","line":4212,"op":"*","left":{"kind":"call","line":4212,"target":{"kind":"id","line":4212,"name":"aispeeds"},"args":[{"kind":"id","line":4212,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":4212,"value":25000}}}]},"endLine":4212},{"kind":"invoke","line":4213,"expression":{"kind":"call","line":4213,"target":{"kind":"id","line":4213,"name":"addbonus"},"args":[{"kind":"literal","line":4213,"value":1060}]},"endLine":4213},
   // VB 4215: ' Special score If Turbo Mode is active
{"kind":"if","line":4216,"branches":[{"condition":{"kind":"binary","line":4216,"op":"=","left":{"kind":"id","line":4216,"name":"bturbomodeactive"},"right":{"kind":"id","line":4216,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4217,"expression":{"kind":"call","line":4217,"target":{"kind":"id","line":4217,"name":"addturbomodepoints"},"args":[{"kind":"literal","line":4217,"value":5000000}]},"endLine":4217}]}],"otherwise":[],"endLine":4218},
   // VB 4220: ' Check If we overtake
{"kind":"if","line":4221,"branches":[{"condition":{"kind":"binary","line":4221,"op":"=","left":{"kind":"id","line":4221,"name":"brightovertake"},"right":{"kind":"id","line":4221,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":4222,"target":{"kind":"id","line":4222,"name":"delay"},"value":{"kind":"call","line":4222,"target":{"kind":"id","line":4222,"name":"overtake"},"args":[]},"objectAssignment":false,"endLine":4222},{"kind":"invoke","line":4223,"expression":{"kind":"call","line":4223,"target":{"kind":"id","line":4223,"name":"timerrightovertake_expired"},"args":[]},"endLine":4223}]}],"otherwise":[],"endLine":4224},
   // VB 4226: ' Add a mile
{"kind":"if","line":4227,"branches":[{"condition":{"kind":"binary","line":4227,"op":">","left":{"kind":"id","line":4227,"name":"delay"},"right":{"kind":"literal","line":4227,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4228,"expression":{"kind":"call","line":4228,"target":{"kind":"member","line":4228,"object":{"kind":"id","line":4228,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4228,"value":"AddMile()"},{"kind":"id","line":4228,"name":"delay"}]},"endLine":4228}]}],"otherwise":[{"kind":"invoke","line":4230,"expression":{"kind":"call","line":4230,"target":{"kind":"id","line":4230,"name":"addmile"},"args":[]},"endLine":4230}],"endLine":4231},
   // VB 4234: ' Start timer for overtake
{"kind":"assign","line":4235,"target":{"kind":"id","line":4235,"name":"bleftovertake"},"value":{"kind":"id","line":4235,"name":"true"},"objectAssignment":false,"endLine":4235},{"kind":"assign","line":4236,"target":{"kind":"member","line":4236,"object":{"kind":"id","line":4236,"name":"timerleftovertake"},"name":"interval"},"value":{"kind":"literal","line":4236,"value":10000},"objectAssignment":false,"endLine":4236},{"kind":"assign","line":4237,"target":{"kind":"member","line":4237,"object":{"kind":"id","line":4237,"name":"timerleftovertake"},"name":"enabled"},"value":{"kind":"id","line":4237,"name":"true"},"objectAssignment":false,"endLine":4237},
   // VB 4239: ' Update last switch hit	
{"kind":"assign","line":4240,"target":{"kind":"id","line":4240,"name":"plastswitchhit"},"value":{"kind":"id","line":4240,"name":"triggerrampright"},"objectAssignment":true,"endLine":4240}],"visibility":null,"endLine":4242},
 // VB 4245: '

 // VB 4246: ' Bumper 1 event

 // VB 4247: '
{"kind":"procedure","line":4248,"name":"bumper1_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4250: 'AddDebugText "Bumper1_Hit()"	

   // VB 4252: ' Sound
{"kind":"invoke","line":4253,"expression":{"kind":"call","line":4253,"target":{"kind":"id","line":4253,"name":"playsound"},"args":[{"kind":"literal","line":4253,"value":"sound_bumper"}]},"endLine":4253},
   // VB 4255: ' scoring
{"kind":"invoke","line":4256,"expression":{"kind":"call","line":4256,"target":{"kind":"id","line":4256,"name":"addscore"},"args":[{"kind":"literal","line":4256,"value":1030}]},"endLine":4256},{"kind":"invoke","line":4257,"expression":{"kind":"call","line":4257,"target":{"kind":"id","line":4257,"name":"addbonus"},"args":[{"kind":"literal","line":4257,"value":100}]},"endLine":4257},
   // VB 4259: ' Special score If Off-Road is active
{"kind":"if","line":4260,"branches":[{"condition":{"kind":"binary","line":4260,"op":"=","left":{"kind":"id","line":4260,"name":"boffroadactive"},"right":{"kind":"id","line":4260,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4261,"expression":{"kind":"call","line":4261,"target":{"kind":"id","line":4261,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":4261,"value":100000}]},"endLine":4261}]}],"otherwise":[],"endLine":4262},
   // VB 4264: ' Update last switch hit
{"kind":"assign","line":4265,"target":{"kind":"id","line":4265,"name":"plastswitchhit"},"value":{"kind":"id","line":4265,"name":"bumper1"},"objectAssignment":true,"endLine":4265}],"visibility":null,"endLine":4267},
 // VB 4271: '

 // VB 4272: ' Bumper 1 event

 // VB 4273: '
{"kind":"procedure","line":4274,"name":"bumper2_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4276: 'AddDebugText "Bumper2_Hit()"	

   // VB 4278: ' Sound
{"kind":"invoke","line":4279,"expression":{"kind":"call","line":4279,"target":{"kind":"id","line":4279,"name":"playsound"},"args":[{"kind":"literal","line":4279,"value":"sound_bumper"}]},"endLine":4279},
   // VB 4281: ' scoring
{"kind":"invoke","line":4282,"expression":{"kind":"call","line":4282,"target":{"kind":"id","line":4282,"name":"addscore"},"args":[{"kind":"literal","line":4282,"value":1030}]},"endLine":4282},{"kind":"invoke","line":4283,"expression":{"kind":"call","line":4283,"target":{"kind":"id","line":4283,"name":"addbonus"},"args":[{"kind":"literal","line":4283,"value":100}]},"endLine":4283},
   // VB 4285: ' Special score If Off-Road is active
{"kind":"if","line":4286,"branches":[{"condition":{"kind":"binary","line":4286,"op":"=","left":{"kind":"id","line":4286,"name":"boffroadactive"},"right":{"kind":"id","line":4286,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4287,"expression":{"kind":"call","line":4287,"target":{"kind":"id","line":4287,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":4287,"value":100000}]},"endLine":4287}]}],"otherwise":[],"endLine":4288},
   // VB 4290: ' Update last switch hit
{"kind":"assign","line":4291,"target":{"kind":"id","line":4291,"name":"plastswitchhit"},"value":{"kind":"id","line":4291,"name":"bumper2"},"objectAssignment":true,"endLine":4291}],"visibility":null,"endLine":4293},
 // VB 4296: '

 // VB 4297: ' Bumper 2 event

 // VB 4298: '
{"kind":"procedure","line":4299,"name":"bumper3_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4301: 'AddDebugText "Bumper3_Hit()"	

   // VB 4303: ' Sound
{"kind":"invoke","line":4304,"expression":{"kind":"call","line":4304,"target":{"kind":"id","line":4304,"name":"playsound"},"args":[{"kind":"literal","line":4304,"value":"sound_bumper"}]},"endLine":4304},
   // VB 4306: ' scoring
{"kind":"invoke","line":4307,"expression":{"kind":"call","line":4307,"target":{"kind":"id","line":4307,"name":"addscore"},"args":[{"kind":"literal","line":4307,"value":1030}]},"endLine":4307},{"kind":"invoke","line":4308,"expression":{"kind":"call","line":4308,"target":{"kind":"id","line":4308,"name":"addbonus"},"args":[{"kind":"literal","line":4308,"value":100}]},"endLine":4308},
   // VB 4310: ' Special score If Off-Road is active
{"kind":"if","line":4311,"branches":[{"condition":{"kind":"binary","line":4311,"op":"=","left":{"kind":"id","line":4311,"name":"boffroadactive"},"right":{"kind":"id","line":4311,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4312,"expression":{"kind":"call","line":4312,"target":{"kind":"id","line":4312,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":4312,"value":100000}]},"endLine":4312}]}],"otherwise":[],"endLine":4313},
   // VB 4315: ' Update last switch hit
{"kind":"assign","line":4316,"target":{"kind":"id","line":4316,"name":"plastswitchhit"},"value":{"kind":"id","line":4316,"name":"bumper3"},"objectAssignment":true,"endLine":4316}],"visibility":null,"endLine":4318},
 // VB 4321: '

 // VB 4322: ' Bumper 4 event

 // VB 4323: '
{"kind":"procedure","line":4324,"name":"bumper4_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4326: 'AddDebugText "Bumper4_Hit()"

   // VB 4328: ' Sound
{"kind":"invoke","line":4329,"expression":{"kind":"call","line":4329,"target":{"kind":"id","line":4329,"name":"playsound"},"args":[{"kind":"literal","line":4329,"value":"sound_bumper"}]},"endLine":4329},
   // VB 4331: ' scoring
{"kind":"invoke","line":4332,"expression":{"kind":"call","line":4332,"target":{"kind":"id","line":4332,"name":"addscore"},"args":[{"kind":"literal","line":4332,"value":1030}]},"endLine":4332},{"kind":"invoke","line":4333,"expression":{"kind":"call","line":4333,"target":{"kind":"id","line":4333,"name":"addbonus"},"args":[{"kind":"literal","line":4333,"value":100}]},"endLine":4333},
   // VB 4335: ' Special score If Off-Road is active
{"kind":"if","line":4336,"branches":[{"condition":{"kind":"binary","line":4336,"op":"=","left":{"kind":"id","line":4336,"name":"boffroadactive"},"right":{"kind":"id","line":4336,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4337,"expression":{"kind":"call","line":4337,"target":{"kind":"id","line":4337,"name":"addoffroadpoints"},"args":[{"kind":"literal","line":4337,"value":100000}]},"endLine":4337}]}],"otherwise":[],"endLine":4338},
   // VB 4340: ' Update last switch hit
{"kind":"assign","line":4341,"target":{"kind":"id","line":4341,"name":"plastswitchhit"},"value":{"kind":"id","line":4341,"name":"bumper4"},"objectAssignment":true,"endLine":4341}],"visibility":null,"endLine":4343},
 // VB 4346: '

 // VB 4347: ' Uppper Ramp Trigger

 // VB 4348: '
{"kind":"procedure","line":4349,"name":"triggerrampup2_hit","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4351,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":4351},{"kind":"dim","line":4352,"declarations":[{"name":"delay2","dimensions":null,"value":null}],"preserve":false,"endLine":4352},{"kind":"dim","line":4353,"declarations":[{"name":"delay3","dimensions":null,"value":null}],"preserve":false,"endLine":4353},{"kind":"assign","line":4354,"target":{"kind":"id","line":4354,"name":"delay"},"value":{"kind":"literal","line":4354,"value":0},"objectAssignment":false,"endLine":4354},{"kind":"assign","line":4355,"target":{"kind":"id","line":4355,"name":"delay2"},"value":{"kind":"literal","line":4355,"value":0},"objectAssignment":false,"endLine":4355},{"kind":"assign","line":4356,"target":{"kind":"id","line":4356,"name":"delay3"},"value":{"kind":"literal","line":4356,"value":0},"objectAssignment":false,"endLine":4356},
   // VB 4359: 'AddDebugText "TriggerRampUp2_Hit()"

   // VB 4361: ' scoring
{"kind":"invoke","line":4362,"expression":{"kind":"call","line":4362,"target":{"kind":"id","line":4362,"name":"addscore"},"args":[{"kind":"binary","line":4362,"op":"+","left":{"kind":"literal","line":4362,"value":35080},"right":{"kind":"binary","line":4362,"op":"*","left":{"kind":"call","line":4362,"target":{"kind":"id","line":4362,"name":"aispeeds"},"args":[{"kind":"id","line":4362,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":4362,"value":25000}}}]},"endLine":4362},{"kind":"invoke","line":4363,"expression":{"kind":"call","line":4363,"target":{"kind":"id","line":4363,"name":"addbonus"},"args":[{"kind":"literal","line":4363,"value":1350}]},"endLine":4363},
   // VB 4365: ' scoring
{"kind":"invoke","line":4366,"expression":{"kind":"call","line":4366,"target":{"kind":"id","line":4366,"name":"addscore"},"args":[{"kind":"literal","line":4366,"value":25000}]},"endLine":4366},{"kind":"invoke","line":4367,"expression":{"kind":"call","line":4367,"target":{"kind":"id","line":4367,"name":"addbonus"},"args":[{"kind":"literal","line":4367,"value":1250}]},"endLine":4367},
   // VB 4369: ' Special score If Turbo Mode is active
{"kind":"if","line":4370,"branches":[{"condition":{"kind":"binary","line":4370,"op":"=","left":{"kind":"id","line":4370,"name":"bturbomodeactive"},"right":{"kind":"id","line":4370,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4371,"expression":{"kind":"call","line":4371,"target":{"kind":"id","line":4371,"name":"addturbomodepoints"},"args":[{"kind":"literal","line":4371,"value":5000000}]},"endLine":4371}]}],"otherwise":[],"endLine":4372},
   // VB 4375: ' Check increase speed : may be overide by others events
{"kind":"invoke","line":4376,"expression":{"kind":"call","line":4376,"target":{"kind":"id","line":4376,"name":"checkincreasespeed"},"args":[]},"endLine":4376},
   // VB 4379: ' Check If jackpot is lit
{"kind":"if","line":4380,"branches":[{"condition":{"kind":"binary","line":4380,"op":"=","left":{"kind":"id","line":4380,"name":"bjackpot"},"right":{"kind":"id","line":4380,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":4381,"target":{"kind":"id","line":4381,"name":"delay"},"value":{"kind":"literal","line":4381,"value":1100},"objectAssignment":false,"endLine":4381}]}],"otherwise":[],"endLine":4382},{"kind":"invoke","line":4383,"expression":{"kind":"call","line":4383,"target":{"kind":"id","line":4383,"name":"checkjackpot"},"args":[]},"endLine":4383},
   // VB 4386: ' Check If Jump is lit
{"kind":"if","line":4387,"branches":[{"condition":{"kind":"binary","line":4387,"op":"=","left":{"kind":"member","line":4387,"object":{"kind":"id","line":4387,"name":"lightjump"},"name":"state"},"right":{"kind":"id","line":4387,"name":"bulbblink"},"temporary":true},"body":[{"kind":"assign","line":4388,"target":{"kind":"id","line":4388,"name":"delay2"},"value":{"kind":"literal","line":4388,"value":600},"objectAssignment":false,"endLine":4388}]}],"otherwise":[],"endLine":4389},{"kind":"if","line":4390,"branches":[{"condition":{"kind":"binary","line":4390,"op":">","left":{"kind":"id","line":4390,"name":"delay"},"right":{"kind":"literal","line":4390,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4391,"expression":{"kind":"call","line":4391,"target":{"kind":"member","line":4391,"object":{"kind":"id","line":4391,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4391,"value":"CheckJump()"},{"kind":"id","line":4391,"name":"delay"}]},"endLine":4391}]}],"otherwise":[{"kind":"invoke","line":4393,"expression":{"kind":"call","line":4393,"target":{"kind":"id","line":4393,"name":"checkjump"},"args":[]},"endLine":4393}],"endLine":4394},
   // VB 4398: ' Light G in GEAR
{"kind":"assign","line":4399,"target":{"kind":"call","line":4399,"target":{"kind":"id","line":4399,"name":"abgearsg"},"args":[{"kind":"id","line":4399,"name":"icurrentplayer"}]},"value":{"kind":"id","line":4399,"name":"true"},"objectAssignment":false,"endLine":4399},{"kind":"invoke","line":4400,"expression":{"kind":"call","line":4400,"target":{"kind":"id","line":4400,"name":"showgearsletters"},"args":[]},"endLine":4400},{"kind":"if","line":4401,"branches":[{"condition":{"kind":"binary","line":4401,"op":"and","left":{"kind":"binary","line":4401,"op":"and","left":{"kind":"binary","line":4401,"op":"and","left":{"kind":"binary","line":4401,"op":"=","left":{"kind":"call","line":4401,"target":{"kind":"id","line":4401,"name":"abgearsg"},"args":[{"kind":"id","line":4401,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4401,"name":"true"},"temporary":true},"right":{"kind":"binary","line":4401,"op":"=","left":{"kind":"call","line":4401,"target":{"kind":"id","line":4401,"name":"abgearse"},"args":[{"kind":"id","line":4401,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4401,"name":"true"},"temporary":true}},"right":{"kind":"binary","line":4401,"op":"=","left":{"kind":"call","line":4401,"target":{"kind":"id","line":4401,"name":"abgearsa"},"args":[{"kind":"id","line":4401,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4401,"name":"true"},"temporary":true}},"right":{"kind":"binary","line":4401,"op":"=","left":{"kind":"call","line":4401,"target":{"kind":"id","line":4401,"name":"abgearsr"},"args":[{"kind":"id","line":4401,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4401,"name":"true"},"temporary":true},"temporary":true},"body":[{"kind":"if","line":4402,"branches":[{"condition":{"kind":"binary","line":4402,"op":"<","left":{"kind":"call","line":4402,"target":{"kind":"id","line":4402,"name":"aigears"},"args":[{"kind":"id","line":4402,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":4402,"value":6},"temporary":true},"body":[{"kind":"assign","line":4403,"target":{"kind":"id","line":4403,"name":"delay3"},"value":{"kind":"literal","line":4403,"value":1700},"objectAssignment":false,"endLine":4403}]}],"otherwise":[],"endLine":4404}]}],"otherwise":[],"endLine":4405},{"kind":"if","line":4406,"branches":[{"condition":{"kind":"binary","line":4406,"op":">","left":{"kind":"binary","line":4406,"op":"+","left":{"kind":"id","line":4406,"name":"delay"},"right":{"kind":"id","line":4406,"name":"delay2"}},"right":{"kind":"literal","line":4406,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4407,"expression":{"kind":"call","line":4407,"target":{"kind":"member","line":4407,"object":{"kind":"id","line":4407,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4407,"value":"CheckGear()"},{"kind":"binary","line":4407,"op":"+","left":{"kind":"id","line":4407,"name":"delay"},"right":{"kind":"id","line":4407,"name":"delay2"}}]},"endLine":4407}]}],"otherwise":[{"kind":"invoke","line":4409,"expression":{"kind":"call","line":4409,"target":{"kind":"id","line":4409,"name":"checkgear"},"args":[]},"endLine":4409}],"endLine":4410},
   // VB 4413: ' Check for Go 2
{"kind":"if","line":4414,"branches":[{"condition":{"kind":"binary","line":4414,"op":">","left":{"kind":"binary","line":4414,"op":"+","left":{"kind":"binary","line":4414,"op":"+","left":{"kind":"id","line":4414,"name":"delay"},"right":{"kind":"id","line":4414,"name":"delay2"}},"right":{"kind":"id","line":4414,"name":"delay3"}},"right":{"kind":"literal","line":4414,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4415,"expression":{"kind":"call","line":4415,"target":{"kind":"member","line":4415,"object":{"kind":"id","line":4415,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4415,"value":"CheckPart2()"},{"kind":"binary","line":4415,"op":"+","left":{"kind":"binary","line":4415,"op":"+","left":{"kind":"id","line":4415,"name":"delay"},"right":{"kind":"id","line":4415,"name":"delay2"}},"right":{"kind":"id","line":4415,"name":"delay3"}}]},"endLine":4415}]}],"otherwise":[{"kind":"invoke","line":4417,"expression":{"kind":"call","line":4417,"target":{"kind":"id","line":4417,"name":"checkpart2"},"args":[]},"endLine":4417}],"endLine":4418},
   // VB 4422: ' Update last switch hit	
{"kind":"assign","line":4423,"target":{"kind":"id","line":4423,"name":"plastswitchhit"},"value":{"kind":"id","line":4423,"name":"triggerrampup2"},"objectAssignment":true,"endLine":4423}],"visibility":null,"endLine":4425},
 // VB 4428: '

 // VB 4429: ' End Off Road lane event

 // VB 4430: '
{"kind":"procedure","line":4431,"name":"triggerendoffroad_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4433: 'AddDebugText "TriggerEndOffroad_Hit()"

   // VB 4435: ' scoring
{"kind":"invoke","line":4436,"expression":{"kind":"call","line":4436,"target":{"kind":"id","line":4436,"name":"addscore"},"args":[{"kind":"literal","line":4436,"value":10040}]},"endLine":4436},{"kind":"invoke","line":4437,"expression":{"kind":"call","line":4437,"target":{"kind":"id","line":4437,"name":"addbonus"},"args":[{"kind":"literal","line":4437,"value":980}]},"endLine":4437},
   // VB 4439: ' Update last switch hit   
{"kind":"assign","line":4440,"target":{"kind":"id","line":4440,"name":"plastswitchhit"},"value":{"kind":"id","line":4440,"name":"triggerendoffroad"},"objectAssignment":true,"endLine":4440}],"visibility":null,"endLine":4442},
 // VB 4445: '

 // VB 4446: ' Off-Road lane First Trigger

 // VB 4447: '
{"kind":"procedure","line":4448,"name":"gateoffroad1_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4450: 'AddDebugText "GateOffroad1_Hit()"

   // VB 4452: ' Hit only one time 
{"kind":"if","line":4453,"branches":[{"condition":{"kind":"unary","line":4453,"op":"not","value":{"kind":"binary","line":4453,"op":"or","left":{"kind":"binary","line":4453,"op":"is","left":{"kind":"id","line":4453,"name":"plastswitchhit"},"right":{"kind":"id","line":4453,"name":"gateoffroad1"},"temporary":true},"right":{"kind":"binary","line":4453,"op":"is","left":{"kind":"id","line":4453,"name":"plastswitchhit"},"right":{"kind":"id","line":4453,"name":"gateoffroad2"},"temporary":true},"temporary":true}},"body":[
       // VB 4455: 'AddDebugText "  GateOffroad1 activated"

       // VB 4457: ' scoring
{"kind":"invoke","line":4458,"expression":{"kind":"call","line":4458,"target":{"kind":"id","line":4458,"name":"addscore"},"args":[{"kind":"literal","line":4458,"value":35030}]},"endLine":4458},{"kind":"invoke","line":4459,"expression":{"kind":"call","line":4459,"target":{"kind":"id","line":4459,"name":"addbonus"},"args":[{"kind":"literal","line":4459,"value":1350}]},"endLine":4459},
       // VB 4461: ' Update last switch hit 
{"kind":"assign","line":4462,"target":{"kind":"id","line":4462,"name":"plastswitchhit"},"value":{"kind":"id","line":4462,"name":"gateoffroad1"},"objectAssignment":true,"endLine":4462}]}],"otherwise":[],"endLine":4464}],"visibility":null,"endLine":4466},
 // VB 4469: '

 // VB 4470: ' Off-Road lane Second Trigger

 // VB 4471: '
{"kind":"procedure","line":4472,"name":"gateoffroad2_hit","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4474,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":4474},{"kind":"dim","line":4475,"declarations":[{"name":"delay2","dimensions":null,"value":null}],"preserve":false,"endLine":4475},{"kind":"assign","line":4476,"target":{"kind":"id","line":4476,"name":"delay"},"value":{"kind":"literal","line":4476,"value":0},"objectAssignment":false,"endLine":4476},{"kind":"assign","line":4477,"target":{"kind":"id","line":4477,"name":"delay2"},"value":{"kind":"literal","line":4477,"value":0},"objectAssignment":false,"endLine":4477},
   // VB 4479: 'AddDebugText "GateOffroad2_Hit()"

   // VB 4481: '  Check If the ramp is traverse the good way
{"kind":"if","line":4482,"branches":[{"condition":{"kind":"binary","line":4482,"op":"is","left":{"kind":"id","line":4482,"name":"plastswitchhit"},"right":{"kind":"id","line":4482,"name":"gateoffroad1"},"temporary":true},"body":[
       // VB 4484: 'AddDebugText "  GateOffroad2 activated"

       // VB 4486: ' scoring
{"kind":"invoke","line":4487,"expression":{"kind":"call","line":4487,"target":{"kind":"id","line":4487,"name":"addscore"},"args":[{"kind":"literal","line":4487,"value":25000}]},"endLine":4487},{"kind":"invoke","line":4488,"expression":{"kind":"call","line":4488,"target":{"kind":"id","line":4488,"name":"addbonus"},"args":[{"kind":"literal","line":4488,"value":1250}]},"endLine":4488},
       // VB 4490: ' Special score If Turbo Mode is active
{"kind":"if","line":4491,"branches":[{"condition":{"kind":"binary","line":4491,"op":"=","left":{"kind":"id","line":4491,"name":"bturbomodeactive"},"right":{"kind":"id","line":4491,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4492,"expression":{"kind":"call","line":4492,"target":{"kind":"id","line":4492,"name":"addturbomodepoints"},"args":[{"kind":"literal","line":4492,"value":5000000}]},"endLine":4492}]}],"otherwise":[],"endLine":4493},
       // VB 4495: ' light E in GEAR
{"kind":"if","line":4496,"branches":[{"condition":{"kind":"binary","line":4496,"op":"and","left":{"kind":"binary","line":4496,"op":"and","left":{"kind":"binary","line":4496,"op":"and","left":{"kind":"binary","line":4496,"op":"=","left":{"kind":"call","line":4496,"target":{"kind":"id","line":4496,"name":"abgearsg"},"args":[{"kind":"id","line":4496,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4496,"name":"true"},"temporary":true},"right":{"kind":"binary","line":4496,"op":"=","left":{"kind":"call","line":4496,"target":{"kind":"id","line":4496,"name":"abgearse"},"args":[{"kind":"id","line":4496,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4496,"name":"true"},"temporary":true}},"right":{"kind":"binary","line":4496,"op":"=","left":{"kind":"call","line":4496,"target":{"kind":"id","line":4496,"name":"abgearsa"},"args":[{"kind":"id","line":4496,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4496,"name":"true"},"temporary":true}},"right":{"kind":"binary","line":4496,"op":"=","left":{"kind":"call","line":4496,"target":{"kind":"id","line":4496,"name":"abgearsr"},"args":[{"kind":"id","line":4496,"name":"icurrentplayer"}]},"right":{"kind":"id","line":4496,"name":"true"},"temporary":true},"temporary":true},"body":[{"kind":"if","line":4497,"branches":[{"condition":{"kind":"binary","line":4497,"op":"<","left":{"kind":"call","line":4497,"target":{"kind":"id","line":4497,"name":"aigears"},"args":[{"kind":"id","line":4497,"name":"icurrentplayer"}]},"right":{"kind":"literal","line":4497,"value":6},"temporary":true},"body":[{"kind":"assign","line":4498,"target":{"kind":"id","line":4498,"name":"delay"},"value":{"kind":"literal","line":4498,"value":1700},"objectAssignment":false,"endLine":4498}]}],"otherwise":[],"endLine":4499}]}],"otherwise":[],"endLine":4500},{"kind":"assign","line":4501,"target":{"kind":"call","line":4501,"target":{"kind":"id","line":4501,"name":"abgearse"},"args":[{"kind":"id","line":4501,"name":"icurrentplayer"}]},"value":{"kind":"id","line":4501,"name":"true"},"objectAssignment":false,"endLine":4501},{"kind":"invoke","line":4502,"expression":{"kind":"call","line":4502,"target":{"kind":"id","line":4502,"name":"showgearsletters"},"args":[]},"endLine":4502},{"kind":"invoke","line":4503,"expression":{"kind":"call","line":4503,"target":{"kind":"id","line":4503,"name":"checkgear"},"args":[]},"endLine":4503},
       // VB 4506: ' Check for MB
{"kind":"if","line":4507,"branches":[{"condition":{"kind":"binary","line":4507,"op":"=","left":{"kind":"member","line":4507,"object":{"kind":"id","line":4507,"name":"lightmb"},"name":"state"},"right":{"kind":"id","line":4507,"name":"bulbblink"},"temporary":true},"body":[{"kind":"assign","line":4508,"target":{"kind":"id","line":4508,"name":"delay2"},"value":{"kind":"literal","line":4508,"value":1500},"objectAssignment":false,"endLine":4508}]}],"otherwise":[],"endLine":4509},{"kind":"if","line":4510,"branches":[{"condition":{"kind":"binary","line":4510,"op":">","left":{"kind":"id","line":4510,"name":"delay"},"right":{"kind":"literal","line":4510,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4511,"expression":{"kind":"call","line":4511,"target":{"kind":"member","line":4511,"object":{"kind":"id","line":4511,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4511,"value":"CheckBonusMultiplier()"},{"kind":"id","line":4511,"name":"delay"}]},"endLine":4511}]}],"otherwise":[{"kind":"invoke","line":4513,"expression":{"kind":"call","line":4513,"target":{"kind":"id","line":4513,"name":"checkbonusmultiplier"},"args":[]},"endLine":4513}],"endLine":4514},
       // VB 4517: ' Check for Go 1 & 4
{"kind":"if","line":4518,"branches":[{"condition":{"kind":"binary","line":4518,"op":">","left":{"kind":"binary","line":4518,"op":"+","left":{"kind":"id","line":4518,"name":"delay"},"right":{"kind":"id","line":4518,"name":"delay2"}},"right":{"kind":"literal","line":4518,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4519,"expression":{"kind":"call","line":4519,"target":{"kind":"member","line":4519,"object":{"kind":"id","line":4519,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4519,"value":"CheckPart1(): CheckPart4()"},{"kind":"binary","line":4519,"op":"+","left":{"kind":"id","line":4519,"name":"delay"},"right":{"kind":"id","line":4519,"name":"delay2"}}]},"endLine":4519}]}],"otherwise":[{"kind":"invoke","line":4521,"expression":{"kind":"call","line":4521,"target":{"kind":"id","line":4521,"name":"checkpart1"},"args":[]},"endLine":4521},{"kind":"invoke","line":4522,"expression":{"kind":"call","line":4522,"target":{"kind":"id","line":4522,"name":"checkpart4"},"args":[]},"endLine":4522}],"endLine":4523},
       // VB 4527: ' Update last switch hit
{"kind":"assign","line":4528,"target":{"kind":"id","line":4528,"name":"plastswitchhit"},"value":{"kind":"id","line":4528,"name":"gateoffroad2"},"objectAssignment":true,"endLine":4528}]}],"otherwise":[],"endLine":4530}],"visibility":null,"endLine":4532},
 // VB 4535: '

 // VB 4536: ' Pit Stop upper lane First Trigger

 // VB 4537: '
{"kind":"procedure","line":4538,"name":"gatelanepitstop1_hit","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4540: 'AddDebugText "GateLanePitStop1_Hit()"

   // VB 4542: ' Hit only one time 
{"kind":"if","line":4543,"branches":[{"condition":{"kind":"unary","line":4543,"op":"not","value":{"kind":"binary","line":4543,"op":"or","left":{"kind":"binary","line":4543,"op":"is","left":{"kind":"id","line":4543,"name":"plastswitchhit"},"right":{"kind":"id","line":4543,"name":"gatelanepitstop1"},"temporary":true},"right":{"kind":"binary","line":4543,"op":"is","left":{"kind":"id","line":4543,"name":"plastswitchhit"},"right":{"kind":"id","line":4543,"name":"gatelanepitstop2"},"temporary":true},"temporary":true}},"body":[
       // VB 4545: 'AddDebugText "  GateLanePitStop1 activated"

       // VB 4547: ' scoring
{"kind":"invoke","line":4548,"expression":{"kind":"call","line":4548,"target":{"kind":"id","line":4548,"name":"addscore"},"args":[{"kind":"literal","line":4548,"value":10020}]},"endLine":4548},{"kind":"invoke","line":4549,"expression":{"kind":"call","line":4549,"target":{"kind":"id","line":4549,"name":"addbonus"},"args":[{"kind":"literal","line":4549,"value":1010}]},"endLine":4549},
       // VB 4551: ' Update last switch hit
{"kind":"assign","line":4552,"target":{"kind":"id","line":4552,"name":"plastswitchhit"},"value":{"kind":"id","line":4552,"name":"gatelanepitstop1"},"objectAssignment":true,"endLine":4552}]}],"otherwise":[],"endLine":4554}],"visibility":null,"endLine":4556},
 // VB 4559: '

 // VB 4560: ' Pit Stop upper lane Second Trigger

 // VB 4561: '
{"kind":"procedure","line":4562,"name":"gatelanepitstop2_hit","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4564,"declarations":[{"name":"delay","dimensions":null,"value":null}],"preserve":false,"endLine":4564},{"kind":"assign","line":4565,"target":{"kind":"id","line":4565,"name":"delay"},"value":{"kind":"literal","line":4565,"value":0},"objectAssignment":false,"endLine":4565},
   // VB 4567: 'AddDebugText "GateLanePitStop2_Hit()"

   // VB 4569: '  Check If the lane is traverse the good way
{"kind":"if","line":4570,"branches":[{"condition":{"kind":"binary","line":4570,"op":"is","left":{"kind":"id","line":4570,"name":"plastswitchhit"},"right":{"kind":"id","line":4570,"name":"gatelanepitstop1"},"temporary":true},"body":[
       // VB 4572: 'AddDebugText "  GateLanePitStop2 activated"

       // VB 4574: ' scoring
{"kind":"invoke","line":4575,"expression":{"kind":"call","line":4575,"target":{"kind":"id","line":4575,"name":"addscore"},"args":[{"kind":"literal","line":4575,"value":10020}]},"endLine":4575},{"kind":"invoke","line":4576,"expression":{"kind":"call","line":4576,"target":{"kind":"id","line":4576,"name":"addbonus"},"args":[{"kind":"literal","line":4576,"value":1010}]},"endLine":4576},
       // VB 4578: ' Special score If Turbo Mode is active 

       // VB 4579: ' NO : doesn't count in loop for turbo mode

       // VB 4580: 'If (bTurboModeActive = TRUE) Then

       // VB 4581: '  AddTurboModePoints(5000000)

       // VB 4582: 'End If

       // VB 4584: ' Check for ExtraBall
{"kind":"assign","line":4585,"target":{"kind":"id","line":4585,"name":"delay"},"value":{"kind":"call","line":4585,"target":{"kind":"id","line":4585,"name":"checkextraball"},"args":[]},"objectAssignment":false,"endLine":4585},
       // VB 4587: ' Check for Go3 & Go 5
{"kind":"if","line":4588,"branches":[{"condition":{"kind":"binary","line":4588,"op":">","left":{"kind":"id","line":4588,"name":"delay"},"right":{"kind":"literal","line":4588,"value":0},"temporary":true},"body":[{"kind":"invoke","line":4589,"expression":{"kind":"call","line":4589,"target":{"kind":"member","line":4589,"object":{"kind":"id","line":4589,"name":"objschedule"},"name":"enter"},"args":[{"kind":"literal","line":4589,"value":"CheckPart3(): CheckPart5()"},{"kind":"id","line":4589,"name":"delay"}]},"endLine":4589}]}],"otherwise":[{"kind":"invoke","line":4591,"expression":{"kind":"call","line":4591,"target":{"kind":"id","line":4591,"name":"checkpart3"},"args":[]},"endLine":4591},{"kind":"invoke","line":4592,"expression":{"kind":"call","line":4592,"target":{"kind":"id","line":4592,"name":"checkpart5"},"args":[]},"endLine":4592}],"endLine":4593},
       // VB 4596: ' Update last switch hit
{"kind":"assign","line":4597,"target":{"kind":"id","line":4597,"name":"plastswitchhit"},"value":{"kind":"id","line":4597,"name":"gatelanepitstop2"},"objectAssignment":true,"endLine":4597}]}],"otherwise":[],"endLine":4599}],"visibility":null,"endLine":4601},
 // VB 4604: ' ================================================================================================

 // VB 4605: ' Attrack Mode

 // VB 4606: ' ================================================================================================
{"kind":"procedure","line":4608,"name":"dostartattrackmode","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":4610,"declarations":[{"name":"s1","dimensions":null,"value":null}],"preserve":false,"endLine":4610},{"kind":"dim","line":4611,"declarations":[{"name":"s2","dimensions":null,"value":null}],"preserve":false,"endLine":4611},{"kind":"dim","line":4612,"declarations":[{"name":"s3","dimensions":null,"value":null}],"preserve":false,"endLine":4612},
   // VB 4614: 'AddDebugText "DoStartAttrackMode()"

   // VB 4616: ' Reset ball in play	
{"kind":"invoke","line":4617,"expression":{"kind":"call","line":4617,"target":{"kind":"member","line":4617,"object":{"kind":"id","line":4617,"name":"dispsegballinplay"},"name":"setvalue"},"args":[{"kind":"literal","line":4617,"value":0}]},"endLine":4617},
   // VB 4619: ' HUD

   // VB 4621: '                             "123456789012345678901234"
{"kind":"invoke","line":4622,"expression":{"kind":"call","line":4622,"target":{"kind":"id","line":4622,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4622,"value":"[f1][xc][y49] "},{"kind":"id","line":4622,"name":"denone"},{"kind":"literal","line":4622,"value":1000}]},"endLine":4622},{"kind":"invoke","line":4623,"expression":{"kind":"call","line":4623,"target":{"kind":"id","line":4623,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4623,"value":"[f1][xc][y49][bf]PINBALL FANTASIES[/bf]"},{"kind":"id","line":4623,"name":"denone"},{"kind":"literal","line":4623,"value":1500}]},"endLine":4623},{"kind":"invoke","line":4624,"expression":{"kind":"call","line":4624,"target":{"kind":"id","line":4624,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4624,"value":"[f1][xc][y49] "},{"kind":"id","line":4624,"name":"denone"},{"kind":"literal","line":4624,"value":300}]},"endLine":4624},{"kind":"invoke","line":4625,"expression":{"kind":"call","line":4625,"target":{"kind":"id","line":4625,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4625,"value":"[f1][xc][y49][bf]SPEED DEVILS[/bf]"},{"kind":"id","line":4625,"name":"dewipeleft"},{"kind":"literal","line":4625,"value":1200}]},"endLine":4625},{"kind":"invoke","line":4626,"expression":{"kind":"call","line":4626,"target":{"kind":"id","line":4626,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4626,"value":"[f1][xc][y49] "},{"kind":"id","line":4626,"name":"denone"},{"kind":"literal","line":4626,"value":300}]},"endLine":4626},{"kind":"invoke","line":4627,"expression":{"kind":"call","line":4627,"target":{"kind":"id","line":4627,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4627,"value":"[f1][xc][y49]THE REAL SIMULATOR"},{"kind":"id","line":4627,"name":"descrollup"},{"kind":"literal","line":4627,"value":2000}]},"endLine":4627},{"kind":"invoke","line":4628,"expression":{"kind":"call","line":4628,"target":{"kind":"id","line":4628,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4628,"value":"[f1][xc][y49] "},{"kind":"id","line":4628,"name":"descrollupover"},{"kind":"literal","line":4628,"value":1500}]},"endLine":4628},{"kind":"invoke","line":4630,"expression":{"kind":"call","line":4630,"target":{"kind":"id","line":4630,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4630,"value":"[f1][x0][y49]    ADD PLAYERS WITH F1 "},{"kind":"id","line":4630,"name":"descrollleft"},{"kind":"literal","line":4630,"value":0}]},"endLine":4630},{"kind":"invoke","line":4631,"expression":{"kind":"call","line":4631,"target":{"kind":"id","line":4631,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4631,"value":"[f1][x0][y49]TO F8 OR ENTER          "},{"kind":"id","line":4631,"name":"descrollleft"},{"kind":"literal","line":4631,"value":0}]},"endLine":4631},{"kind":"invoke","line":4632,"expression":{"kind":"call","line":4632,"target":{"kind":"id","line":4632,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4632,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4632,"name":"descrollleft"},{"kind":"literal","line":4632,"value":500}]},"endLine":4632},{"kind":"invoke","line":4634,"expression":{"kind":"call","line":4634,"target":{"kind":"id","line":4634,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4634,"value":"[f1][x0][y49]WINNERS DO NOT USE DRUGS"},{"kind":"id","line":4634,"name":"descrollleft"},{"kind":"literal","line":4634,"value":0}]},"endLine":4634},{"kind":"invoke","line":4635,"expression":{"kind":"call","line":4635,"target":{"kind":"id","line":4635,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4635,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4635,"name":"descrollleft"},{"kind":"literal","line":4635,"value":1000}]},"endLine":4635},{"kind":"invoke","line":4637,"expression":{"kind":"call","line":4637,"target":{"kind":"id","line":4637,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4637,"value":"[f1][xc][y49]ALL TIME HIGHSCORES"},{"kind":"id","line":4637,"name":"denone"},{"kind":"literal","line":4637,"value":1500}]},"endLine":4637},{"kind":"invoke","line":4638,"expression":{"kind":"call","line":4638,"target":{"kind":"id","line":4638,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4638,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4638,"name":"dewiperight"},{"kind":"literal","line":4638,"value":0}]},"endLine":4638},{"kind":"invoke","line":4640,"expression":{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"huddmd_queueloop"},"args":[{"kind":"binary","line":4640,"op":"&","left":{"kind":"binary","line":4640,"op":"&","left":{"kind":"binary","line":4640,"op":"&","left":{"kind":"binary","line":4640,"op":"&","left":{"kind":"binary","line":4640,"op":"&","left":{"kind":"literal","line":4640,"value":"[f1][xc][y49]1 "},"right":{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"left"},"args":[{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"pad"},"args":[{"kind":"id","line":4640,"name":"nvhighscore1name"},{"kind":"literal","line":4640,"value":3}]},{"kind":"literal","line":4640,"value":3}]}},"right":{"kind":"literal","line":4640,"value":" - "}},"right":{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"pad"},"args":[{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"cstr"},"args":[{"kind":"id","line":4640,"name":"nvhighscore1"}]},{"kind":"literal","line":4640,"value":10}]}},"right":{"kind":"literal","line":4640,"value":"[f1][xc][y49]        "}},"right":{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"getseparator"},"args":[{"kind":"call","line":4640,"target":{"kind":"id","line":4640,"name":"cstr"},"args":[{"kind":"id","line":4640,"name":"nvhighscore1"}]},{"kind":"literal","line":4640,"value":10}]}},{"kind":"id","line":4640,"name":"descrolldown"},{"kind":"literal","line":4640,"value":1500}]},"endLine":4640},{"kind":"invoke","line":4641,"expression":{"kind":"call","line":4641,"target":{"kind":"id","line":4641,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4641,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4641,"name":"dewiperight"},{"kind":"literal","line":4641,"value":0}]},"endLine":4641},{"kind":"invoke","line":4643,"expression":{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"huddmd_queueloop"},"args":[{"kind":"binary","line":4643,"op":"&","left":{"kind":"binary","line":4643,"op":"&","left":{"kind":"binary","line":4643,"op":"&","left":{"kind":"binary","line":4643,"op":"&","left":{"kind":"binary","line":4643,"op":"&","left":{"kind":"literal","line":4643,"value":"[f1][xc][y49]2 "},"right":{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"left"},"args":[{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"pad"},"args":[{"kind":"id","line":4643,"name":"nvhighscore2name"},{"kind":"literal","line":4643,"value":3}]},{"kind":"literal","line":4643,"value":3}]}},"right":{"kind":"literal","line":4643,"value":" - "}},"right":{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"pad"},"args":[{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"cstr"},"args":[{"kind":"id","line":4643,"name":"nvhighscore2"}]},{"kind":"literal","line":4643,"value":10}]}},"right":{"kind":"literal","line":4643,"value":"[f1][xc][y49]        "}},"right":{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"getseparator"},"args":[{"kind":"call","line":4643,"target":{"kind":"id","line":4643,"name":"cstr"},"args":[{"kind":"id","line":4643,"name":"nvhighscore2"}]},{"kind":"literal","line":4643,"value":10}]}},{"kind":"id","line":4643,"name":"dewipein"},{"kind":"literal","line":4643,"value":1500}]},"endLine":4643},{"kind":"invoke","line":4644,"expression":{"kind":"call","line":4644,"target":{"kind":"id","line":4644,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4644,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4644,"name":"descrollright"},{"kind":"literal","line":4644,"value":0}]},"endLine":4644},{"kind":"invoke","line":4646,"expression":{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"huddmd_queueloop"},"args":[{"kind":"binary","line":4646,"op":"&","left":{"kind":"binary","line":4646,"op":"&","left":{"kind":"binary","line":4646,"op":"&","left":{"kind":"binary","line":4646,"op":"&","left":{"kind":"binary","line":4646,"op":"&","left":{"kind":"literal","line":4646,"value":"[f1][xc][y49]3 "},"right":{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"left"},"args":[{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"pad"},"args":[{"kind":"id","line":4646,"name":"nvhighscore3name"},{"kind":"literal","line":4646,"value":3}]},{"kind":"literal","line":4646,"value":3}]}},"right":{"kind":"literal","line":4646,"value":" - "}},"right":{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"pad"},"args":[{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"cstr"},"args":[{"kind":"id","line":4646,"name":"nvhighscore3"}]},{"kind":"literal","line":4646,"value":10}]}},"right":{"kind":"literal","line":4646,"value":"[f1][xc][y49]        "}},"right":{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"getseparator"},"args":[{"kind":"call","line":4646,"target":{"kind":"id","line":4646,"name":"cstr"},"args":[{"kind":"id","line":4646,"name":"nvhighscore3"}]},{"kind":"literal","line":4646,"value":10}]}},{"kind":"id","line":4646,"name":"descrolldown"},{"kind":"literal","line":4646,"value":1500}]},"endLine":4646},{"kind":"invoke","line":4647,"expression":{"kind":"call","line":4647,"target":{"kind":"id","line":4647,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4647,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4647,"name":"dewipein"},{"kind":"literal","line":4647,"value":0}]},"endLine":4647},{"kind":"invoke","line":4649,"expression":{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"huddmd_queueloop"},"args":[{"kind":"binary","line":4649,"op":"&","left":{"kind":"binary","line":4649,"op":"&","left":{"kind":"binary","line":4649,"op":"&","left":{"kind":"binary","line":4649,"op":"&","left":{"kind":"binary","line":4649,"op":"&","left":{"kind":"literal","line":4649,"value":"[f1][xc][y49]4 "},"right":{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"left"},"args":[{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"pad"},"args":[{"kind":"id","line":4649,"name":"nvhighscore4name"},{"kind":"literal","line":4649,"value":3}]},{"kind":"literal","line":4649,"value":3}]}},"right":{"kind":"literal","line":4649,"value":" - "}},"right":{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"pad"},"args":[{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"cstr"},"args":[{"kind":"id","line":4649,"name":"nvhighscore4"}]},{"kind":"literal","line":4649,"value":10}]}},"right":{"kind":"literal","line":4649,"value":"[f1][xc][y49]        "}},"right":{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"getseparator"},"args":[{"kind":"call","line":4649,"target":{"kind":"id","line":4649,"name":"cstr"},"args":[{"kind":"id","line":4649,"name":"nvhighscore4"}]},{"kind":"literal","line":4649,"value":10}]}},{"kind":"id","line":4649,"name":"descrollup"},{"kind":"literal","line":4649,"value":1500}]},"endLine":4649},{"kind":"invoke","line":4650,"expression":{"kind":"call","line":4650,"target":{"kind":"id","line":4650,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4650,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4650,"name":"descrollright"},{"kind":"literal","line":4650,"value":500}]},"endLine":4650},{"kind":"invoke","line":4652,"expression":{"kind":"call","line":4652,"target":{"kind":"id","line":4652,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4652,"value":"[f1][xc][y2]DIGITAL ILLUSIONS"},{"kind":"id","line":4652,"name":"denone"},{"kind":"literal","line":4652,"value":0}]},"endLine":4652},{"kind":"invoke","line":4653,"expression":{"kind":"call","line":4653,"target":{"kind":"id","line":4653,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4653,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4653,"name":"descrolldown"},{"kind":"literal","line":4653,"value":300}]},"endLine":4653},{"kind":"invoke","line":4654,"expression":{"kind":"call","line":4654,"target":{"kind":"id","line":4654,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4654,"value":"[f1][xc][y2]DIGITAL ILLUSIONS"},{"kind":"id","line":4654,"name":"descrollup"},{"kind":"literal","line":4654,"value":500}]},"endLine":4654},{"kind":"invoke","line":4656,"expression":{"kind":"call","line":4656,"target":{"kind":"id","line":4656,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4656,"value":"[f1][x0][y49]FLIP WITH LEFT AND RIGHT"},{"kind":"id","line":4656,"name":"descrollleft"},{"kind":"literal","line":4656,"value":0}]},"endLine":4656},{"kind":"invoke","line":4657,"expression":{"kind":"call","line":4657,"target":{"kind":"id","line":4657,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4657,"value":"[f1][x0][y49] ALT SHIFT OR AMIGA     "},{"kind":"id","line":4657,"name":"descrollleft"},{"kind":"literal","line":4657,"value":0}]},"endLine":4657},{"kind":"invoke","line":4658,"expression":{"kind":"call","line":4658,"target":{"kind":"id","line":4658,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4658,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4658,"name":"descrollleft"},{"kind":"literal","line":4658,"value":500}]},"endLine":4658},{"kind":"invoke","line":4660,"expression":{"kind":"call","line":4660,"target":{"kind":"id","line":4660,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4660,"value":"[f1][x0][y49]PUSH TABLE WITH SPACE   "},{"kind":"id","line":4660,"name":"descrollleft"},{"kind":"literal","line":4660,"value":0}]},"endLine":4660},{"kind":"invoke","line":4661,"expression":{"kind":"call","line":4661,"target":{"kind":"id","line":4661,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4661,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4661,"name":"descrollleft"},{"kind":"literal","line":4661,"value":500}]},"endLine":4661},{"kind":"invoke","line":4663,"expression":{"kind":"call","line":4663,"target":{"kind":"id","line":4663,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4663,"value":"[f1][x0][y49]CONTROL SPRING WITH MOUS"},{"kind":"id","line":4663,"name":"descrollleft"},{"kind":"literal","line":4663,"value":0}]},"endLine":4663},{"kind":"invoke","line":4664,"expression":{"kind":"call","line":4664,"target":{"kind":"id","line":4664,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4664,"value":"[f1][x0][y49]E OR DOWN ARROW KEY     "},{"kind":"id","line":4664,"name":"descrollleft"},{"kind":"literal","line":4664,"value":0}]},"endLine":4664},{"kind":"invoke","line":4665,"expression":{"kind":"call","line":4665,"target":{"kind":"id","line":4665,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4665,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4665,"name":"descrollleft"},{"kind":"literal","line":4665,"value":500}]},"endLine":4665},{"kind":"invoke","line":4667,"expression":{"kind":"call","line":4667,"target":{"kind":"id","line":4667,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4667,"value":"[f1][x0][y49]WINNERS DO NOT USE DRUGS"},{"kind":"id","line":4667,"name":"descrollleft"},{"kind":"literal","line":4667,"value":0}]},"endLine":4667},{"kind":"invoke","line":4668,"expression":{"kind":"call","line":4668,"target":{"kind":"id","line":4668,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4668,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4668,"name":"descrollleft"},{"kind":"literal","line":4668,"value":500}]},"endLine":4668},{"kind":"invoke","line":4670,"expression":{"kind":"call","line":4670,"target":{"kind":"id","line":4670,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4670,"value":"[f1][x0][y49]P PAUSES THE GAME AND M "},{"kind":"id","line":4670,"name":"descrollleft"},{"kind":"literal","line":4670,"value":0}]},"endLine":4670},{"kind":"invoke","line":4671,"expression":{"kind":"call","line":4671,"target":{"kind":"id","line":4671,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4671,"value":"[f1][x0][y49]TOGGLES INGAME MUSIC ON "},{"kind":"id","line":4671,"name":"descrollleft"},{"kind":"literal","line":4671,"value":0}]},"endLine":4671},{"kind":"invoke","line":4672,"expression":{"kind":"call","line":4672,"target":{"kind":"id","line":4672,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4672,"value":"[f1][x0][y49]AND OFF                 "},{"kind":"id","line":4672,"name":"descrollleft"},{"kind":"literal","line":4672,"value":0}]},"endLine":4672},{"kind":"invoke","line":4673,"expression":{"kind":"call","line":4673,"target":{"kind":"id","line":4673,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4673,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4673,"name":"descrollleft"},{"kind":"literal","line":4673,"value":500}]},"endLine":4673},{"kind":"invoke","line":4675,"expression":{"kind":"call","line":4675,"target":{"kind":"id","line":4675,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4675,"value":"[f1][xc][y2]DIGITAL ILLUSIONS"},{"kind":"id","line":4675,"name":"denone"},{"kind":"literal","line":4675,"value":0}]},"endLine":4675},{"kind":"invoke","line":4676,"expression":{"kind":"call","line":4676,"target":{"kind":"id","line":4676,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4676,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4676,"name":"descrolldown"},{"kind":"literal","line":4676,"value":300}]},"endLine":4676},{"kind":"invoke","line":4677,"expression":{"kind":"call","line":4677,"target":{"kind":"id","line":4677,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4677,"value":"[f1][xc][y2]DIGITAL ILLUSIONS"},{"kind":"id","line":4677,"name":"descrollup"},{"kind":"literal","line":4677,"value":500}]},"endLine":4677},{"kind":"invoke","line":4679,"expression":{"kind":"call","line":4679,"target":{"kind":"id","line":4679,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4679,"value":"[f1][x0][y49]ESC EXIT THE GAME AND SA"},{"kind":"id","line":4679,"name":"descrollleft"},{"kind":"literal","line":4679,"value":0}]},"endLine":4679},{"kind":"invoke","line":4680,"expression":{"kind":"call","line":4680,"target":{"kind":"id","line":4680,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4680,"value":"[f1][x0][y49]VE THE HIGHSCORES"},{"kind":"id","line":4680,"name":"descrollleft"},{"kind":"literal","line":4680,"value":0}]},"endLine":4680},{"kind":"invoke","line":4681,"expression":{"kind":"call","line":4681,"target":{"kind":"id","line":4681,"name":"huddmd_queueloop"},"args":[{"kind":"literal","line":4681,"value":"[f1][x0][y49]                        "},{"kind":"id","line":4681,"name":"descrollleft"},{"kind":"literal","line":4681,"value":500}]},"endLine":4681},
   // VB 4683: ' Start Music
{"kind":"invoke","line":4684,"expression":{"kind":"call","line":4684,"target":{"kind":"id","line":4684,"name":"fpr_playmusic"},"args":[{"kind":"literal","line":4684,"value":"music_attrack_mode_04"},{"kind":"id","line":4684,"name":"true"},{"kind":"id","line":4684,"name":"true"}]},"endLine":4684}],"visibility":null,"endLine":4686},
 // VB 4689: ' ================================================================================================

 // VB 4690: ' HUD & Translite Table Functions

 // VB 4691: ' ================================================================================================

 // VB 4692: ' .QueueText ( <String> Text, <Enumeration> Effect, <Integer> TimeOn, <Integer> StartDelay, <Boolean> FlushQueue, <String> SoundEffect ) 

 // VB 4693: ' .FlushQueue () 

 // VB 4696: '

 // VB 4697: ' Queue a message to the HUD

 // VB 4698: '
{"kind":"procedure","line":4699,"name":"huddmd_flush","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4701: 'AddDebugText "HudDmd_Flush()"
{"kind":"invoke","line":4703,"expression":{"kind":"call","line":4703,"target":{"kind":"member","line":4703,"object":{"kind":"id","line":4703,"name":"huddmd"},"name":"flushqueue"},"args":[]},"endLine":4703},{"kind":"invoke","line":4704,"expression":{"kind":"call","line":4704,"target":{"kind":"id","line":4704,"name":"huddmd_queue"},"args":[{"kind":"literal","line":4704,"value":"[na]"},{"kind":"id","line":4704,"name":"denone"},{"kind":"literal","line":4704,"value":10}]},"endLine":4704}],"visibility":null,"endLine":4706},
 // VB 4708: '

 // VB 4709: ' Queue a message to the HUD

 // VB 4710: '
{"kind":"procedure","line":4711,"name":"huddmd_queue","procedureKind":"sub","mode":null,"params":[{"name":"txt","byval":false},{"name":"fx","byval":false},{"name":"tm","byval":false}],"body":[
   // VB 4713: 'AddDebugText "HudDmd_Queue(" & txt & ", " & fx & ", " & tm & ")"
{"kind":"if","line":4715,"branches":[{"condition":{"kind":"binary","line":4715,"op":"and","left":{"kind":"binary","line":4715,"op":"=","left":{"kind":"id","line":4715,"name":"boffroadactive"},"right":{"kind":"id","line":4715,"name":"false"},"temporary":true},"right":{"kind":"binary","line":4715,"op":"=","left":{"kind":"id","line":4715,"name":"bturbomodeactive"},"right":{"kind":"id","line":4715,"name":"false"},"temporary":true},"temporary":true},"body":[{"kind":"invoke","line":4717,"expression":{"kind":"call","line":4717,"target":{"kind":"member","line":4717,"object":{"kind":"id","line":4717,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"id","line":4717,"name":"txt"},{"kind":"id","line":4717,"name":"fx"},{"kind":"id","line":4717,"name":"tm"},{"kind":"id","line":4717,"name":"true"}]},"endLine":4717}]}],"otherwise":[],"endLine":4719}],"visibility":null,"endLine":4721},
 // VB 4723: '

 // VB 4724: ' Queue a message to the HUD and play a sound

 // VB 4725: '
{"kind":"procedure","line":4726,"name":"huddmd_queuesound","procedureKind":"sub","mode":null,"params":[{"name":"txt","byval":false},{"name":"fx","byval":false},{"name":"tm","byval":false},{"name":"sound","byval":false}],"body":[
   // VB 4728: 'AddDebugText "HudDmd_Queue(" & txt & ", " & fx & ", " & tm & ")"
{"kind":"if","line":4730,"branches":[{"condition":{"kind":"binary","line":4730,"op":"and","left":{"kind":"binary","line":4730,"op":"=","left":{"kind":"id","line":4730,"name":"boffroadactive"},"right":{"kind":"id","line":4730,"name":"false"},"temporary":true},"right":{"kind":"binary","line":4730,"op":"=","left":{"kind":"id","line":4730,"name":"bturbomodeactive"},"right":{"kind":"id","line":4730,"name":"false"},"temporary":true},"temporary":true},"body":[{"kind":"invoke","line":4732,"expression":{"kind":"call","line":4732,"target":{"kind":"member","line":4732,"object":{"kind":"id","line":4732,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"id","line":4732,"name":"txt"},{"kind":"id","line":4732,"name":"fx"},{"kind":"id","line":4732,"name":"tm"},{"kind":"id","line":4732,"name":"true"},{"kind":"id","line":4732,"name":"sound"}]},"endLine":4732}]}],"otherwise":[],"endLine":4734}],"visibility":null,"endLine":4736},
 // VB 4737: '

 // VB 4739: ' Queue a message to the HUD, and loop if queue is empty

 // VB 4740: '
{"kind":"procedure","line":4741,"name":"huddmd_queueloop","procedureKind":"sub","mode":null,"params":[{"name":"txt","byval":false},{"name":"fx","byval":false},{"name":"tm","byval":false}],"body":[
   // VB 4743: 'AddDebugText "HudDmd_QueueLoop(" & txt & ", " & fx & ", " & tm & ")"
{"kind":"if","line":4745,"branches":[{"condition":{"kind":"binary","line":4745,"op":"and","left":{"kind":"binary","line":4745,"op":"=","left":{"kind":"id","line":4745,"name":"boffroadactive"},"right":{"kind":"id","line":4745,"name":"false"},"temporary":true},"right":{"kind":"binary","line":4745,"op":"=","left":{"kind":"id","line":4745,"name":"bturbomodeactive"},"right":{"kind":"id","line":4745,"name":"false"},"temporary":true},"temporary":true},"body":[{"kind":"invoke","line":4747,"expression":{"kind":"call","line":4747,"target":{"kind":"member","line":4747,"object":{"kind":"id","line":4747,"name":"huddmd"},"name":"queuetext"},"args":[{"kind":"id","line":4747,"name":"txt"},{"kind":"id","line":4747,"name":"fx"},{"kind":"id","line":4747,"name":"tm"},{"kind":"id","line":4747,"name":"false"}]},"endLine":4747}]}],"otherwise":[],"endLine":4749}],"visibility":null,"endLine":4751},
 // VB 4754: '

 // VB 4755: ' Event when HUD queue is empty

 // VB 4756: '
{"kind":"procedure","line":4757,"name":"huddmd_empty","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4759: 'AddDebugText "HudDmd_Empty()"
{"kind":"invoke","line":4761,"expression":{"kind":"call","line":4761,"target":{"kind":"id","line":4761,"name":"updatedmd"},"args":[]},"endLine":4761}],"visibility":null,"endLine":4763},
 // VB 4766: '

 // VB 4767: ' Update score displays on translite

 // VB 4768: '
{"kind":"procedure","line":4769,"name":"updatetranslitescores","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4771: 'AddDebugText "UpdateTransliteScores()"

   // VB 4773: ' Display score on translite
{"kind":"select","line":4774,"value":{"kind":"id","line":4774,"name":"icurrentplayer","temporary":true},"cases":[{"otherwise":false,"values":[{"kind":"literal","line":4775,"value":1}],"body":[{"kind":"invoke","line":4776,"expression":{"kind":"call","line":4776,"target":{"kind":"member","line":4776,"object":{"kind":"id","line":4776,"name":"dispsegplayer1"},"name":"setvalue"},"args":[{"kind":"id","line":4776,"name":"nvscore1"}]},"endLine":4776}]},{"otherwise":false,"values":[{"kind":"literal","line":4777,"value":2}],"body":[{"kind":"invoke","line":4778,"expression":{"kind":"call","line":4778,"target":{"kind":"member","line":4778,"object":{"kind":"id","line":4778,"name":"dispsegplayer2"},"name":"setvalue"},"args":[{"kind":"id","line":4778,"name":"nvscore2"}]},"endLine":4778}]},{"otherwise":false,"values":[{"kind":"literal","line":4779,"value":3}],"body":[{"kind":"invoke","line":4780,"expression":{"kind":"call","line":4780,"target":{"kind":"member","line":4780,"object":{"kind":"id","line":4780,"name":"dispsegplayer3"},"name":"setvalue"},"args":[{"kind":"id","line":4780,"name":"nvscore3"}]},"endLine":4780}]},{"otherwise":false,"values":[{"kind":"literal","line":4781,"value":4}],"body":[{"kind":"invoke","line":4782,"expression":{"kind":"call","line":4782,"target":{"kind":"member","line":4782,"object":{"kind":"id","line":4782,"name":"dispsegplayer4"},"name":"setvalue"},"args":[{"kind":"id","line":4782,"name":"nvscore4"}]},"endLine":4782}]}],"endLine":4783}],"visibility":null,"endLine":4785},
 // VB 4788: '

 // VB 4789: ' Update score displays on dmd

 // VB 4790: '
{"kind":"procedure","line":4793,"name":"getseparator","procedureKind":"function","mode":null,"params":[{"name":"s2","byval":false},{"name":"num","byval":false}],"body":[{"kind":"dim","line":4795,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":4795},{"kind":"dim","line":4796,"declarations":[{"name":"s3","dimensions":null,"value":null}],"preserve":false,"endLine":4796},{"kind":"assign","line":4798,"target":{"kind":"id","line":4798,"name":"i"},"value":{"kind":"literal","line":4798,"value":3},"objectAssignment":false,"endLine":4798},{"kind":"assign","line":4799,"target":{"kind":"id","line":4799,"name":"s3"},"value":{"kind":"literal","line":4799,"value":" "},"objectAssignment":false,"endLine":4799},{"kind":"loop","line":4801,"pre":{"kind":"binary","line":4801,"op":"<","left":{"kind":"id","line":4801,"name":"i"},"right":{"kind":"id","line":4801,"name":"num"},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"if","line":4803,"branches":[{"condition":{"kind":"binary","line":4803,"op":">","left":{"kind":"call","line":4803,"target":{"kind":"id","line":4803,"name":"len"},"args":[{"kind":"id","line":4803,"name":"s2"}]},"right":{"kind":"id","line":4803,"name":"i"},"temporary":true},"body":[{"kind":"assign","line":4804,"target":{"kind":"id","line":4804,"name":"s3"},"value":{"kind":"binary","line":4804,"op":"&","left":{"kind":"literal","line":4804,"value":",  "},"right":{"kind":"id","line":4804,"name":"s3"}},"objectAssignment":false,"endLine":4804}]}],"otherwise":[],"endLine":4805},{"kind":"assign","line":4807,"target":{"kind":"id","line":4807,"name":"i"},"value":{"kind":"binary","line":4807,"op":"+","left":{"kind":"id","line":4807,"name":"i"},"right":{"kind":"literal","line":4807,"value":3}},"objectAssignment":false,"endLine":4807}],"endLine":4808},{"kind":"assign","line":4811,"target":{"kind":"id","line":4811,"name":"getseparator"},"value":{"kind":"call","line":4811,"target":{"kind":"id","line":4811,"name":"pad"},"args":[{"kind":"id","line":4811,"name":"s3"},{"kind":"id","line":4811,"name":"num"}]},"objectAssignment":false,"endLine":4811}],"visibility":null,"endLine":4813},{"kind":"procedure","line":4817,"name":"pad","procedureKind":"function","mode":null,"params":[{"name":"s2","byval":false},{"name":"num","byval":false}],"body":[{"kind":"if","line":4819,"branches":[{"condition":{"kind":"binary","line":4819,"op":"<","left":{"kind":"call","line":4819,"target":{"kind":"id","line":4819,"name":"len"},"args":[{"kind":"id","line":4819,"name":"s2"}]},"right":{"kind":"id","line":4819,"name":"num"},"temporary":true},"body":[{"kind":"assign","line":4820,"target":{"kind":"id","line":4820,"name":"pad"},"value":{"kind":"binary","line":4820,"op":"&","left":{"kind":"call","line":4820,"target":{"kind":"id","line":4820,"name":"string"},"args":[{"kind":"binary","line":4820,"op":"-","left":{"kind":"id","line":4820,"name":"num"},"right":{"kind":"call","line":4820,"target":{"kind":"id","line":4820,"name":"len"},"args":[{"kind":"id","line":4820,"name":"s2"}]}},{"kind":"literal","line":4820,"value":" "}]},"right":{"kind":"id","line":4820,"name":"s2"}},"objectAssignment":false,"endLine":4820}]}],"otherwise":[{"kind":"assign","line":4822,"target":{"kind":"id","line":4822,"name":"pad"},"value":{"kind":"id","line":4822,"name":"s2"},"objectAssignment":false,"endLine":4822}],"endLine":4823}],"visibility":null,"endLine":4825},{"kind":"procedure","line":4827,"name":"updatedmd","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4829: 'AddDebugText "UpdateDmd()"
{"kind":"dim","line":4831,"declarations":[{"name":"s2","dimensions":null,"value":null}],"preserve":false,"endLine":4831},{"kind":"dim","line":4832,"declarations":[{"name":"s3","dimensions":null,"value":null}],"preserve":false,"endLine":4832},{"kind":"dim","line":4833,"declarations":[{"name":"posx","dimensions":null,"value":null}],"preserve":false,"endLine":4833},{"kind":"if","line":4836,"branches":[{"condition":{"kind":"binary","line":4836,"op":"=","left":{"kind":"id","line":4836,"name":"boffroadactive"},"right":{"kind":"id","line":4836,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":4838,"target":{"kind":"id","line":4838,"name":"s2"},"value":{"kind":"call","line":4838,"target":{"kind":"id","line":4838,"name":"cstr"},"args":[{"kind":"id","line":4838,"name":"aioffroadpoints"}]},"objectAssignment":false,"endLine":4838},{"kind":"assign","line":4839,"target":{"kind":"id","line":4839,"name":"s3"},"value":{"kind":"binary","line":4839,"op":"&","left":{"kind":"binary","line":4839,"op":"&","left":{"kind":"binary","line":4839,"op":"&","left":{"kind":"binary","line":4839,"op":"&","left":{"kind":"binary","line":4839,"op":"&","left":{"kind":"literal","line":4839,"value":"[na][f1][xc][y49]"},"right":{"kind":"call","line":4839,"target":{"kind":"id","line":4839,"name":"pad"},"args":[{"kind":"id","line":4839,"name":"s2"},{"kind":"literal","line":4839,"value":10}]}},"right":{"kind":"literal","line":4839,"value":"[f1][xc][y49]"}},"right":{"kind":"call","line":4839,"target":{"kind":"id","line":4839,"name":"getseparator"},"args":[{"kind":"id","line":4839,"name":"s2"},{"kind":"literal","line":4839,"value":10}]}},"right":{"kind":"literal","line":4839,"value":"[f2][x176][y51]"}},"right":{"kind":"call","line":4839,"target":{"kind":"id","line":4839,"name":"pad"},"args":[{"kind":"call","line":4839,"target":{"kind":"id","line":4839,"name":"cstr"},"args":[{"kind":"id","line":4839,"name":"aioffroadcounter"}]},{"kind":"literal","line":4839,"value":2}]}},"objectAssignment":false,"endLine":4839}]}],"otherwise":[{"kind":"if","line":4842,"branches":[{"condition":{"kind":"binary","line":4842,"op":"=","left":{"kind":"id","line":4842,"name":"bturbomodeactive"},"right":{"kind":"id","line":4842,"name":"true"},"temporary":true},"body":[{"kind":"assign","line":4844,"target":{"kind":"id","line":4844,"name":"s2"},"value":{"kind":"call","line":4844,"target":{"kind":"id","line":4844,"name":"cstr"},"args":[{"kind":"id","line":4844,"name":"aiturbomodepoints"}]},"objectAssignment":false,"endLine":4844},{"kind":"assign","line":4845,"target":{"kind":"id","line":4845,"name":"s3"},"value":{"kind":"binary","line":4845,"op":"&","left":{"kind":"binary","line":4845,"op":"&","left":{"kind":"binary","line":4845,"op":"&","left":{"kind":"binary","line":4845,"op":"&","left":{"kind":"binary","line":4845,"op":"&","left":{"kind":"literal","line":4845,"value":"[na][f1][xc][y49]"},"right":{"kind":"call","line":4845,"target":{"kind":"id","line":4845,"name":"pad"},"args":[{"kind":"id","line":4845,"name":"s2"},{"kind":"literal","line":4845,"value":10}]}},"right":{"kind":"literal","line":4845,"value":"[f1][xc][y49]"}},"right":{"kind":"call","line":4845,"target":{"kind":"id","line":4845,"name":"getseparator"},"args":[{"kind":"id","line":4845,"name":"s2"},{"kind":"literal","line":4845,"value":10}]}},"right":{"kind":"literal","line":4845,"value":"[f2][x176][y51]"}},"right":{"kind":"call","line":4845,"target":{"kind":"id","line":4845,"name":"pad"},"args":[{"kind":"call","line":4845,"target":{"kind":"id","line":4845,"name":"cstr"},"args":[{"kind":"id","line":4845,"name":"aiturbomodecounter"}]},{"kind":"literal","line":4845,"value":2}]}},"objectAssignment":false,"endLine":4845}]}],"otherwise":[{"kind":"assign","line":4849,"target":{"kind":"id","line":4849,"name":"s2"},"value":{"kind":"call","line":4849,"target":{"kind":"id","line":4849,"name":"cstr"},"args":[{"kind":"call","line":4849,"target":{"kind":"id","line":4849,"name":"nvscore"},"args":[{"kind":"id","line":4849,"name":"icurrentplayer"}]}]},"objectAssignment":false,"endLine":4849},{"kind":"assign","line":4850,"target":{"kind":"id","line":4850,"name":"s3"},"value":{"kind":"binary","line":4850,"op":"&","left":{"kind":"binary","line":4850,"op":"&","left":{"kind":"binary","line":4850,"op":"&","left":{"kind":"binary","line":4850,"op":"&","left":{"kind":"binary","line":4850,"op":"&","left":{"kind":"literal","line":4850,"value":"[na][f3][x2][y50]PLAYER "},"right":{"kind":"call","line":4850,"target":{"kind":"id","line":4850,"name":"cstr"},"args":[{"kind":"id","line":4850,"name":"icurrentplayer"}]}},"right":{"kind":"literal","line":4850,"value":"[f3][x2][y57]BALL "}},"right":{"kind":"call","line":4850,"target":{"kind":"id","line":4850,"name":"cstr"},"args":[{"kind":"binary","line":4850,"op":"-","left":{"kind":"binary","line":4850,"op":"+","left":{"kind":"id","line":4850,"name":"nvballspergame"},"right":{"kind":"literal","line":4850,"value":1}},"right":{"kind":"call","line":4850,"target":{"kind":"id","line":4850,"name":"aiballsremaining"},"args":[{"kind":"id","line":4850,"name":"icurrentplayer"}]}}]}},"right":{"kind":"literal","line":4850,"value":"[f1][x110][y49]"}},"right":{"kind":"call","line":4850,"target":{"kind":"id","line":4850,"name":"pad"},"args":[{"kind":"id","line":4850,"name":"s2"},{"kind":"literal","line":4850,"value":10}]}},"objectAssignment":false,"endLine":4850},{"kind":"assign","line":4851,"target":{"kind":"id","line":4851,"name":"s3"},"value":{"kind":"binary","line":4851,"op":"&","left":{"kind":"binary","line":4851,"op":"&","left":{"kind":"id","line":4851,"name":"s3"},"right":{"kind":"literal","line":4851,"value":"[f1][x110][y49]"}},"right":{"kind":"call","line":4851,"target":{"kind":"id","line":4851,"name":"getseparator"},"args":[{"kind":"id","line":4851,"name":"s2"},{"kind":"literal","line":4851,"value":10}]}},"objectAssignment":false,"endLine":4851}],"endLine":4853}],"endLine":4854},{"kind":"assign","line":4857,"target":{"kind":"member","line":4857,"object":{"kind":"id","line":4857,"name":"huddmd"},"name":"text"},"value":{"kind":"id","line":4857,"name":"s3"},"objectAssignment":false,"endLine":4857}],"visibility":null,"endLine":4859},
 // VB 4863: ' ================================================================================================

 // VB 4864: ' Music & Sound Functions

 // VB 4865: ' ================================================================================================

 // VB 4866: '

 // VB 4867: 'PlaySound( <String> SoundName, <Float> Volume) 

 // VB 4868: 'PlayMusic( <Integer> Channel, <String> MusicName, <Boolean> Repeat, <Float> Volume, <Integer> StartDelay )    

 // VB 4869: 'StopMusic( <Integer> Channel ) 

 // VB 4870: 'EffectMusic( <Integer> Channel, <Enumeration> fpMusicEffect, <Float> Volume, <Integer> Time )

 // VB 4871: 'FuturePinball_MusicFinished( byVal Channel ) 

 // VB 4872: '
{"kind":"dim","line":4874,"declarations":[{"name":"bmusicinplay","dimensions":null,"value":null}],"preserve":false,"endLine":4874},{"kind":"dim","line":4875,"declarations":[{"name":"binterinplay","dimensions":null,"value":null}],"preserve":false,"endLine":4875},{"kind":"dim","line":4877,"declarations":[{"name":"snextmusic","dimensions":null,"value":null}],"preserve":false,"endLine":4877},{"kind":"dim","line":4878,"declarations":[{"name":"bnextmusicrepeat","dimensions":null,"value":null}],"preserve":false,"endLine":4878},
 // VB 4881: '

 // VB 4882: ' Initialize FPR music system :

 // VB 4883: '  . There is one main music playing

 // VB 4884: '  . Event can play a intermediate music, with pause the main music and resume it after played

 // VB 4885: '
{"kind":"procedure","line":4886,"name":"fpr_initmusic","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4888: 'AddDebugText "FPR_InitMusic()"
{"kind":"assign","line":4890,"target":{"kind":"id","line":4890,"name":"snextmusic"},"value":{"kind":"literal","line":4890,"value":""},"objectAssignment":false,"endLine":4890},{"kind":"assign","line":4891,"target":{"kind":"id","line":4891,"name":"bnextmusicrepeat"},"value":{"kind":"id","line":4891,"name":"false"},"objectAssignment":false,"endLine":4891}],"visibility":null,"endLine":4892},
 // VB 4894: '

 // VB 4895: ' Play the music named sName, immédiatly of aften the current music (bRepeat means that music should be looped or not)

 // VB 4896: '
{"kind":"procedure","line":4897,"name":"fpr_playmusic","procedureKind":"sub","mode":null,"params":[{"name":"sname","byval":false},{"name":"bimmediatly","byval":false},{"name":"brepeat","byval":false}],"body":[
   // VB 4900: 'AddDebugText "FPR_InitMusic("&sName&""&bImmediatly&""&bRepeat&")"

   // VB 4902: ' Save music name and condition
{"kind":"assign","line":4903,"target":{"kind":"id","line":4903,"name":"snextmusic"},"value":{"kind":"id","line":4903,"name":"sname"},"objectAssignment":false,"endLine":4903},{"kind":"assign","line":4904,"target":{"kind":"id","line":4904,"name":"bnextmusicrepeat"},"value":{"kind":"id","line":4904,"name":"brepeat"},"objectAssignment":false,"endLine":4904},
   // VB 4906: ' Start the music 
{"kind":"if","line":4907,"branches":[{"condition":{"kind":"binary","line":4907,"op":"or","left":{"kind":"binary","line":4907,"op":"=","left":{"kind":"id","line":4907,"name":"bimmediatly"},"right":{"kind":"id","line":4907,"name":"true"},"temporary":true},"right":{"kind":"binary","line":4907,"op":"=","left":{"kind":"id","line":4907,"name":"bmusicinplay"},"right":{"kind":"id","line":4907,"name":"false"},"temporary":true},"temporary":true},"body":[{"kind":"invoke","line":4908,"expression":{"kind":"call","line":4908,"target":{"kind":"id","line":4908,"name":"fpr_playnextmusic"},"args":[]},"endLine":4908}]}],"otherwise":[],"endLine":4909}],"visibility":null,"endLine":4911},
 // VB 4913: '

 // VB 4914: '

 // VB 4915: '
{"kind":"procedure","line":4916,"name":"fpr_playnextmusic","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4918: 'AddDebugText "FPR_PlayNextMusic()"

   // VB 4920: ' If a music is queued, play it
{"kind":"if","line":4921,"branches":[{"condition":{"kind":"unary","line":4921,"op":"not","value":{"kind":"binary","line":4921,"op":"=","left":{"kind":"id","line":4921,"name":"snextmusic"},"right":{"kind":"literal","line":4921,"value":""},"temporary":true},"temporary":true},"body":[
       // VB 4922: ' If a InterMusic is in play, stop it
{"kind":"if","line":4923,"branches":[{"condition":{"kind":"binary","line":4923,"op":"=","left":{"kind":"id","line":4923,"name":"binterinplay"},"right":{"kind":"id","line":4923,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4924,"expression":{"kind":"call","line":4924,"target":{"kind":"id","line":4924,"name":"fpr_stopintermusic"},"args":[]},"endLine":4924}]}],"otherwise":[],"endLine":4925},
       // VB 4927: ' If a Music is in play, stop it
{"kind":"if","line":4928,"branches":[{"condition":{"kind":"binary","line":4928,"op":"=","left":{"kind":"id","line":4928,"name":"bmusicinplay"},"right":{"kind":"id","line":4928,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":4929,"expression":{"kind":"call","line":4929,"target":{"kind":"id","line":4929,"name":"fpr_stopmusic"},"args":[]},"endLine":4929}]}],"otherwise":[],"endLine":4930},
       // VB 4932: ' Start playing
{"kind":"assign","line":4933,"target":{"kind":"id","line":4933,"name":"bmusicinplay"},"value":{"kind":"id","line":4933,"name":"true"},"objectAssignment":false,"endLine":4933},{"kind":"invoke","line":4934,"expression":{"kind":"call","line":4934,"target":{"kind":"id","line":4934,"name":"playmusic"},"args":[{"kind":"literal","line":4934,"value":1},{"kind":"id","line":4934,"name":"snextmusic"},{"kind":"id","line":4934,"name":"bnextmusicrepeat"}]},"endLine":4934},
       // VB 4936: ' No more music in the queue
{"kind":"assign","line":4937,"target":{"kind":"id","line":4937,"name":"snextmusic"},"value":{"kind":"literal","line":4937,"value":""},"objectAssignment":false,"endLine":4937},{"kind":"assign","line":4938,"target":{"kind":"id","line":4938,"name":"bnextmusicrepeat"},"value":{"kind":"id","line":4938,"name":"false"},"objectAssignment":false,"endLine":4938}]}],"otherwise":[],"endLine":4940}],"visibility":null,"endLine":4942},
 // VB 4944: '

 // VB 4945: '

 // VB 4946: '
{"kind":"procedure","line":4947,"name":"fpr_playintermusic","procedureKind":"sub","mode":null,"params":[{"name":"sname","byval":false}],"body":[
   // VB 4949: 'AddDebugText "FPR_PlayInterMusic()"

   // VB 4951: ' Pause the main music, if not a InterMusic already playing
{"kind":"if","line":4952,"branches":[{"condition":{"kind":"binary","line":4952,"op":"and","left":{"kind":"binary","line":4952,"op":"=","left":{"kind":"id","line":4952,"name":"bmusicinplay"},"right":{"kind":"id","line":4952,"name":"true"},"temporary":true},"right":{"kind":"binary","line":4952,"op":"=","left":{"kind":"id","line":4952,"name":"binterinplay"},"right":{"kind":"id","line":4952,"name":"false"},"temporary":true},"temporary":true},"body":[{"kind":"invoke","line":4953,"expression":{"kind":"call","line":4953,"target":{"kind":"id","line":4953,"name":"effectmusic"},"args":[{"kind":"literal","line":4953,"value":1},{"kind":"id","line":4953,"name":"fadeoutandpause"},{"kind":"literal","line":4953,"value":0},{"kind":"literal","line":4953,"value":250}]},"endLine":4953}]}],"otherwise":[],"endLine":4954},
   // VB 4956: ' Play the InterMusic
{"kind":"assign","line":4957,"target":{"kind":"id","line":4957,"name":"binterinplay"},"value":{"kind":"id","line":4957,"name":"true"},"objectAssignment":false,"endLine":4957},{"kind":"invoke","line":4958,"expression":{"kind":"call","line":4958,"target":{"kind":"id","line":4958,"name":"playmusic"},"args":[{"kind":"literal","line":4958,"value":2},{"kind":"id","line":4958,"name":"sname"}]},"endLine":4958}],"visibility":null,"endLine":4960},
 // VB 4962: '

 // VB 4963: ' Stop the music

 // VB 4964: '
{"kind":"procedure","line":4965,"name":"fpr_stopmusic","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4967: 'AddDebugText "FPR_StopMusic()"
{"kind":"invoke","line":4969,"expression":{"kind":"call","line":4969,"target":{"kind":"id","line":4969,"name":"stopmusic"},"args":[{"kind":"literal","line":4969,"value":1}]},"endLine":4969},{"kind":"assign","line":4970,"target":{"kind":"id","line":4970,"name":"bmusicinplay"},"value":{"kind":"id","line":4970,"name":"false"},"objectAssignment":false,"endLine":4970}],"visibility":null,"endLine":4971},
 // VB 4974: '

 // VB 4975: ' Stop the InterMusic

 // VB 4976: '
{"kind":"procedure","line":4977,"name":"fpr_stopintermusic","procedureKind":"sub","mode":null,"params":[],"body":[
   // VB 4979: 'AddDebugText "FPR_StopInterMusic()"
{"kind":"invoke","line":4981,"expression":{"kind":"call","line":4981,"target":{"kind":"id","line":4981,"name":"stopmusic"},"args":[{"kind":"literal","line":4981,"value":2}]},"endLine":4981},{"kind":"assign","line":4982,"target":{"kind":"id","line":4982,"name":"binterinplay"},"value":{"kind":"id","line":4982,"name":"false"},"objectAssignment":false,"endLine":4982}],"visibility":null,"endLine":4983},
 // VB 4985: '

 // VB 4986: '

 // VB 4987: '
{"kind":"procedure","line":4988,"name":"futurepinball_musicfinished","procedureKind":"sub","mode":null,"params":[{"name":"ichannel","byval":false}],"body":[
   // VB 4990: 'AddDebugText "FuturePinball_MusicFinished()" & iChannel
{"kind":"select","line":4993,"value":{"kind":"id","line":4993,"name":"ichannel","temporary":true},"cases":[{"otherwise":false,"values":[{"kind":"literal","line":4994,"value":1}],"body":[
       // VB 4995: ' Main music stop
{"kind":"assign","line":4996,"target":{"kind":"id","line":4996,"name":"bmusicinplay"},"value":{"kind":"id","line":4996,"name":"false"},"objectAssignment":false,"endLine":4996},
       // VB 4998: ' Check if a music is queued
{"kind":"invoke","line":4999,"expression":{"kind":"call","line":4999,"target":{"kind":"id","line":4999,"name":"fpr_playnextmusic"},"args":[]},"endLine":4999}]},{"otherwise":false,"values":[{"kind":"literal","line":5001,"value":2}],"body":[
       // VB 5002: ' Inter music stop
{"kind":"assign","line":5003,"target":{"kind":"id","line":5003,"name":"binterinplay"},"value":{"kind":"id","line":5003,"name":"false"},"objectAssignment":false,"endLine":5003},{"kind":"if","line":5005,"branches":[{"condition":{"kind":"binary","line":5005,"op":"=","left":{"kind":"id","line":5005,"name":"bmusicinplay"},"right":{"kind":"id","line":5005,"name":"true"},"temporary":true},"body":[
           // VB 5006: ' Restart the main music
{"kind":"invoke","line":5007,"expression":{"kind":"call","line":5007,"target":{"kind":"id","line":5007,"name":"effectmusic"},"args":[{"kind":"literal","line":5007,"value":1},{"kind":"id","line":5007,"name":"playandfadein"},{"kind":"literal","line":5007,"value":1},{"kind":"literal","line":5007,"value":1000}]},"endLine":5007}]}],"otherwise":[],"endLine":5008}]}],"endLine":5010}],"visibility":null,"endLine":5012},
 // VB 5016: '------------------------------------------------------------

 // VB 5017: '-------------------- PROPST TIMER CLASSES ------------------

 // VB 5018: '------------------ By Lars Thomas Boye, 2006 ---------------

 // VB 5019: '------------------------------------------------------------

 // VB 5021: '---------------------------CLASS Schedule--------------------------

 // VB 5022: ' This class is a timer for scheduling statements of code to be run after a

 // VB 5023: ' specific amount of time. It is meant as a general timer, to remove the

 // VB 5024: ' need to make a specific timer for every little timed event. The statements

 // VB 5025: ' scheduled are strings of single-line visual basic script. Several statements

 // VB 5026: ' can be scheduled for the same time, but more lines of code should be put in a

 // VB 5027: ' sub so the sub can be scheduled as a single line. It has a capacity of 40

 // VB 5028: ' simultaniously scheduled statements, so it can hold quite a queue of events.

 // VB 5029: ' A statement can be given an id number, so specific statements can be cancelled.

 // VB 5030: ' And there are methods for cancelling or instantly running all remaining events,

 // VB 5031: ' except those specified as non-removable. This should be done between rounds

 // VB 5032: ' and at other important state changes, so there is no risk of calling waiting

 // VB 5033: ' events from the previous round, but some events might be independent of such

 // VB 5034: ' changes, so those should be entered as non-removable. The timer uses

 // VB 5035: ' increments of 100 milliseconds, so it is not meant for very short intervals or

 // VB 5036: ' great accuracy (since the object uses a single timer for all statements, there

 // VB 5037: ' is an error margin of +/- 99 milliseconds for individual statements when more

 // VB 5038: ' than one is scheduled, but the timer is reset to a whole number of 100

 // VB 5039: ' milliseconds when a short interval is needed, to improve accuracy). The class

 // VB 5040: ' takes great care to make sure scheduled statements themselves using the class

 // VB 5041: ' don't cause problems. New statements won't be entered while the Finish-

 // VB 5042: ' function is running, to avoid infinite loops, so a statement can safely

 // VB 5043: ' schedule itself for repeated running. And note that RemoveId() won't do

 // VB 5044: ' anything while a scheduled statement is under execution.

 // VB 5045: '

 // VB 5046: ' How to use:

 // VB 5047: ' The object needs a timer called ScheduleTimer, so a timer with this name must

 // VB 5048: ' be created in the editor. The object of this class should be called objSchedule,

 // VB 5049: ' as this is what the timer's expired-method calls (you can use a different

 // VB 5050: ' object name, but then you must also change the name in ScheduleTimer_Expired).

 // VB 5051: ' -The object is declared at the front of the script with the name objSchedule:

 // VB 5052: '    Dim objSchedule

 // VB 5053: ' -In FuturePinball_BeginPlay(), create the object:

 // VB 5054: '    set objSchedule = new Schedule

 // VB 5055: ' Now the object is ready to be used, with the methods listed below.

 // VB 5056: ' 

 // VB 5057: ' Public Dims: -

 // VB 5058: ' 

 // VB 5059: ' Methods:

 // VB 5060: ' -Reset: Turns off the timer and removes scheduled statements, except those

 // VB 5061: '  defined as unremovable. This method should be run before the object is used,

 // VB 5062: '  and typically at major state changes.

 // VB 5063: ' -AvailableSlots: The class can handle up to 40 simultaniously scheduled

 // VB 5064: '  statements; this function returns the current available capacity.

 // VB 5065: ' -Enter code, milliSeconds: This is how a statement is scheduled. code is the

 // VB 5066: '  line of visual basic script, as a string (typically a sub), and milliSeconds

 // VB 5067: '  is the time to wait before running the code. The timer is based on whole

 // VB 5068: '  increments of 100 milliseconds (1/10 of a second), so the last two digits

 // VB 5069: '  should be zero, or they are discarded (1575 will be 1500, that is, exactly

 // VB 5070: '  1.5 seconds).

 // VB 5071: ' -EnterId id, code, milliSeconds, removable: This is a more advanced version of

 // VB 5072: '  Enter, if you need finer control. A scheduled statement can be given an id

 // VB 5073: '  number, so that it can be cancelled without resetting the whole object.

 // VB 5074: '  Statements entered with Enter have Id=0, so this number is for unspecified

 // VB 5075: '  statements. removable is true by default, and means that the event is

 // VB 5076: '  cancelled by Reset(). Use removable=false for events that must be carried out

 // VB 5077: '  even if the machine has changed its state (Reset is typically run each time

 // VB 5078: '  the machine does a major state change).

 // VB 5079: ' -RemoveId id: This cancels all waiting statements with a particular id, even if

 // VB 5080: '  the removable-flag is false. Statements can't be removed by a scheduled

 // VB 5081: '  statement under execution. The code can safely try to remove itself, but note

 // VB 5082: '  that removing other scheduled statements won't work, so this function should

 // VB 5083: '  not be used inside scheduled code.

 // VB 5084: ' -Timeout: Called by the timer, should not be used otherwise.

 // VB 5085: ' -Finish: Executes all waiting removable statements straight away, emptying the

 // VB 5086: '  schedule for removable events.

 // VB 5087: '-------------------------------------------------------------------
{"kind":"class","line":5088,"name":"schedule","display":"Schedule","body":[{"kind":"dim","line":5089,"declarations":[{"name":"ids","dimensions":[{"kind":"literal","line":5089,"value":39}],"value":null}],"endLine":5089},{"kind":"dim","line":5090,"declarations":[{"name":"statements","dimensions":[{"kind":"literal","line":5090,"value":39}],"value":null}],"endLine":5090},{"kind":"dim","line":5091,"declarations":[{"name":"timeleft","dimensions":[{"kind":"literal","line":5091,"value":39}],"value":null}],"endLine":5091},{"kind":"dim","line":5092,"declarations":[{"name":"canremove","dimensions":[{"kind":"literal","line":5092,"value":39}],"value":null}],"endLine":5092},{"kind":"dim","line":5093,"declarations":[{"name":"ticks","dimensions":null,"value":null}],"endLine":5093},{"kind":"dim","line":5094,"declarations":[{"name":"numberofstatements","dimensions":null,"value":null}],"endLine":5094},{"kind":"dim","line":5095,"declarations":[{"name":"executing","dimensions":null,"value":null}],"endLine":5095},{"kind":"dim","line":5096,"declarations":[{"name":"finishing","dimensions":null,"value":null}],"endLine":5096},{"kind":"procedure","line":5098,"name":"class_initialize","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"assign","line":5099,"target":{"kind":"member","line":5099,"object":{"kind":"id","line":5099,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5099,"name":"false"},"objectAssignment":false,"endLine":5099},{"kind":"assign","line":5100,"target":{"kind":"member","line":5100,"object":{"kind":"id","line":5100,"name":"scheduletimer"},"name":"interval"},"value":{"kind":"literal","line":5100,"value":100},"objectAssignment":false,"endLine":5100},{"kind":"dim","line":5101,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5101},{"kind":"for","line":5102,"name":"i","each":false,"collection":null,"from":{"kind":"literal","line":5102,"value":0},"to":{"kind":"literal","line":5102,"value":39},"step":null,"body":[{"kind":"assign","line":5103,"target":{"kind":"call","line":5103,"target":{"kind":"id","line":5103,"name":"ids"},"args":[{"kind":"id","line":5103,"name":"i"}]},"value":{"kind":"literal","line":5103,"value":0},"objectAssignment":false,"endLine":5103},{"kind":"assign","line":5104,"target":{"kind":"call","line":5104,"target":{"kind":"id","line":5104,"name":"statements"},"args":[{"kind":"id","line":5104,"name":"i"}]},"value":{"kind":"literal","line":5104,"value":""},"objectAssignment":false,"endLine":5104},{"kind":"assign","line":5105,"target":{"kind":"call","line":5105,"target":{"kind":"id","line":5105,"name":"timeleft"},"args":[{"kind":"id","line":5105,"name":"i"}]},"value":{"kind":"unary","line":5105,"op":"-","value":{"kind":"literal","line":5105,"value":1}},"objectAssignment":false,"endLine":5105},{"kind":"assign","line":5106,"target":{"kind":"call","line":5106,"target":{"kind":"id","line":5106,"name":"canremove"},"args":[{"kind":"id","line":5106,"name":"i"}]},"value":{"kind":"id","line":5106,"name":"true"},"objectAssignment":false,"endLine":5106}],"endLine":5107},{"kind":"assign","line":5108,"target":{"kind":"id","line":5108,"name":"ticks"},"value":{"kind":"literal","line":5108,"value":0},"objectAssignment":false,"endLine":5108},{"kind":"assign","line":5109,"target":{"kind":"id","line":5109,"name":"numberofstatements"},"value":{"kind":"literal","line":5109,"value":0},"objectAssignment":false,"endLine":5109},{"kind":"assign","line":5110,"target":{"kind":"id","line":5110,"name":"executing"},"value":{"kind":"id","line":5110,"name":"false"},"objectAssignment":false,"endLine":5110},{"kind":"assign","line":5111,"target":{"kind":"id","line":5111,"name":"finishing"},"value":{"kind":"id","line":5111,"name":"false"},"objectAssignment":false,"endLine":5111}],"visibility":"private","default":false,"endLine":5112},{"kind":"procedure","line":5114,"name":"reset","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"dim","line":5115,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5115},{"kind":"assign","line":5116,"target":{"kind":"id","line":5116,"name":"i"},"value":{"kind":"literal","line":5116,"value":0},"objectAssignment":false,"endLine":5116},
     // VB 5117: 'Go through all statements, delete if CanRemove
{"kind":"loop","line":5118,"pre":{"kind":"binary","line":5118,"op":"<","left":{"kind":"id","line":5118,"name":"i"},"right":{"kind":"id","line":5118,"name":"numberofstatements"},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"if","line":5119,"branches":[{"condition":{"kind":"binary","line":5119,"op":"=","left":{"kind":"call","line":5119,"target":{"kind":"id","line":5119,"name":"canremove"},"args":[{"kind":"id","line":5119,"name":"i"}]},"right":{"kind":"id","line":5119,"name":"true"},"temporary":true},"body":[
           // VB 5120: 'Move the other statements forward:
{"kind":"dim","line":5121,"declarations":[{"name":"j","dimensions":null,"value":null}],"preserve":false,"endLine":5121},{"kind":"for","line":5122,"name":"j","each":false,"collection":null,"from":{"kind":"binary","line":5122,"op":"+","left":{"kind":"id","line":5122,"name":"i"},"right":{"kind":"literal","line":5122,"value":1}},"to":{"kind":"binary","line":5122,"op":"-","left":{"kind":"id","line":5122,"name":"numberofstatements"},"right":{"kind":"literal","line":5122,"value":1},"temporary":true},"step":null,"body":[{"kind":"assign","line":5123,"target":{"kind":"call","line":5123,"target":{"kind":"id","line":5123,"name":"ids"},"args":[{"kind":"binary","line":5123,"op":"-","left":{"kind":"id","line":5123,"name":"j"},"right":{"kind":"literal","line":5123,"value":1}}]},"value":{"kind":"call","line":5123,"target":{"kind":"id","line":5123,"name":"ids"},"args":[{"kind":"id","line":5123,"name":"j"}]},"objectAssignment":false,"endLine":5123},{"kind":"assign","line":5124,"target":{"kind":"call","line":5124,"target":{"kind":"id","line":5124,"name":"statements"},"args":[{"kind":"binary","line":5124,"op":"-","left":{"kind":"id","line":5124,"name":"j"},"right":{"kind":"literal","line":5124,"value":1}}]},"value":{"kind":"call","line":5124,"target":{"kind":"id","line":5124,"name":"statements"},"args":[{"kind":"id","line":5124,"name":"j"}]},"objectAssignment":false,"endLine":5124},{"kind":"assign","line":5125,"target":{"kind":"call","line":5125,"target":{"kind":"id","line":5125,"name":"timeleft"},"args":[{"kind":"binary","line":5125,"op":"-","left":{"kind":"id","line":5125,"name":"j"},"right":{"kind":"literal","line":5125,"value":1}}]},"value":{"kind":"call","line":5125,"target":{"kind":"id","line":5125,"name":"timeleft"},"args":[{"kind":"id","line":5125,"name":"j"}]},"objectAssignment":false,"endLine":5125},{"kind":"assign","line":5126,"target":{"kind":"call","line":5126,"target":{"kind":"id","line":5126,"name":"canremove"},"args":[{"kind":"binary","line":5126,"op":"-","left":{"kind":"id","line":5126,"name":"j"},"right":{"kind":"literal","line":5126,"value":1}}]},"value":{"kind":"call","line":5126,"target":{"kind":"id","line":5126,"name":"canremove"},"args":[{"kind":"id","line":5126,"name":"j"}]},"objectAssignment":false,"endLine":5126}],"endLine":5127},{"kind":"assign","line":5128,"target":{"kind":"id","line":5128,"name":"numberofstatements"},"value":{"kind":"binary","line":5128,"op":"-","left":{"kind":"id","line":5128,"name":"numberofstatements"},"right":{"kind":"literal","line":5128,"value":1}},"objectAssignment":false,"endLine":5128},{"kind":"assign","line":5129,"target":{"kind":"call","line":5129,"target":{"kind":"id","line":5129,"name":"ids"},"args":[{"kind":"id","line":5129,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5129,"value":0},"objectAssignment":false,"endLine":5129},{"kind":"assign","line":5130,"target":{"kind":"call","line":5130,"target":{"kind":"id","line":5130,"name":"statements"},"args":[{"kind":"id","line":5130,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5130,"value":""},"objectAssignment":false,"endLine":5130},{"kind":"assign","line":5131,"target":{"kind":"call","line":5131,"target":{"kind":"id","line":5131,"name":"timeleft"},"args":[{"kind":"id","line":5131,"name":"numberofstatements"}]},"value":{"kind":"unary","line":5131,"op":"-","value":{"kind":"literal","line":5131,"value":1}},"objectAssignment":false,"endLine":5131}]}],"otherwise":[{"kind":"assign","line":5133,"target":{"kind":"id","line":5133,"name":"i"},"value":{"kind":"binary","line":5133,"op":"+","left":{"kind":"id","line":5133,"name":"i"},"right":{"kind":"literal","line":5133,"value":1}},"objectAssignment":false,"endLine":5133}],"endLine":5134}],"endLine":5135},{"kind":"if","line":5136,"branches":[{"condition":{"kind":"binary","line":5136,"op":"=","left":{"kind":"id","line":5136,"name":"numberofstatements"},"right":{"kind":"literal","line":5136,"value":0},"temporary":true},"body":[{"kind":"assign","line":5137,"target":{"kind":"member","line":5137,"object":{"kind":"id","line":5137,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5137,"name":"false"},"objectAssignment":false,"endLine":5137},{"kind":"assign","line":5138,"target":{"kind":"id","line":5138,"name":"ticks"},"value":{"kind":"literal","line":5138,"value":0},"objectAssignment":false,"endLine":5138}]}],"otherwise":[],"endLine":5139}],"visibility":"public","default":false,"endLine":5140},{"kind":"procedure","line":5142,"name":"availableslots","procedureKind":"function","mode":null,"params":[],"body":[{"kind":"assign","line":5143,"target":{"kind":"id","line":5143,"name":"availableslots"},"value":{"kind":"binary","line":5143,"op":"-","left":{"kind":"literal","line":5143,"value":40},"right":{"kind":"id","line":5143,"name":"numberofstatements"}},"objectAssignment":false,"endLine":5143}],"visibility":"public","default":false,"endLine":5144},{"kind":"procedure","line":5146,"name":"enter","procedureKind":"sub","mode":null,"params":[{"name":"code","byval":false},{"name":"milliseconds","byval":false}],"body":[
     // VB 5147: 'AddDebugText "EVENT : Enter" & code & ", " & milliSeconds & ")"	
{"kind":"invoke","line":5148,"expression":{"kind":"call","line":5148,"target":{"kind":"id","line":5148,"name":"enterid"},"args":[{"kind":"literal","line":5148,"value":0},{"kind":"id","line":5148,"name":"code"},{"kind":"id","line":5148,"name":"milliseconds"},{"kind":"id","line":5148,"name":"true"}]},"endLine":5148}],"visibility":"public","default":false,"endLine":5149},{"kind":"procedure","line":5151,"name":"enterid","procedureKind":"sub","mode":null,"params":[{"name":"id","byval":false},{"name":"code","byval":false},{"name":"milliseconds","byval":false},{"name":"removable","byval":false}],"body":[{"kind":"dim","line":5152,"declarations":[{"name":"totaltimeleft","dimensions":null,"value":null}],"preserve":false,"endLine":5152},{"kind":"if","line":5153,"branches":[{"condition":{"kind":"binary","line":5153,"op":"<","left":{"kind":"id","line":5153,"name":"milliseconds"},"right":{"kind":"literal","line":5153,"value":100},"temporary":true},"body":[
         // VB 5154: 'AddDebugText "! Schedule time too short"
{"kind":"exit","line":5155,"target":"sub","endLine":5155}]}],"otherwise":[],"endLine":5156},{"kind":"if","line":5157,"branches":[{"condition":{"kind":"id","line":5157,"name":"finishing","temporary":true},"body":[
         // VB 5158: 'AddDebugText "! Can't add statement while finishing"
{"kind":"exit","line":5159,"target":"sub","endLine":5159}]}],"otherwise":[],"endLine":5160},{"kind":"if","line":5161,"branches":[{"condition":{"kind":"binary","line":5161,"op":"<","left":{"kind":"id","line":5161,"name":"numberofstatements"},"right":{"kind":"literal","line":5161,"value":40},"temporary":true},"body":[{"kind":"if","line":5162,"branches":[{"condition":{"kind":"binary","line":5162,"op":"=","left":{"kind":"id","line":5162,"name":"numberofstatements"},"right":{"kind":"literal","line":5162,"value":0},"temporary":true},"body":[{"kind":"assign","line":5163,"target":{"kind":"call","line":5163,"target":{"kind":"id","line":5163,"name":"ids"},"args":[{"kind":"literal","line":5163,"value":0}]},"value":{"kind":"id","line":5163,"name":"id"},"objectAssignment":false,"endLine":5163},{"kind":"assign","line":5164,"target":{"kind":"call","line":5164,"target":{"kind":"id","line":5164,"name":"statements"},"args":[{"kind":"literal","line":5164,"value":0}]},"value":{"kind":"id","line":5164,"name":"code"},"objectAssignment":false,"endLine":5164},{"kind":"assign","line":5165,"target":{"kind":"call","line":5165,"target":{"kind":"id","line":5165,"name":"timeleft"},"args":[{"kind":"literal","line":5165,"value":0}]},"value":{"kind":"call","line":5165,"target":{"kind":"id","line":5165,"name":"int"},"args":[{"kind":"binary","line":5165,"op":"/","left":{"kind":"id","line":5165,"name":"milliseconds"},"right":{"kind":"literal","line":5165,"value":100}}]},"objectAssignment":false,"endLine":5165},{"kind":"assign","line":5166,"target":{"kind":"call","line":5166,"target":{"kind":"id","line":5166,"name":"canremove"},"args":[{"kind":"literal","line":5166,"value":0}]},"value":{"kind":"id","line":5166,"name":"removable"},"objectAssignment":false,"endLine":5166},{"kind":"assign","line":5167,"target":{"kind":"id","line":5167,"name":"ticks"},"value":{"kind":"literal","line":5167,"value":0},"objectAssignment":false,"endLine":5167},{"kind":"assign","line":5168,"target":{"kind":"member","line":5168,"object":{"kind":"id","line":5168,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5168,"name":"true"},"objectAssignment":false,"endLine":5168}]}],"otherwise":[{"kind":"assign","line":5170,"target":{"kind":"id","line":5170,"name":"totaltimeleft"},"value":{"kind":"binary","line":5170,"op":"+","left":{"kind":"call","line":5170,"target":{"kind":"id","line":5170,"name":"int"},"args":[{"kind":"binary","line":5170,"op":"/","left":{"kind":"id","line":5170,"name":"milliseconds"},"right":{"kind":"literal","line":5170,"value":100}}]},"right":{"kind":"id","line":5170,"name":"ticks"}},"objectAssignment":false,"endLine":5170},
           // VB 5171: 'Find the new statement's place in the queue:
{"kind":"dim","line":5172,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5172},{"kind":"dim","line":5173,"declarations":[{"name":"index","dimensions":null,"value":null}],"preserve":false,"endLine":5173},{"kind":"assign","line":5174,"target":{"kind":"id","line":5174,"name":"i"},"value":{"kind":"literal","line":5174,"value":0},"objectAssignment":false,"endLine":5174},{"kind":"loop","line":5175,"pre":{"kind":"binary","line":5175,"op":"and","left":{"kind":"binary","line":5175,"op":">","left":{"kind":"id","line":5175,"name":"totaltimeleft"},"right":{"kind":"call","line":5175,"target":{"kind":"id","line":5175,"name":"timeleft"},"args":[{"kind":"id","line":5175,"name":"i"}]},"temporary":true},"right":{"kind":"binary","line":5175,"op":"<>","left":{"kind":"call","line":5175,"target":{"kind":"id","line":5175,"name":"timeleft"},"args":[{"kind":"id","line":5175,"name":"i"}]},"right":{"kind":"unary","line":5175,"op":"-","value":{"kind":"literal","line":5175,"value":1}},"temporary":true}},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"assign","line":5176,"target":{"kind":"id","line":5176,"name":"i"},"value":{"kind":"binary","line":5176,"op":"+","left":{"kind":"id","line":5176,"name":"i"},"right":{"kind":"literal","line":5176,"value":1}},"objectAssignment":false,"endLine":5176}],"endLine":5177},{"kind":"assign","line":5178,"target":{"kind":"id","line":5178,"name":"index"},"value":{"kind":"id","line":5178,"name":"i"},"objectAssignment":false,"endLine":5178},
           // VB 5179: 'Make room for the new statement and put it in:
{"kind":"for","line":5180,"name":"i","each":false,"collection":null,"from":{"kind":"binary","line":5180,"op":"-","left":{"kind":"id","line":5180,"name":"numberofstatements"},"right":{"kind":"literal","line":5180,"value":1},"temporary":true},"to":{"kind":"id","line":5180,"name":"index"},"step":{"kind":"unary","line":5180,"op":"-","value":{"kind":"literal","line":5180,"value":1}},"body":[{"kind":"assign","line":5181,"target":{"kind":"call","line":5181,"target":{"kind":"id","line":5181,"name":"ids"},"args":[{"kind":"binary","line":5181,"op":"+","left":{"kind":"id","line":5181,"name":"i"},"right":{"kind":"literal","line":5181,"value":1}}]},"value":{"kind":"call","line":5181,"target":{"kind":"id","line":5181,"name":"ids"},"args":[{"kind":"id","line":5181,"name":"i"}]},"objectAssignment":false,"endLine":5181},{"kind":"assign","line":5182,"target":{"kind":"call","line":5182,"target":{"kind":"id","line":5182,"name":"statements"},"args":[{"kind":"binary","line":5182,"op":"+","left":{"kind":"id","line":5182,"name":"i"},"right":{"kind":"literal","line":5182,"value":1}}]},"value":{"kind":"call","line":5182,"target":{"kind":"id","line":5182,"name":"statements"},"args":[{"kind":"id","line":5182,"name":"i"}]},"objectAssignment":false,"endLine":5182},{"kind":"assign","line":5183,"target":{"kind":"call","line":5183,"target":{"kind":"id","line":5183,"name":"timeleft"},"args":[{"kind":"binary","line":5183,"op":"+","left":{"kind":"id","line":5183,"name":"i"},"right":{"kind":"literal","line":5183,"value":1}}]},"value":{"kind":"call","line":5183,"target":{"kind":"id","line":5183,"name":"timeleft"},"args":[{"kind":"id","line":5183,"name":"i"}]},"objectAssignment":false,"endLine":5183},{"kind":"assign","line":5184,"target":{"kind":"call","line":5184,"target":{"kind":"id","line":5184,"name":"canremove"},"args":[{"kind":"binary","line":5184,"op":"+","left":{"kind":"id","line":5184,"name":"i"},"right":{"kind":"literal","line":5184,"value":1}}]},"value":{"kind":"call","line":5184,"target":{"kind":"id","line":5184,"name":"canremove"},"args":[{"kind":"id","line":5184,"name":"i"}]},"objectAssignment":false,"endLine":5184}],"endLine":5185},{"kind":"assign","line":5186,"target":{"kind":"call","line":5186,"target":{"kind":"id","line":5186,"name":"ids"},"args":[{"kind":"id","line":5186,"name":"index"}]},"value":{"kind":"id","line":5186,"name":"id"},"objectAssignment":false,"endLine":5186},{"kind":"assign","line":5187,"target":{"kind":"call","line":5187,"target":{"kind":"id","line":5187,"name":"statements"},"args":[{"kind":"id","line":5187,"name":"index"}]},"value":{"kind":"id","line":5187,"name":"code"},"objectAssignment":false,"endLine":5187},{"kind":"assign","line":5188,"target":{"kind":"call","line":5188,"target":{"kind":"id","line":5188,"name":"timeleft"},"args":[{"kind":"id","line":5188,"name":"index"}]},"value":{"kind":"id","line":5188,"name":"totaltimeleft"},"objectAssignment":false,"endLine":5188},{"kind":"assign","line":5189,"target":{"kind":"call","line":5189,"target":{"kind":"id","line":5189,"name":"canremove"},"args":[{"kind":"id","line":5189,"name":"index"}]},"value":{"kind":"id","line":5189,"name":"removable"},"objectAssignment":false,"endLine":5189},
           // VB 5190: 'Reset timer for accuracy if the new statement has a very short time:
{"kind":"if","line":5191,"branches":[{"condition":{"kind":"binary","line":5191,"op":"<","left":{"kind":"id","line":5191,"name":"milliseconds"},"right":{"kind":"literal","line":5191,"value":400},"temporary":true},"body":[{"kind":"assign","line":5192,"target":{"kind":"member","line":5192,"object":{"kind":"id","line":5192,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5192,"name":"false"},"objectAssignment":false,"endLine":5192},{"kind":"assign","line":5193,"target":{"kind":"member","line":5193,"object":{"kind":"id","line":5193,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5193,"name":"true"},"objectAssignment":false,"endLine":5193}]}],"otherwise":[],"endLine":5194}],"endLine":5195},{"kind":"assign","line":5196,"target":{"kind":"id","line":5196,"name":"numberofstatements"},"value":{"kind":"binary","line":5196,"op":"+","left":{"kind":"id","line":5196,"name":"numberofstatements"},"right":{"kind":"literal","line":5196,"value":1}},"objectAssignment":false,"endLine":5196}]}],"otherwise":[],"endLine":5199}],"visibility":"public","default":false,"endLine":5200},
   // VB 5198: 'AddDebugText "! Schedule full"
{"kind":"procedure","line":5202,"name":"removeid","procedureKind":"sub","mode":null,"params":[{"name":"id","byval":false}],"body":[{"kind":"if","line":5203,"branches":[{"condition":{"kind":"id","line":5203,"name":"executing","temporary":true},"body":[
         // VB 5204: 'AddDebugText "! Can't remove statement while executing"
{"kind":"exit","line":5205,"target":"sub","endLine":5205}]}],"otherwise":[],"endLine":5206},{"kind":"dim","line":5207,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5207},{"kind":"assign","line":5208,"target":{"kind":"id","line":5208,"name":"i"},"value":{"kind":"literal","line":5208,"value":0},"objectAssignment":false,"endLine":5208},
     // VB 5209: 'Go through all statements, delete if matching id
{"kind":"loop","line":5210,"pre":{"kind":"binary","line":5210,"op":"<","left":{"kind":"id","line":5210,"name":"i"},"right":{"kind":"id","line":5210,"name":"numberofstatements"},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"if","line":5211,"branches":[{"condition":{"kind":"binary","line":5211,"op":"=","left":{"kind":"call","line":5211,"target":{"kind":"id","line":5211,"name":"ids"},"args":[{"kind":"id","line":5211,"name":"i"}]},"right":{"kind":"id","line":5211,"name":"id"},"temporary":true},"body":[
           // VB 5212: 'Move the other statements forward:
{"kind":"dim","line":5213,"declarations":[{"name":"j","dimensions":null,"value":null}],"preserve":false,"endLine":5213},{"kind":"for","line":5214,"name":"j","each":false,"collection":null,"from":{"kind":"binary","line":5214,"op":"+","left":{"kind":"id","line":5214,"name":"i"},"right":{"kind":"literal","line":5214,"value":1}},"to":{"kind":"binary","line":5214,"op":"-","left":{"kind":"id","line":5214,"name":"numberofstatements"},"right":{"kind":"literal","line":5214,"value":1},"temporary":true},"step":null,"body":[{"kind":"assign","line":5215,"target":{"kind":"call","line":5215,"target":{"kind":"id","line":5215,"name":"ids"},"args":[{"kind":"binary","line":5215,"op":"-","left":{"kind":"id","line":5215,"name":"j"},"right":{"kind":"literal","line":5215,"value":1}}]},"value":{"kind":"call","line":5215,"target":{"kind":"id","line":5215,"name":"ids"},"args":[{"kind":"id","line":5215,"name":"j"}]},"objectAssignment":false,"endLine":5215},{"kind":"assign","line":5216,"target":{"kind":"call","line":5216,"target":{"kind":"id","line":5216,"name":"statements"},"args":[{"kind":"binary","line":5216,"op":"-","left":{"kind":"id","line":5216,"name":"j"},"right":{"kind":"literal","line":5216,"value":1}}]},"value":{"kind":"call","line":5216,"target":{"kind":"id","line":5216,"name":"statements"},"args":[{"kind":"id","line":5216,"name":"j"}]},"objectAssignment":false,"endLine":5216},{"kind":"assign","line":5217,"target":{"kind":"call","line":5217,"target":{"kind":"id","line":5217,"name":"timeleft"},"args":[{"kind":"binary","line":5217,"op":"-","left":{"kind":"id","line":5217,"name":"j"},"right":{"kind":"literal","line":5217,"value":1}}]},"value":{"kind":"call","line":5217,"target":{"kind":"id","line":5217,"name":"timeleft"},"args":[{"kind":"id","line":5217,"name":"j"}]},"objectAssignment":false,"endLine":5217},{"kind":"assign","line":5218,"target":{"kind":"call","line":5218,"target":{"kind":"id","line":5218,"name":"canremove"},"args":[{"kind":"binary","line":5218,"op":"-","left":{"kind":"id","line":5218,"name":"j"},"right":{"kind":"literal","line":5218,"value":1}}]},"value":{"kind":"call","line":5218,"target":{"kind":"id","line":5218,"name":"canremove"},"args":[{"kind":"id","line":5218,"name":"j"}]},"objectAssignment":false,"endLine":5218}],"endLine":5219},{"kind":"assign","line":5220,"target":{"kind":"id","line":5220,"name":"numberofstatements"},"value":{"kind":"binary","line":5220,"op":"-","left":{"kind":"id","line":5220,"name":"numberofstatements"},"right":{"kind":"literal","line":5220,"value":1}},"objectAssignment":false,"endLine":5220},{"kind":"assign","line":5221,"target":{"kind":"call","line":5221,"target":{"kind":"id","line":5221,"name":"ids"},"args":[{"kind":"id","line":5221,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5221,"value":0},"objectAssignment":false,"endLine":5221},{"kind":"assign","line":5222,"target":{"kind":"call","line":5222,"target":{"kind":"id","line":5222,"name":"statements"},"args":[{"kind":"id","line":5222,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5222,"value":""},"objectAssignment":false,"endLine":5222},{"kind":"assign","line":5223,"target":{"kind":"call","line":5223,"target":{"kind":"id","line":5223,"name":"timeleft"},"args":[{"kind":"id","line":5223,"name":"numberofstatements"}]},"value":{"kind":"unary","line":5223,"op":"-","value":{"kind":"literal","line":5223,"value":1}},"objectAssignment":false,"endLine":5223}]}],"otherwise":[{"kind":"assign","line":5225,"target":{"kind":"id","line":5225,"name":"i"},"value":{"kind":"binary","line":5225,"op":"+","left":{"kind":"id","line":5225,"name":"i"},"right":{"kind":"literal","line":5225,"value":1}},"objectAssignment":false,"endLine":5225}],"endLine":5226}],"endLine":5227},{"kind":"if","line":5228,"branches":[{"condition":{"kind":"binary","line":5228,"op":"=","left":{"kind":"id","line":5228,"name":"numberofstatements"},"right":{"kind":"literal","line":5228,"value":0},"temporary":true},"body":[{"kind":"assign","line":5229,"target":{"kind":"member","line":5229,"object":{"kind":"id","line":5229,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5229,"name":"false"},"objectAssignment":false,"endLine":5229},{"kind":"assign","line":5230,"target":{"kind":"id","line":5230,"name":"ticks"},"value":{"kind":"literal","line":5230,"value":0},"objectAssignment":false,"endLine":5230}]}],"otherwise":[],"endLine":5231}],"visibility":"public","default":false,"endLine":5232},{"kind":"procedure","line":5234,"name":"timeout","procedureKind":"sub","mode":null,"params":[],"body":[
     // VB 5236: 'AddDebugText "EVENT : Timeout()"
{"kind":"assign","line":5238,"target":{"kind":"id","line":5238,"name":"ticks"},"value":{"kind":"binary","line":5238,"op":"+","left":{"kind":"id","line":5238,"name":"ticks"},"right":{"kind":"literal","line":5238,"value":1}},"objectAssignment":false,"endLine":5238},
     // VB 5239: 'Check if it's time for the statement at the head of queue:
{"kind":"loop","line":5240,"pre":{"kind":"binary","line":5240,"op":"=","left":{"kind":"call","line":5240,"target":{"kind":"id","line":5240,"name":"timeleft"},"args":[{"kind":"literal","line":5240,"value":0}]},"right":{"kind":"id","line":5240,"name":"ticks"},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"assign","line":5241,"target":{"kind":"id","line":5241,"name":"executing"},"value":{"kind":"id","line":5241,"name":"true"},"objectAssignment":false,"endLine":5241},
       // VB 5243: 'AddDebugText "EVENT : Execute '"& Statements(0) &"'"		
{"kind":"execute","line":5244,"global":false,"value":{"kind":"call","line":5244,"target":{"kind":"id","line":5244,"name":"statements"},"args":[{"kind":"literal","line":5244,"value":0}]},"endLine":5244},
       // VB 5245: 'AddDebugText "EVENT : End '"& Statements(0) &"'"		

       // VB 5247: 'Move the other statements forward and update time:
{"kind":"dim","line":5248,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5248},{"kind":"for","line":5249,"name":"i","each":false,"collection":null,"from":{"kind":"literal","line":5249,"value":1},"to":{"kind":"binary","line":5249,"op":"-","left":{"kind":"id","line":5249,"name":"numberofstatements"},"right":{"kind":"literal","line":5249,"value":1},"temporary":true},"step":null,"body":[{"kind":"assign","line":5250,"target":{"kind":"call","line":5250,"target":{"kind":"id","line":5250,"name":"ids"},"args":[{"kind":"binary","line":5250,"op":"-","left":{"kind":"id","line":5250,"name":"i"},"right":{"kind":"literal","line":5250,"value":1}}]},"value":{"kind":"call","line":5250,"target":{"kind":"id","line":5250,"name":"ids"},"args":[{"kind":"id","line":5250,"name":"i"}]},"objectAssignment":false,"endLine":5250},{"kind":"assign","line":5251,"target":{"kind":"call","line":5251,"target":{"kind":"id","line":5251,"name":"statements"},"args":[{"kind":"binary","line":5251,"op":"-","left":{"kind":"id","line":5251,"name":"i"},"right":{"kind":"literal","line":5251,"value":1}}]},"value":{"kind":"call","line":5251,"target":{"kind":"id","line":5251,"name":"statements"},"args":[{"kind":"id","line":5251,"name":"i"}]},"objectAssignment":false,"endLine":5251},{"kind":"assign","line":5252,"target":{"kind":"call","line":5252,"target":{"kind":"id","line":5252,"name":"timeleft"},"args":[{"kind":"binary","line":5252,"op":"-","left":{"kind":"id","line":5252,"name":"i"},"right":{"kind":"literal","line":5252,"value":1}}]},"value":{"kind":"binary","line":5252,"op":"-","left":{"kind":"call","line":5252,"target":{"kind":"id","line":5252,"name":"timeleft"},"args":[{"kind":"id","line":5252,"name":"i"}]},"right":{"kind":"id","line":5252,"name":"ticks"}},"objectAssignment":false,"endLine":5252},{"kind":"assign","line":5253,"target":{"kind":"call","line":5253,"target":{"kind":"id","line":5253,"name":"canremove"},"args":[{"kind":"binary","line":5253,"op":"-","left":{"kind":"id","line":5253,"name":"i"},"right":{"kind":"literal","line":5253,"value":1}}]},"value":{"kind":"call","line":5253,"target":{"kind":"id","line":5253,"name":"canremove"},"args":[{"kind":"id","line":5253,"name":"i"}]},"objectAssignment":false,"endLine":5253}],"endLine":5254},{"kind":"assign","line":5255,"target":{"kind":"id","line":5255,"name":"numberofstatements"},"value":{"kind":"binary","line":5255,"op":"-","left":{"kind":"id","line":5255,"name":"numberofstatements"},"right":{"kind":"literal","line":5255,"value":1}},"objectAssignment":false,"endLine":5255},{"kind":"assign","line":5256,"target":{"kind":"call","line":5256,"target":{"kind":"id","line":5256,"name":"ids"},"args":[{"kind":"id","line":5256,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5256,"value":0},"objectAssignment":false,"endLine":5256},{"kind":"assign","line":5257,"target":{"kind":"call","line":5257,"target":{"kind":"id","line":5257,"name":"statements"},"args":[{"kind":"id","line":5257,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5257,"value":""},"objectAssignment":false,"endLine":5257},{"kind":"assign","line":5258,"target":{"kind":"call","line":5258,"target":{"kind":"id","line":5258,"name":"timeleft"},"args":[{"kind":"id","line":5258,"name":"numberofstatements"}]},"value":{"kind":"unary","line":5258,"op":"-","value":{"kind":"literal","line":5258,"value":1}},"objectAssignment":false,"endLine":5258},{"kind":"if","line":5259,"branches":[{"condition":{"kind":"binary","line":5259,"op":"=","left":{"kind":"id","line":5259,"name":"numberofstatements"},"right":{"kind":"literal","line":5259,"value":0},"temporary":true},"body":[{"kind":"assign","line":5260,"target":{"kind":"member","line":5260,"object":{"kind":"id","line":5260,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5260,"name":"false"},"objectAssignment":false,"endLine":5260}]}],"otherwise":[],"endLine":5261},{"kind":"assign","line":5262,"target":{"kind":"id","line":5262,"name":"ticks"},"value":{"kind":"literal","line":5262,"value":0},"objectAssignment":false,"endLine":5262},{"kind":"assign","line":5263,"target":{"kind":"id","line":5263,"name":"executing"},"value":{"kind":"id","line":5263,"name":"false"},"objectAssignment":false,"endLine":5263}],"endLine":5264}],"visibility":"public","default":false,"endLine":5265},
   // VB 5264: 'Check if the new head of queue is up as well
{"kind":"procedure","line":5267,"name":"finish","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"assign","line":5268,"target":{"kind":"id","line":5268,"name":"finishing"},"value":{"kind":"id","line":5268,"name":"true"},"objectAssignment":false,"endLine":5268},{"kind":"dim","line":5269,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5269},{"kind":"assign","line":5270,"target":{"kind":"id","line":5270,"name":"i"},"value":{"kind":"literal","line":5270,"value":0},"objectAssignment":false,"endLine":5270},
     // VB 5271: 'Go through all statements, run if CanRemove
{"kind":"loop","line":5272,"pre":{"kind":"binary","line":5272,"op":"<","left":{"kind":"id","line":5272,"name":"i"},"right":{"kind":"id","line":5272,"name":"numberofstatements"},"temporary":true},"post":null,"invertPre":false,"invertPost":false,"body":[{"kind":"if","line":5273,"branches":[{"condition":{"kind":"binary","line":5273,"op":"=","left":{"kind":"call","line":5273,"target":{"kind":"id","line":5273,"name":"canremove"},"args":[{"kind":"id","line":5273,"name":"i"}]},"right":{"kind":"id","line":5273,"name":"true"},"temporary":true},"body":[{"kind":"execute","line":5274,"global":false,"value":{"kind":"call","line":5274,"target":{"kind":"id","line":5274,"name":"statements"},"args":[{"kind":"id","line":5274,"name":"i"}]},"endLine":5274},
           // VB 5275: 'Move the other statements forward:
{"kind":"dim","line":5276,"declarations":[{"name":"j","dimensions":null,"value":null}],"preserve":false,"endLine":5276},{"kind":"for","line":5277,"name":"j","each":false,"collection":null,"from":{"kind":"binary","line":5277,"op":"+","left":{"kind":"id","line":5277,"name":"i"},"right":{"kind":"literal","line":5277,"value":1}},"to":{"kind":"binary","line":5277,"op":"-","left":{"kind":"id","line":5277,"name":"numberofstatements"},"right":{"kind":"literal","line":5277,"value":1},"temporary":true},"step":null,"body":[{"kind":"assign","line":5278,"target":{"kind":"call","line":5278,"target":{"kind":"id","line":5278,"name":"ids"},"args":[{"kind":"binary","line":5278,"op":"-","left":{"kind":"id","line":5278,"name":"j"},"right":{"kind":"literal","line":5278,"value":1}}]},"value":{"kind":"call","line":5278,"target":{"kind":"id","line":5278,"name":"ids"},"args":[{"kind":"id","line":5278,"name":"j"}]},"objectAssignment":false,"endLine":5278},{"kind":"assign","line":5279,"target":{"kind":"call","line":5279,"target":{"kind":"id","line":5279,"name":"statements"},"args":[{"kind":"binary","line":5279,"op":"-","left":{"kind":"id","line":5279,"name":"j"},"right":{"kind":"literal","line":5279,"value":1}}]},"value":{"kind":"call","line":5279,"target":{"kind":"id","line":5279,"name":"statements"},"args":[{"kind":"id","line":5279,"name":"j"}]},"objectAssignment":false,"endLine":5279},{"kind":"assign","line":5280,"target":{"kind":"call","line":5280,"target":{"kind":"id","line":5280,"name":"timeleft"},"args":[{"kind":"binary","line":5280,"op":"-","left":{"kind":"id","line":5280,"name":"j"},"right":{"kind":"literal","line":5280,"value":1}}]},"value":{"kind":"call","line":5280,"target":{"kind":"id","line":5280,"name":"timeleft"},"args":[{"kind":"id","line":5280,"name":"j"}]},"objectAssignment":false,"endLine":5280},{"kind":"assign","line":5281,"target":{"kind":"call","line":5281,"target":{"kind":"id","line":5281,"name":"canremove"},"args":[{"kind":"binary","line":5281,"op":"-","left":{"kind":"id","line":5281,"name":"j"},"right":{"kind":"literal","line":5281,"value":1}}]},"value":{"kind":"call","line":5281,"target":{"kind":"id","line":5281,"name":"canremove"},"args":[{"kind":"id","line":5281,"name":"j"}]},"objectAssignment":false,"endLine":5281}],"endLine":5282},{"kind":"assign","line":5283,"target":{"kind":"id","line":5283,"name":"numberofstatements"},"value":{"kind":"binary","line":5283,"op":"-","left":{"kind":"id","line":5283,"name":"numberofstatements"},"right":{"kind":"literal","line":5283,"value":1}},"objectAssignment":false,"endLine":5283},{"kind":"assign","line":5284,"target":{"kind":"call","line":5284,"target":{"kind":"id","line":5284,"name":"ids"},"args":[{"kind":"id","line":5284,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5284,"value":0},"objectAssignment":false,"endLine":5284},{"kind":"assign","line":5285,"target":{"kind":"call","line":5285,"target":{"kind":"id","line":5285,"name":"statements"},"args":[{"kind":"id","line":5285,"name":"numberofstatements"}]},"value":{"kind":"literal","line":5285,"value":""},"objectAssignment":false,"endLine":5285},{"kind":"assign","line":5286,"target":{"kind":"call","line":5286,"target":{"kind":"id","line":5286,"name":"timeleft"},"args":[{"kind":"id","line":5286,"name":"numberofstatements"}]},"value":{"kind":"unary","line":5286,"op":"-","value":{"kind":"literal","line":5286,"value":1}},"objectAssignment":false,"endLine":5286}]}],"otherwise":[{"kind":"assign","line":5288,"target":{"kind":"id","line":5288,"name":"i"},"value":{"kind":"binary","line":5288,"op":"+","left":{"kind":"id","line":5288,"name":"i"},"right":{"kind":"literal","line":5288,"value":1}},"objectAssignment":false,"endLine":5288}],"endLine":5289}],"endLine":5290},{"kind":"if","line":5291,"branches":[{"condition":{"kind":"binary","line":5291,"op":"=","left":{"kind":"id","line":5291,"name":"numberofstatements"},"right":{"kind":"literal","line":5291,"value":0},"temporary":true},"body":[{"kind":"assign","line":5292,"target":{"kind":"member","line":5292,"object":{"kind":"id","line":5292,"name":"scheduletimer"},"name":"enabled"},"value":{"kind":"id","line":5292,"name":"false"},"objectAssignment":false,"endLine":5292},{"kind":"assign","line":5293,"target":{"kind":"id","line":5293,"name":"ticks"},"value":{"kind":"literal","line":5293,"value":0},"objectAssignment":false,"endLine":5293}]}],"otherwise":[],"endLine":5294},{"kind":"assign","line":5295,"target":{"kind":"id","line":5295,"name":"finishing"},"value":{"kind":"id","line":5295,"name":"false"},"objectAssignment":false,"endLine":5295}],"visibility":"public","default":false,"endLine":5296}],"endLine":5298},{"kind":"procedure","line":5300,"name":"scheduletimer_expired","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"invoke","line":5301,"expression":{"kind":"call","line":5301,"target":{"kind":"member","line":5301,"object":{"kind":"id","line":5301,"name":"objschedule"},"name":"timeout"},"args":[]},"endLine":5301}],"visibility":null,"endLine":5302},
 // VB 5306: '------------------------------------------------------------

 // VB 5307: '--------------------- PROPST MUSIC CLASS -------------------

 // VB 5308: '------------------ By Lars Thomas Boye, 2006 ---------------

 // VB 5309: '------------------------------------------------------------

 // VB 5311: '-------------------------CLASS MusicPlayer-------------------------

 // VB 5312: ' This class manages the music-playing functions of Future Pinball. It plays

 // VB 5313: ' background music, and can also be used for advanced soundeffect playback. The

 // VB 5314: ' basic music playback is based on tracks, with only one track playing at once.

 // VB 5315: ' Up to 20 tracks can be defined, and refered to by number. Tracks can be

 // VB 5316: ' defined to start by fading in, or with a lead-in part, and the main part can

 // VB 5317: ' loop. Volume and frequency can be changed dynamically. The class automates

 // VB 5318: ' these tasks, and always keeps track of what is playing. In addition to

 // VB 5319: ' playing background tracks, the class provides a PlaySound-function with

 // VB 5320: ' advanced parameters, using the music system to provide more control over

 // VB 5321: ' playback than the regular PlaySound does, including advanced effects like

 // VB 5322: ' looping with variable speed. This can play any sound defined in the music

 // VB 5323: ' manager, but only one at a time. The class helps keep the music of a table

 // VB 5324: ' organised and provides a single point of interaction with FP's PlayMusic and

 // VB 5325: ' EffectMusic functions. These functions can be used directly as well, using

 // VB 5326: ' other channels than the ones used by this class, but that shouldn't be

 // VB 5327: ' necessary. The class uses channels 1 and 2 of the FP music system for playing

 // VB 5328: ' tracks, and channel 8 for PlaySound. The channels 3-7 are free.

 // VB 5329: '

 // VB 5330: ' How to use:

 // VB 5331: ' The object of this class must be declared and initialised in the script. I

 // VB 5332: ' use the name objMusic; it can be anything, as long as you use the same name

 // VB 5333: ' everywhere.

 // VB 5334: ' -At the front of the script, declare the name of the object, like:

 // VB 5335: '    Dim objMusic

 // VB 5336: ' -In FuturePinball_BeginPlay(), set up the object by creating it and defining

 // VB 5337: '  all tracks and any other parameters:

 // VB 5338: '    set objMusic = new MusicPlayer

 // VB 5339: '    objMusic.TracksMain(0)="FirstTrackName"

 // VB 5340: '    objMusic.TracksLoop(0)=true

 // VB 5341: '    ...

 // VB 5342: ' -Define the FP method FuturePinball_MusicFinished to run the object's

 // VB 5343: '  MusicFinished-method:

 // VB 5344: '    Sub FuturePinball_MusicFinished(ByVal Channel)

 // VB 5345: '        objMusic.MusicFinished(Channel)

 // VB 5346: '    End Sub

 // VB 5347: ' Now the object is ready to be used, with the methods listed below.

 // VB 5348: '

 // VB 5349: ' Public Dims:

 // VB 5350: ' -FadeInTime: This setting affects the fading in of tracks. Any track starting

 // VB 5351: '  by fading in will take this long to reach full volume. The default is 2000

 // VB 5352: '  milliseconds.

 // VB 5353: ' -FadeOutTime: When tracks are stopped by fading out, this is how long it

 // VB 5354: '  takes to fade. The default is 2000 milliseconds.

 // VB 5355: ' -TracksMain(19): This specifies the music tracks, with strings of the names

 // VB 5356: '  of the tracks in the music manager. 20 different tracks can be specified,

 // VB 5357: '  with indices from 0 to 19. The index will be the number identifying the

 // VB 5358: '  track. A number of other arrays are used to hold settings for each track,

 // VB 5359: '  using the same indices. The same music can of course be used for several

 // VB 5360: '  tracks, if you want different settings for looping and startup.

 // VB 5361: ' -TracksSoftStart(19): When a track is started, it can either start normally,

 // VB 5362: '  or fade in gradually. Setting this to true for a track, will fade it in each

 // VB 5363: '  time it starts playing.

 // VB 5364: ' -TracksLoop(19): For each track, looping can be specified (true/false, false

 // VB 5365: '  is default). If true, the track will keep repeating from the start until

 // VB 5366: '  told to stop.

 // VB 5367: ' -TracksIntro(19): Each track can have a lead-in part, which will then be

 // VB 5368: '  played once before the main part starts. This is supposed to be short, and

 // VB 5369: '  changing properties like speed and volume for the track will not affect this,

 // VB 5370: '  but it is stopped by StopTrack. Note that no fadein will be done at startup

 // VB 5371: '  if the track has an intro.

 // VB 5372: ' -TracksIntroTime(19): To use an intro part, the length of the intro, in

 // VB 5373: '  milliseconds, must be defined. The main part of the track will start playing

 // VB 5374: '  this long after the intro starts (find the length in an audio editor, try a

 // VB 5375: '  slightly smaller value, and experiment to find the best length).

 // VB 5376: ' -MinTrackSpeed: This is the minimum speed, in percent, that tracks will play

 // VB 5377: '  when using SetTrackSpeed and ChangeTrackSpeed. It is primarily useful as a

 // VB 5378: '  limit for ChangeTrackSpeed. Default is 50 (half speed).

 // VB 5379: ' -MaxTrackSpeed: The upper limit for SetTrackSpeed and ChangeTrackSpeed.

 // VB 5380: '  Default is 200 (double speed).

 // VB 5381: ' -TrackFinishedCode: If you want, you can specify a line of script to be

 // VB 5382: '  called when a track ends (this will only happen with tracks that are defined

 // VB 5383: '  as non-looping, and it will not be called if you stop it manually). The

 // VB 5384: '  script is specified as a string, and this will typically be the name of a

 // VB 5385: '  sub that chooses a new track to start playing.

 // VB 5386: '

 // VB 5387: ' Methods:

 // VB 5388: ' -Reset: Resetting the object will stop any music or sound currently playing,

 // VB 5389: '  but the public dims will not lose their values.

 // VB 5390: ' -StartTrack(trackNumber): Starts playing the track with the given number, if

 // VB 5391: '  it is defined in TracksMain. The track can start in three ways, based on how

 // VB 5392: '  it is defined in the arrays. It can start normally, start by fading in, or

 // VB 5393: '  start with a lead-in part. If it fades in, the time it takes to reach full

 // VB 5394: '  volume is set in FadeInTime, and if a different track was currently playing,

 // VB 5395: '  it will fade out as the new one fades in, creating a crossfade effect (if

 // VB 5396: '  this is not wanted, the old one should be stopped first). The track will

 // VB 5397: '  loop or not based on its entry in TracksLoop, and if it has an intro, the

 // VB 5398: '  intro is only played at start and not as part of the loop. It doesn't do

 // VB 5399: '  anything if the same track is already playing, so to restart it from the top

 // VB 5400: '  call StopTrack first.

 // VB 5401: ' -StopTrack(fade): Stops currently playing track. If fade is true, the track

 // VB 5402: '  will fade out, taking the time set in FadeOutTime.

 // VB 5403: ' -SetTrackVolume volume, fadeTime: StartTrack will always play the track at

 // VB 5404: '  full volume, but this function can be used to change the volume. volume is a

 // VB 5405: '  value from 0.0 to 1.0. If fadeTime is larger than zero, it will take that

 // VB 5406: '  many milliseconds to reach the new volume.

 // VB 5407: ' -SetTrackSpeed(percent): This changes the frequency of the currently playing

 // VB 5408: '  track. 100 is normal frequency, and tracks always start at this. A larger

 // VB 5409: '  number makes it play faster and a lower number makes it play slower. It will

 // VB 5410: '  not go outside the limits defined in MinTrackSpeed and MaxTrackSpeed.

 // VB 5411: ' -ChangeTrackSpeed(change): This allows relative change in frequency, so that

 // VB 5412: '  you can make the music go faster or slower by a set amount each time a

 // VB 5413: '  specific event occurs. A negative value gives a slowdown. Use small values,

 // VB 5414: '  as it doesn't take much to hear the difference. To use this unchecked, it

 // VB 5415: '  might be a good idea to define limits with MinTrackSpeed and MaxTrackSpeed.

 // VB 5416: ' -GetTrackSpeed(): Returns the current track speed.

 // VB 5417: ' -PauseTrack(fadeTime): Pauses the track, gradually if fadeTime is larger

 // VB 5418: '  than zero. It will continue where it paused when UnPauseTrack is called.

 // VB 5419: ' -UnPauseTrack: Continues playing a paused track. It will fade in using the

 // VB 5420: '  same fading time as it was paused with.

 // VB 5421: ' -PlaySound soundString, repTimes, volume, fadeIn, frequency, freqChange:

 // VB 5422: '  This method is for playing sounds other than the music tracks, and has many

 // VB 5423: '  parameters to control how to play the sound. It is very handy for playing

 // VB 5424: '  soundeffects when you need more control than the regular FP PlaySound can

 // VB 5425: '  give, but note that the sound to play must be defined in the music manager.

 // VB 5426: '  It is a good idea to use this instead of the regular PlaySound for all long

 // VB 5427: '  sound-effects, as a sound started here can be stopped at any time, and is

 // VB 5428: '  stopped when the class is reset. It also has some useful extra parameters.

 // VB 5429: '  soundString is the name, as usual. repTimes is the number of times to play

 // VB 5430: '  the sound, and it can be any number, or -1 to keep playing looped until it

 // VB 5431: '  is stopped with StopSound. Note that when repeating a finite number of times,

 // VB 5432: '  there will be a gap each time it starts over, while infinite looping removes

 // VB 5433: '  this gap, so use this and a timer calling StopSound for smooth looping. Also

 // VB 5434: '  note that infinite looping doesn't seem to work with really short sounds.

 // VB 5435: '  volume sets volume (between 0 and 1) and frequency sets frequency/speed (in

 // VB 5436: '  percent, and 0 or -1 can be used to mean normal frequency). The sound can

 // VB 5437: '  also be faded in by using fadeIn larger than zero; this defines how long (in

 // VB 5438: '  milliseconds) before the specified volume is reached. freqChange can be used

 // VB 5439: '  to make the speed change gradually if the sound is repeated a finite number

 // VB 5440: '  of times. It will change by this number (positive or negative) for each

 // VB 5441: '  repeat.

 // VB 5442: ' -StopSound(fade): Stops any currently playing sound started with PlaySound.

 // VB 5443: '  fade is true or false, so the sound can fade out gradually, taking the time

 // VB 5444: '  set in FadeOutTime.

 // VB 5445: ' -MusicFinished(channel): This must be called by the FP _MusicFinished()-event.

 // VB 5446: '-------------------------------------------------------------------
{"kind":"class","line":5447,"name":"musicplayer","display":"MusicPlayer","body":[{"kind":"dim","line":5448,"declarations":[{"name":"fadeintime","dimensions":null,"value":null}],"endLine":5448},{"kind":"dim","line":5449,"declarations":[{"name":"fadeouttime","dimensions":null,"value":null}],"endLine":5449},
   // VB 5450: 'Names of tracks (main part)
{"kind":"dim","line":5450,"declarations":[{"name":"tracksmain","dimensions":[{"kind":"literal","line":5450,"value":19}],"value":null}],"endLine":5450},
   // VB 5451: 'Whether to fade in at start
{"kind":"dim","line":5451,"declarations":[{"name":"trackssoftstart","dimensions":[{"kind":"literal","line":5451,"value":19}],"value":null}],"endLine":5451},
   // VB 5452: 'Whether the tracks loop
{"kind":"dim","line":5452,"declarations":[{"name":"tracksloop","dimensions":[{"kind":"literal","line":5452,"value":19}],"value":null}],"endLine":5452},
   // VB 5453: 'Names of track intros
{"kind":"dim","line":5453,"declarations":[{"name":"tracksintro","dimensions":[{"kind":"literal","line":5453,"value":19}],"value":null}],"endLine":5453},
   // VB 5454: 'How long to delay main part
{"kind":"dim","line":5454,"declarations":[{"name":"tracksintrotime","dimensions":[{"kind":"literal","line":5454,"value":19}],"value":null}],"endLine":5454},
   // VB 5455: 'Limit for changing speed
{"kind":"dim","line":5455,"declarations":[{"name":"mintrackspeed","dimensions":null,"value":null}],"endLine":5455},
   // VB 5456: 'Limit for changing speed
{"kind":"dim","line":5456,"declarations":[{"name":"maxtrackspeed","dimensions":null,"value":null}],"endLine":5456},
   // VB 5457: 'Call this when tracks end
{"kind":"dim","line":5457,"declarations":[{"name":"trackfinishedcode","dimensions":null,"value":null}],"endLine":5457},
   // VB 5458: 'Currently playing track, -1 for none
{"kind":"dim","line":5458,"declarations":[{"name":"currenttrack","dimensions":null,"value":null}],"endLine":5458},
   // VB 5459: 'The channel of the current track (1 or 2)
{"kind":"dim","line":5459,"declarations":[{"name":"trackchannel","dimensions":null,"value":null}],"endLine":5459},
   // VB 5460: 'If intro is playing, this is its channel
{"kind":"dim","line":5460,"declarations":[{"name":"introchannel","dimensions":null,"value":null}],"endLine":5460},
   // VB 5461: 'For currently playing track
{"kind":"dim","line":5461,"declarations":[{"name":"trackvolume","dimensions":null,"value":null}],"endLine":5461},
   // VB 5462: 'For currently playing track
{"kind":"dim","line":5462,"declarations":[{"name":"trackfrequency","dimensions":null,"value":null}],"endLine":5462},{"kind":"dim","line":5463,"declarations":[{"name":"pausefadetime","dimensions":null,"value":null}],"endLine":5463},
   // VB 5464: 'True when using channel 8
{"kind":"dim","line":5464,"declarations":[{"name":"playingsound","dimensions":null,"value":null}],"endLine":5464},
   // VB 5465: 'Counting down sound repeats
{"kind":"dim","line":5465,"declarations":[{"name":"soundcounter","dimensions":null,"value":null}],"endLine":5465},
   // VB 5466: 'For soundeffect
{"kind":"dim","line":5466,"declarations":[{"name":"currentsoundname","dimensions":null,"value":null}],"endLine":5466},
   // VB 5467: 'For soundeffect
{"kind":"dim","line":5467,"declarations":[{"name":"currentsoundvolume","dimensions":null,"value":null}],"endLine":5467},
   // VB 5468: 'For soundeffect
{"kind":"dim","line":5468,"declarations":[{"name":"currentsoundfreq","dimensions":null,"value":null}],"endLine":5468},
   // VB 5469: 'For soundeffect
{"kind":"dim","line":5469,"declarations":[{"name":"soundfreqdelta","dimensions":null,"value":null}],"endLine":5469},{"kind":"procedure","line":5471,"name":"class_initialize","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"assign","line":5472,"target":{"kind":"id","line":5472,"name":"fadeintime"},"value":{"kind":"literal","line":5472,"value":2000},"objectAssignment":false,"endLine":5472},{"kind":"assign","line":5473,"target":{"kind":"id","line":5473,"name":"fadeouttime"},"value":{"kind":"literal","line":5473,"value":2000},"objectAssignment":false,"endLine":5473},{"kind":"dim","line":5474,"declarations":[{"name":"i","dimensions":null,"value":null}],"preserve":false,"endLine":5474},{"kind":"for","line":5475,"name":"i","each":false,"collection":null,"from":{"kind":"literal","line":5475,"value":0},"to":{"kind":"literal","line":5475,"value":19},"step":null,"body":[{"kind":"assign","line":5476,"target":{"kind":"call","line":5476,"target":{"kind":"id","line":5476,"name":"tracksmain"},"args":[{"kind":"id","line":5476,"name":"i"}]},"value":{"kind":"literal","line":5476,"value":""},"objectAssignment":false,"endLine":5476},{"kind":"assign","line":5477,"target":{"kind":"call","line":5477,"target":{"kind":"id","line":5477,"name":"trackssoftstart"},"args":[{"kind":"id","line":5477,"name":"i"}]},"value":{"kind":"id","line":5477,"name":"false"},"objectAssignment":false,"endLine":5477},{"kind":"assign","line":5478,"target":{"kind":"call","line":5478,"target":{"kind":"id","line":5478,"name":"tracksloop"},"args":[{"kind":"id","line":5478,"name":"i"}]},"value":{"kind":"id","line":5478,"name":"false"},"objectAssignment":false,"endLine":5478},{"kind":"assign","line":5479,"target":{"kind":"call","line":5479,"target":{"kind":"id","line":5479,"name":"tracksintro"},"args":[{"kind":"id","line":5479,"name":"i"}]},"value":{"kind":"literal","line":5479,"value":""},"objectAssignment":false,"endLine":5479},{"kind":"assign","line":5480,"target":{"kind":"call","line":5480,"target":{"kind":"id","line":5480,"name":"tracksintrotime"},"args":[{"kind":"id","line":5480,"name":"i"}]},"value":{"kind":"literal","line":5480,"value":0},"objectAssignment":false,"endLine":5480}],"endLine":5481},{"kind":"assign","line":5482,"target":{"kind":"id","line":5482,"name":"mintrackspeed"},"value":{"kind":"literal","line":5482,"value":50},"objectAssignment":false,"endLine":5482},{"kind":"assign","line":5483,"target":{"kind":"id","line":5483,"name":"maxtrackspeed"},"value":{"kind":"literal","line":5483,"value":200},"objectAssignment":false,"endLine":5483},{"kind":"assign","line":5484,"target":{"kind":"id","line":5484,"name":"trackfinishedcode"},"value":{"kind":"literal","line":5484,"value":""},"objectAssignment":false,"endLine":5484},{"kind":"assign","line":5485,"target":{"kind":"id","line":5485,"name":"currenttrack"},"value":{"kind":"unary","line":5485,"op":"-","value":{"kind":"literal","line":5485,"value":1}},"objectAssignment":false,"endLine":5485},{"kind":"assign","line":5486,"target":{"kind":"id","line":5486,"name":"trackchannel"},"value":{"kind":"literal","line":5486,"value":1},"objectAssignment":false,"endLine":5486},{"kind":"assign","line":5487,"target":{"kind":"id","line":5487,"name":"introchannel"},"value":{"kind":"unary","line":5487,"op":"-","value":{"kind":"literal","line":5487,"value":1}},"objectAssignment":false,"endLine":5487},{"kind":"assign","line":5488,"target":{"kind":"id","line":5488,"name":"trackvolume"},"value":{"kind":"literal","line":5488,"value":1},"objectAssignment":false,"endLine":5488},{"kind":"assign","line":5489,"target":{"kind":"id","line":5489,"name":"trackfrequency"},"value":{"kind":"literal","line":5489,"value":100},"objectAssignment":false,"endLine":5489},{"kind":"assign","line":5490,"target":{"kind":"id","line":5490,"name":"pausefadetime"},"value":{"kind":"literal","line":5490,"value":0},"objectAssignment":false,"endLine":5490},{"kind":"assign","line":5491,"target":{"kind":"id","line":5491,"name":"playingsound"},"value":{"kind":"id","line":5491,"name":"false"},"objectAssignment":false,"endLine":5491},{"kind":"assign","line":5492,"target":{"kind":"id","line":5492,"name":"soundcounter"},"value":{"kind":"literal","line":5492,"value":0},"objectAssignment":false,"endLine":5492},{"kind":"assign","line":5493,"target":{"kind":"id","line":5493,"name":"currentsoundname"},"value":{"kind":"literal","line":5493,"value":""},"objectAssignment":false,"endLine":5493},{"kind":"assign","line":5494,"target":{"kind":"id","line":5494,"name":"currentsoundvolume"},"value":{"kind":"literal","line":5494,"value":0},"objectAssignment":false,"endLine":5494},{"kind":"assign","line":5495,"target":{"kind":"id","line":5495,"name":"currentsoundfreq"},"value":{"kind":"literal","line":5495,"value":100},"objectAssignment":false,"endLine":5495},{"kind":"assign","line":5496,"target":{"kind":"id","line":5496,"name":"soundfreqdelta"},"value":{"kind":"literal","line":5496,"value":0},"objectAssignment":false,"endLine":5496}],"visibility":"private","default":false,"endLine":5497},{"kind":"procedure","line":5499,"name":"reset","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"invoke","line":5500,"expression":{"kind":"call","line":5500,"target":{"kind":"id","line":5500,"name":"stoptrack"},"args":[{"kind":"id","line":5500,"name":"false"}]},"endLine":5500},{"kind":"invoke","line":5501,"expression":{"kind":"call","line":5501,"target":{"kind":"id","line":5501,"name":"stopsound"},"args":[{"kind":"id","line":5501,"name":"false"}]},"endLine":5501}],"visibility":"public","default":false,"endLine":5502},{"kind":"procedure","line":5504,"name":"starttrack","procedureKind":"sub","mode":null,"params":[{"name":"tracknumber","byval":false}],"body":[{"kind":"if","line":5505,"branches":[{"condition":{"kind":"binary","line":5505,"op":"or","left":{"kind":"binary","line":5505,"op":">","left":{"kind":"id","line":5505,"name":"tracknumber"},"right":{"kind":"literal","line":5505,"value":19},"temporary":true},"right":{"kind":"binary","line":5505,"op":"=","left":{"kind":"call","line":5505,"target":{"kind":"id","line":5505,"name":"tracksmain"},"args":[{"kind":"id","line":5505,"name":"tracknumber"}]},"right":{"kind":"literal","line":5505,"value":""},"temporary":true}},"body":[]},{"condition":
        // VB 5506: 'AddDebugText "! Invalid track number"
{"kind":"binary","line":5507,"op":"=","left":{"kind":"id","line":5507,"name":"tracknumber"},"right":{"kind":"id","line":5507,"name":"currenttrack"},"temporary":true},"body":[]}],"otherwise":[
       // VB 5508: 'Track already running, do nothing

       // VB 5510: 'Stop current track and change channel
{"kind":"if","line":5511,"branches":[{"condition":{"kind":"binary","line":5511,"op":">","left":{"kind":"id","line":5511,"name":"currenttrack"},"right":{"kind":"unary","line":5511,"op":"-","value":{"kind":"literal","line":5511,"value":1}},"temporary":true},"body":[{"kind":"if","line":5512,"branches":[{"condition":{"kind":"binary","line":5512,"op":"and","left":{"kind":"call","line":5512,"target":{"kind":"id","line":5512,"name":"trackssoftstart"},"args":[{"kind":"id","line":5512,"name":"tracknumber"}],"temporary":true},"right":{"kind":"binary","line":5512,"op":"=","left":{"kind":"call","line":5512,"target":{"kind":"id","line":5512,"name":"tracksintro"},"args":[{"kind":"id","line":5512,"name":"tracknumber"}]},"right":{"kind":"literal","line":5512,"value":""},"temporary":true}},"body":[{"kind":"invoke","line":5513,"expression":{"kind":"call","line":5513,"target":{"kind":"id","line":5513,"name":"effectmusic"},"args":[{"kind":"id","line":5513,"name":"trackchannel"},{"kind":"id","line":5513,"name":"fadeoutandstop"},{"kind":"literal","line":5513,"value":0},{"kind":"id","line":5513,"name":"fadeintime"}]},"endLine":5513}]}],"otherwise":[{"kind":"invoke","line":5515,"expression":{"kind":"call","line":5515,"target":{"kind":"id","line":5515,"name":"stopmusic"},"args":[{"kind":"id","line":5515,"name":"trackchannel"}]},"endLine":5515}],"endLine":5516},{"kind":"if","line":5517,"branches":[{"condition":{"kind":"binary","line":5517,"op":"=","left":{"kind":"id","line":5517,"name":"trackchannel"},"right":{"kind":"literal","line":5517,"value":1},"temporary":true},"body":[{"kind":"assign","line":5518,"target":{"kind":"id","line":5518,"name":"trackchannel"},"value":{"kind":"literal","line":5518,"value":2},"objectAssignment":false,"endLine":5518}]}],"otherwise":[{"kind":"assign","line":5520,"target":{"kind":"id","line":5520,"name":"trackchannel"},"value":{"kind":"literal","line":5520,"value":1},"objectAssignment":false,"endLine":5520}],"endLine":5521},{"kind":"assign","line":5522,"target":{"kind":"id","line":5522,"name":"introchannel"},"value":{"kind":"unary","line":5522,"op":"-","value":{"kind":"literal","line":5522,"value":1}},"objectAssignment":false,"endLine":5522}]}],"otherwise":[],"endLine":5523},
       // VB 5524: 'Start playing new track
{"kind":"if","line":5525,"branches":[{"condition":{"kind":"binary","line":5525,"op":"<>","left":{"kind":"call","line":5525,"target":{"kind":"id","line":5525,"name":"tracksintro"},"args":[{"kind":"id","line":5525,"name":"tracknumber"}]},"right":{"kind":"literal","line":5525,"value":""},"temporary":true},"body":[{"kind":"if","line":5526,"branches":[{"condition":{"kind":"binary","line":5526,"op":"=","left":{"kind":"id","line":5526,"name":"trackchannel"},"right":{"kind":"literal","line":5526,"value":1},"temporary":true},"body":[{"kind":"assign","line":5527,"target":{"kind":"id","line":5527,"name":"introchannel"},"value":{"kind":"literal","line":5527,"value":2},"objectAssignment":false,"endLine":5527}]}],"otherwise":[{"kind":"assign","line":5529,"target":{"kind":"id","line":5529,"name":"introchannel"},"value":{"kind":"literal","line":5529,"value":1},"objectAssignment":false,"endLine":5529}],"endLine":5530},{"kind":"invoke","line":5531,"expression":{"kind":"call","line":5531,"target":{"kind":"id","line":5531,"name":"playmusic"},"args":[{"kind":"id","line":5531,"name":"introchannel"},{"kind":"call","line":5531,"target":{"kind":"id","line":5531,"name":"tracksintro"},"args":[{"kind":"id","line":5531,"name":"tracknumber"}]},{"kind":"id","line":5531,"name":"false"}]},"endLine":5531},{"kind":"invoke","line":5532,"expression":{"kind":"call","line":5532,"target":{"kind":"id","line":5532,"name":"playmusic"},"args":[{"kind":"id","line":5532,"name":"trackchannel"},{"kind":"call","line":5532,"target":{"kind":"id","line":5532,"name":"tracksmain"},"args":[{"kind":"id","line":5532,"name":"tracknumber"}]},{"kind":"call","line":5532,"target":{"kind":"id","line":5532,"name":"tracksloop"},"args":[{"kind":"id","line":5532,"name":"tracknumber"}]},{"kind":"literal","line":5533,"value":1},{"kind":"call","line":5533,"target":{"kind":"id","line":5533,"name":"tracksintrotime"},"args":[{"kind":"id","line":5533,"name":"tracknumber"}]}]},"endLine":5533}]},{"condition":
          // VB 5534: 'Fade in
{"kind":"call","line":5534,"target":{"kind":"id","line":5534,"name":"trackssoftstart"},"args":[{"kind":"id","line":5534,"name":"tracknumber"}],"temporary":true},"body":[{"kind":"invoke","line":5535,"expression":{"kind":"call","line":5535,"target":{"kind":"id","line":5535,"name":"playmusic"},"args":[{"kind":"id","line":5535,"name":"trackchannel"},{"kind":"call","line":5535,"target":{"kind":"id","line":5535,"name":"tracksmain"},"args":[{"kind":"id","line":5535,"name":"tracknumber"}]},{"kind":"call","line":5535,"target":{"kind":"id","line":5535,"name":"tracksloop"},"args":[{"kind":"id","line":5535,"name":"tracknumber"}]},{"kind":"literal","line":5535,"value":0}]},"endLine":5535},{"kind":"invoke","line":5536,"expression":{"kind":"call","line":5536,"target":{"kind":"id","line":5536,"name":"effectmusic"},"args":[{"kind":"id","line":5536,"name":"trackchannel"},{"kind":"id","line":5536,"name":"playandfadein"},{"kind":"literal","line":5536,"value":1},{"kind":"id","line":5536,"name":"fadeintime"}]},"endLine":5536}]}],"otherwise":[{"kind":"invoke","line":5538,"expression":{"kind":"call","line":5538,"target":{"kind":"id","line":5538,"name":"playmusic"},"args":[{"kind":"id","line":5538,"name":"trackchannel"},{"kind":"call","line":5538,"target":{"kind":"id","line":5538,"name":"tracksmain"},"args":[{"kind":"id","line":5538,"name":"tracknumber"}]},{"kind":"call","line":5538,"target":{"kind":"id","line":5538,"name":"tracksloop"},"args":[{"kind":"id","line":5538,"name":"tracknumber"}]}]},"endLine":5538}],"endLine":5539},{"kind":"assign","line":5540,"target":{"kind":"id","line":5540,"name":"currenttrack"},"value":{"kind":"id","line":5540,"name":"tracknumber"},"objectAssignment":false,"endLine":5540},{"kind":"assign","line":5541,"target":{"kind":"id","line":5541,"name":"trackvolume"},"value":{"kind":"literal","line":5541,"value":1},"objectAssignment":false,"endLine":5541},{"kind":"assign","line":5542,"target":{"kind":"id","line":5542,"name":"trackfrequency"},"value":{"kind":"literal","line":5542,"value":100},"objectAssignment":false,"endLine":5542}],"endLine":5543}],"visibility":"public","default":false,"endLine":5544},{"kind":"procedure","line":5546,"name":"stoptrack","procedureKind":"sub","mode":null,"params":[{"name":"fade","byval":false}],"body":[{"kind":"if","line":5547,"branches":[{"condition":{"kind":"binary","line":5547,"op":">","left":{"kind":"id","line":5547,"name":"currenttrack"},"right":{"kind":"unary","line":5547,"op":"-","value":{"kind":"literal","line":5547,"value":1}},"temporary":true},"body":[{"kind":"if","line":5548,"branches":[{"condition":{"kind":"binary","line":5548,"op":"=","left":{"kind":"id","line":5548,"name":"fade"},"right":{"kind":"id","line":5548,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":5549,"expression":{"kind":"call","line":5549,"target":{"kind":"id","line":5549,"name":"effectmusic"},"args":[{"kind":"id","line":5549,"name":"trackchannel"},{"kind":"id","line":5549,"name":"fadeoutandstop"},{"kind":"literal","line":5549,"value":0},{"kind":"id","line":5549,"name":"fadeouttime"}]},"endLine":5549}]}],"otherwise":[{"kind":"invoke","line":5551,"expression":{"kind":"call","line":5551,"target":{"kind":"id","line":5551,"name":"stopmusic"},"args":[{"kind":"id","line":5551,"name":"trackchannel"}]},"endLine":5551}],"endLine":5552},{"kind":"assign","line":5553,"target":{"kind":"id","line":5553,"name":"currenttrack"},"value":{"kind":"unary","line":5553,"op":"-","value":{"kind":"literal","line":5553,"value":1}},"objectAssignment":false,"endLine":5553},{"kind":"if","line":5554,"branches":[{"condition":{"kind":"binary","line":5554,"op":">","left":{"kind":"id","line":5554,"name":"introchannel"},"right":{"kind":"literal","line":5554,"value":0},"temporary":true},"body":[{"kind":"invoke","line":5555,"expression":{"kind":"call","line":5555,"target":{"kind":"id","line":5555,"name":"stopmusic"},"args":[{"kind":"id","line":5555,"name":"introchannel"}]},"endLine":5555},{"kind":"assign","line":5556,"target":{"kind":"id","line":5556,"name":"introchannel"},"value":{"kind":"unary","line":5556,"op":"-","value":{"kind":"literal","line":5556,"value":1}},"objectAssignment":false,"endLine":5556}]}],"otherwise":[],"endLine":5557}]}],"otherwise":[],"endLine":5558}],"visibility":"public","default":false,"endLine":5559},{"kind":"procedure","line":5561,"name":"settrackvolume","procedureKind":"sub","mode":null,"params":[{"name":"vol","byval":false},{"name":"fadetime","byval":false}],"body":[{"kind":"if","line":5562,"branches":[{"condition":{"kind":"binary","line":5562,"op":">","left":{"kind":"id","line":5562,"name":"currenttrack"},"right":{"kind":"unary","line":5562,"op":"-","value":{"kind":"literal","line":5562,"value":1}},"temporary":true},"body":[{"kind":"if","line":5563,"branches":[{"condition":{"kind":"binary","line":5563,"op":"=","left":{"kind":"id","line":5563,"name":"fadetime"},"right":{"kind":"literal","line":5563,"value":0},"temporary":true},"body":[{"kind":"invoke","line":5564,"expression":{"kind":"call","line":5564,"target":{"kind":"id","line":5564,"name":"effectmusic"},"args":[{"kind":"id","line":5564,"name":"trackchannel"},{"kind":"id","line":5564,"name":"setvolume"},{"kind":"id","line":5564,"name":"vol"}]},"endLine":5564}]}],"otherwise":[{"kind":"invoke","line":5566,"expression":{"kind":"call","line":5566,"target":{"kind":"id","line":5566,"name":"effectmusic"},"args":[{"kind":"id","line":5566,"name":"trackchannel"},{"kind":"id","line":5566,"name":"fadevolume"},{"kind":"id","line":5566,"name":"vol"},{"kind":"id","line":5566,"name":"fadetime"}]},"endLine":5566}],"endLine":5567},{"kind":"assign","line":5568,"target":{"kind":"id","line":5568,"name":"trackvolume"},"value":{"kind":"id","line":5568,"name":"vol"},"objectAssignment":false,"endLine":5568}]}],"otherwise":[],"endLine":5569}],"visibility":"public","default":false,"endLine":5570},{"kind":"procedure","line":5572,"name":"settrackspeed","procedureKind":"sub","mode":null,"params":[{"name":"percent","byval":false}],"body":[{"kind":"if","line":5573,"branches":[{"condition":{"kind":"binary","line":5573,"op":">","left":{"kind":"id","line":5573,"name":"currenttrack"},"right":{"kind":"unary","line":5573,"op":"-","value":{"kind":"literal","line":5573,"value":1}},"temporary":true},"body":[{"kind":"assign","line":5574,"target":{"kind":"id","line":5574,"name":"trackfrequency"},"value":{"kind":"id","line":5574,"name":"percent"},"objectAssignment":false,"endLine":5574},{"kind":"if","line":5575,"branches":[{"condition":{"kind":"binary","line":5575,"op":"<","left":{"kind":"id","line":5575,"name":"trackfrequency"},"right":{"kind":"id","line":5575,"name":"mintrackspeed"},"temporary":true},"body":[{"kind":"assign","line":5575,"target":{"kind":"id","line":5575,"name":"trackfrequency"},"value":{"kind":"id","line":5575,"name":"mintrackspeed"},"objectAssignment":false,"endLine":5575}]}],"otherwise":[],"endLine":5575},{"kind":"if","line":5576,"branches":[{"condition":{"kind":"binary","line":5576,"op":">","left":{"kind":"id","line":5576,"name":"trackfrequency"},"right":{"kind":"id","line":5576,"name":"maxtrackspeed"},"temporary":true},"body":[{"kind":"assign","line":5576,"target":{"kind":"id","line":5576,"name":"trackfrequency"},"value":{"kind":"id","line":5576,"name":"maxtrackspeed"},"objectAssignment":false,"endLine":5576}]}],"otherwise":[],"endLine":5576},{"kind":"invoke","line":5577,"expression":{"kind":"call","line":5577,"target":{"kind":"id","line":5577,"name":"effectmusic"},"args":[{"kind":"id","line":5577,"name":"trackchannel"},{"kind":"id","line":5577,"name":"setfrequency"},{"kind":"id","line":5577,"name":"trackvolume"},{"kind":"id","line":5577,"name":"trackfrequency"}]},"endLine":5577}]}],"otherwise":[],"endLine":5578}],"visibility":"public","default":false,"endLine":5579},{"kind":"procedure","line":5581,"name":"changetrackspeed","procedureKind":"sub","mode":null,"params":[{"name":"change","byval":false}],"body":[{"kind":"if","line":5582,"branches":[{"condition":{"kind":"binary","line":5582,"op":">","left":{"kind":"id","line":5582,"name":"currenttrack"},"right":{"kind":"unary","line":5582,"op":"-","value":{"kind":"literal","line":5582,"value":1}},"temporary":true},"body":[{"kind":"assign","line":5583,"target":{"kind":"id","line":5583,"name":"trackfrequency"},"value":{"kind":"binary","line":5583,"op":"+","left":{"kind":"id","line":5583,"name":"trackfrequency"},"right":{"kind":"id","line":5583,"name":"change"}},"objectAssignment":false,"endLine":5583},{"kind":"if","line":5584,"branches":[{"condition":{"kind":"binary","line":5584,"op":"<","left":{"kind":"id","line":5584,"name":"trackfrequency"},"right":{"kind":"id","line":5584,"name":"mintrackspeed"},"temporary":true},"body":[{"kind":"assign","line":5584,"target":{"kind":"id","line":5584,"name":"trackfrequency"},"value":{"kind":"id","line":5584,"name":"mintrackspeed"},"objectAssignment":false,"endLine":5584}]}],"otherwise":[],"endLine":5584},{"kind":"if","line":5585,"branches":[{"condition":{"kind":"binary","line":5585,"op":">","left":{"kind":"id","line":5585,"name":"trackfrequency"},"right":{"kind":"id","line":5585,"name":"maxtrackspeed"},"temporary":true},"body":[{"kind":"assign","line":5585,"target":{"kind":"id","line":5585,"name":"trackfrequency"},"value":{"kind":"id","line":5585,"name":"maxtrackspeed"},"objectAssignment":false,"endLine":5585}]}],"otherwise":[],"endLine":5585},{"kind":"invoke","line":5586,"expression":{"kind":"call","line":5586,"target":{"kind":"id","line":5586,"name":"effectmusic"},"args":[{"kind":"id","line":5586,"name":"trackchannel"},{"kind":"id","line":5586,"name":"setfrequency"},{"kind":"id","line":5586,"name":"trackvolume"},{"kind":"id","line":5586,"name":"trackfrequency"}]},"endLine":5586}]}],"otherwise":[],"endLine":5587}],"visibility":"public","default":false,"endLine":5588},{"kind":"procedure","line":5590,"name":"gettrackspeed","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"assign","line":5591,"target":{"kind":"id","line":5591,"name":"gettrackspeed"},"value":{"kind":"id","line":5591,"name":"trackfrequency"},"objectAssignment":false,"endLine":5591}],"visibility":"public","default":false,"endLine":5592},{"kind":"procedure","line":5594,"name":"pausetrack","procedureKind":"sub","mode":null,"params":[{"name":"fadetime","byval":false}],"body":[{"kind":"if","line":5595,"branches":[{"condition":{"kind":"binary","line":5595,"op":">","left":{"kind":"id","line":5595,"name":"currenttrack"},"right":{"kind":"unary","line":5595,"op":"-","value":{"kind":"literal","line":5595,"value":1}},"temporary":true},"body":[{"kind":"if","line":5596,"branches":[{"condition":{"kind":"binary","line":5596,"op":"=","left":{"kind":"id","line":5596,"name":"fadetime"},"right":{"kind":"literal","line":5596,"value":0},"temporary":true},"body":[{"kind":"invoke","line":5597,"expression":{"kind":"call","line":5597,"target":{"kind":"id","line":5597,"name":"effectmusic"},"args":[{"kind":"id","line":5597,"name":"trackchannel"},{"kind":"id","line":5597,"name":"pause"},{"kind":"id","line":5597,"name":"trackvolume"}]},"endLine":5597}]}],"otherwise":[{"kind":"invoke","line":5599,"expression":{"kind":"call","line":5599,"target":{"kind":"id","line":5599,"name":"effectmusic"},"args":[{"kind":"id","line":5599,"name":"trackchannel"},{"kind":"id","line":5599,"name":"fadeoutandpause"},{"kind":"literal","line":5599,"value":0},{"kind":"id","line":5599,"name":"fadetime"}]},"endLine":5599}],"endLine":5600},{"kind":"assign","line":5601,"target":{"kind":"id","line":5601,"name":"pausefadetime"},"value":{"kind":"id","line":5601,"name":"fadetime"},"objectAssignment":false,"endLine":5601}]}],"otherwise":[],"endLine":5602}],"visibility":"public","default":false,"endLine":5603},{"kind":"procedure","line":5605,"name":"unpausetrack","procedureKind":"sub","mode":null,"params":[],"body":[{"kind":"if","line":5606,"branches":[{"condition":{"kind":"binary","line":5606,"op":">","left":{"kind":"id","line":5606,"name":"currenttrack"},"right":{"kind":"unary","line":5606,"op":"-","value":{"kind":"literal","line":5606,"value":1}},"temporary":true},"body":[{"kind":"if","line":5607,"branches":[{"condition":{"kind":"binary","line":5607,"op":"=","left":{"kind":"id","line":5607,"name":"pausefadetime"},"right":{"kind":"literal","line":5607,"value":0},"temporary":true},"body":[{"kind":"invoke","line":5608,"expression":{"kind":"call","line":5608,"target":{"kind":"id","line":5608,"name":"effectmusic"},"args":[{"kind":"id","line":5608,"name":"trackchannel"},{"kind":"id","line":5608,"name":"resumeplaying"},{"kind":"id","line":5608,"name":"trackvolume"}]},"endLine":5608}]}],"otherwise":[{"kind":"invoke","line":5610,"expression":{"kind":"call","line":5610,"target":{"kind":"id","line":5610,"name":"effectmusic"},"args":[{"kind":"id","line":5610,"name":"trackchannel"},{"kind":"id","line":5610,"name":"playandfadein"},{"kind":"id","line":5610,"name":"trackvolume"},{"kind":"id","line":5610,"name":"pausefadetime"}]},"endLine":5610}],"endLine":5611}]}],"otherwise":[],"endLine":5612}],"visibility":"public","default":false,"endLine":5613},{"kind":"procedure","line":5615,"name":"playsound","procedureKind":"sub","mode":null,"params":[{"name":"soundstring","byval":false},{"name":"reptimes","byval":false},{"name":"vol","byval":false},{"name":"fadein","byval":false},{"name":"freq","byval":false},{"name":"freqchange","byval":false}],"body":[{"kind":"if","line":5616,"branches":[{"condition":{"kind":"id","line":5616,"name":"playingsound","temporary":true},"body":[{"kind":"invoke","line":5616,"expression":{"kind":"call","line":5616,"target":{"kind":"id","line":5616,"name":"stopmusic"},"args":[{"kind":"literal","line":5616,"value":8}]},"endLine":5616}]}],"otherwise":[],"endLine":5616},{"kind":"if","line":5617,"branches":[{"condition":{"kind":"binary","line":5617,"op":"and","left":{"kind":"binary","line":5617,"op":"and","left":{"kind":"binary","line":5617,"op":"<>","left":{"kind":"id","line":5617,"name":"soundstring"},"right":{"kind":"literal","line":5617,"value":""},"temporary":true},"right":{"kind":"binary","line":5617,"op":">","left":{"kind":"id","line":5617,"name":"vol"},"right":{"kind":"literal","line":5617,"value":0},"temporary":true}},"right":{"kind":"binary","line":5617,"op":"<>","left":{"kind":"id","line":5617,"name":"reptimes"},"right":{"kind":"literal","line":5617,"value":0},"temporary":true}},"body":[{"kind":"dim","line":5618,"declarations":[{"name":"repbool","dimensions":null,"value":null}],"preserve":false,"endLine":5618},{"kind":"if","line":5619,"branches":[{"condition":{"kind":"binary","line":5619,"op":"<","left":{"kind":"id","line":5619,"name":"reptimes"},"right":{"kind":"literal","line":5619,"value":0},"temporary":true},"body":[{"kind":"assign","line":5620,"target":{"kind":"id","line":5620,"name":"repbool"},"value":{"kind":"id","line":5620,"name":"true"},"objectAssignment":false,"endLine":5620}]}],"otherwise":[{"kind":"assign","line":5622,"target":{"kind":"id","line":5622,"name":"repbool"},"value":{"kind":"id","line":5622,"name":"false"},"objectAssignment":false,"endLine":5622},{"kind":"assign","line":5623,"target":{"kind":"id","line":5623,"name":"soundcounter"},"value":{"kind":"id","line":5623,"name":"reptimes"},"objectAssignment":false,"endLine":5623}],"endLine":5624},{"kind":"if","line":5625,"branches":[{"condition":{"kind":"binary","line":5625,"op":">","left":{"kind":"id","line":5625,"name":"fadein"},"right":{"kind":"literal","line":5625,"value":0},"temporary":true},"body":[{"kind":"invoke","line":5626,"expression":{"kind":"call","line":5626,"target":{"kind":"id","line":5626,"name":"playmusic"},"args":[{"kind":"literal","line":5626,"value":8},{"kind":"id","line":5626,"name":"soundstring"},{"kind":"id","line":5626,"name":"repbool"},{"kind":"literal","line":5626,"value":0}]},"endLine":5626},{"kind":"invoke","line":5627,"expression":{"kind":"call","line":5627,"target":{"kind":"id","line":5627,"name":"effectmusic"},"args":[{"kind":"literal","line":5627,"value":8},{"kind":"id","line":5627,"name":"playandfadein"},{"kind":"id","line":5627,"name":"vol"},{"kind":"id","line":5627,"name":"fadein"}]},"endLine":5627}]}],"otherwise":[{"kind":"invoke","line":5629,"expression":{"kind":"call","line":5629,"target":{"kind":"id","line":5629,"name":"playmusic"},"args":[{"kind":"literal","line":5629,"value":8},{"kind":"id","line":5629,"name":"soundstring"},{"kind":"id","line":5629,"name":"repbool"},{"kind":"id","line":5629,"name":"vol"}]},"endLine":5629}],"endLine":5630},{"kind":"if","line":5631,"branches":[{"condition":{"kind":"binary","line":5631,"op":"and","left":{"kind":"binary","line":5631,"op":">","left":{"kind":"id","line":5631,"name":"freq"},"right":{"kind":"literal","line":5631,"value":0},"temporary":true},"right":{"kind":"binary","line":5631,"op":"<>","left":{"kind":"id","line":5631,"name":"freq"},"right":{"kind":"literal","line":5631,"value":100},"temporary":true}},"body":[{"kind":"invoke","line":5632,"expression":{"kind":"call","line":5632,"target":{"kind":"id","line":5632,"name":"effectmusic"},"args":[{"kind":"literal","line":5632,"value":8},{"kind":"id","line":5632,"name":"setfrequency"},{"kind":"id","line":5632,"name":"vol"},{"kind":"id","line":5632,"name":"freq"}]},"endLine":5632},{"kind":"assign","line":5633,"target":{"kind":"id","line":5633,"name":"currentsoundfreq"},"value":{"kind":"id","line":5633,"name":"freq"},"objectAssignment":false,"endLine":5633}]}],"otherwise":[{"kind":"assign","line":5635,"target":{"kind":"id","line":5635,"name":"currentsoundfreq"},"value":{"kind":"literal","line":5635,"value":100},"objectAssignment":false,"endLine":5635}],"endLine":5636},{"kind":"assign","line":5637,"target":{"kind":"id","line":5637,"name":"playingsound"},"value":{"kind":"id","line":5637,"name":"true"},"objectAssignment":false,"endLine":5637},{"kind":"assign","line":5638,"target":{"kind":"id","line":5638,"name":"currentsoundname"},"value":{"kind":"id","line":5638,"name":"soundstring"},"objectAssignment":false,"endLine":5638},{"kind":"assign","line":5639,"target":{"kind":"id","line":5639,"name":"currentsoundvolume"},"value":{"kind":"id","line":5639,"name":"vol"},"objectAssignment":false,"endLine":5639},{"kind":"assign","line":5640,"target":{"kind":"id","line":5640,"name":"soundfreqdelta"},"value":{"kind":"id","line":5640,"name":"freqchange"},"objectAssignment":false,"endLine":5640}]}],"otherwise":[{"kind":"assign","line":5642,"target":{"kind":"id","line":5642,"name":"playingsound"},"value":{"kind":"id","line":5642,"name":"false"},"objectAssignment":false,"endLine":5642}],"endLine":5643}],"visibility":"public","default":false,"endLine":5644},{"kind":"procedure","line":5646,"name":"stopsound","procedureKind":"sub","mode":null,"params":[{"name":"fade","byval":false}],"body":[{"kind":"if","line":5647,"branches":[{"condition":{"kind":"id","line":5647,"name":"playingsound","temporary":true},"body":[{"kind":"if","line":5648,"branches":[{"condition":{"kind":"binary","line":5648,"op":"=","left":{"kind":"id","line":5648,"name":"fade"},"right":{"kind":"id","line":5648,"name":"true"},"temporary":true},"body":[{"kind":"invoke","line":5649,"expression":{"kind":"call","line":5649,"target":{"kind":"id","line":5649,"name":"effectmusic"},"args":[{"kind":"literal","line":5649,"value":8},{"kind":"id","line":5649,"name":"fadeoutandstop"},{"kind":"literal","line":5649,"value":0},{"kind":"id","line":5649,"name":"fadeouttime"}]},"endLine":5649}]}],"otherwise":[{"kind":"invoke","line":5651,"expression":{"kind":"call","line":5651,"target":{"kind":"id","line":5651,"name":"stopmusic"},"args":[{"kind":"literal","line":5651,"value":8}]},"endLine":5651}],"endLine":5652},{"kind":"assign","line":5653,"target":{"kind":"id","line":5653,"name":"playingsound"},"value":{"kind":"id","line":5653,"name":"false"},"objectAssignment":false,"endLine":5653}]}],"otherwise":[],"endLine":5654}],"visibility":"public","default":false,"endLine":5655},{"kind":"procedure","line":5657,"name":"musicfinished","procedureKind":"sub","mode":null,"params":[{"name":"channel","byval":false}],"body":[
     // VB 5658: 'A non-looping track has ended
{"kind":"if","line":5659,"branches":[{"condition":{"kind":"binary","line":5659,"op":"or","left":{"kind":"binary","line":5659,"op":"=","left":{"kind":"id","line":5659,"name":"channel"},"right":{"kind":"literal","line":5659,"value":1},"temporary":true},"right":{"kind":"binary","line":5659,"op":"=","left":{"kind":"id","line":5659,"name":"channel"},"right":{"kind":"literal","line":5659,"value":2},"temporary":true}},"body":[{"kind":"if","line":5660,"branches":[{"condition":{"kind":"binary","line":5660,"op":"=","left":{"kind":"id","line":5660,"name":"channel"},"right":{"kind":"id","line":5660,"name":"introchannel"},"temporary":true},"body":[{"kind":"assign","line":5661,"target":{"kind":"id","line":5661,"name":"introchannel"},"value":{"kind":"unary","line":5661,"op":"-","value":{"kind":"literal","line":5661,"value":1}},"objectAssignment":false,"endLine":5661}]}],"otherwise":[{"kind":"assign","line":5663,"target":{"kind":"id","line":5663,"name":"currenttrack"},"value":{"kind":"unary","line":5663,"op":"-","value":{"kind":"literal","line":5663,"value":1}},"objectAssignment":false,"endLine":5663},{"kind":"if","line":5664,"branches":[{"condition":{"kind":"binary","line":5664,"op":"<>","left":{"kind":"id","line":5664,"name":"trackfinishedcode"},"right":{"kind":"literal","line":5664,"value":""},"temporary":true},"body":[{"kind":"execute","line":5664,"global":false,"value":{"kind":"id","line":5664,"name":"trackfinishedcode"},"endLine":5664}]}],"otherwise":[],"endLine":5664}],"endLine":5665}]},{"condition":{"kind":"binary","line":5666,"op":"=","left":{"kind":"id","line":5666,"name":"channel"},"right":{"kind":"literal","line":5666,"value":8},"temporary":true},"body":[{"kind":"assign","line":5667,"target":{"kind":"id","line":5667,"name":"soundcounter"},"value":{"kind":"binary","line":5667,"op":"-","left":{"kind":"id","line":5667,"name":"soundcounter"},"right":{"kind":"literal","line":5667,"value":1}},"objectAssignment":false,"endLine":5667},{"kind":"if","line":5668,"branches":[{"condition":{"kind":"binary","line":5668,"op":">","left":{"kind":"id","line":5668,"name":"soundcounter"},"right":{"kind":"literal","line":5668,"value":0},"temporary":true},"body":[{"kind":"invoke","line":5669,"expression":{"kind":"call","line":5669,"target":{"kind":"id","line":5669,"name":"playmusic"},"args":[{"kind":"literal","line":5669,"value":8},{"kind":"id","line":5669,"name":"currentsoundname"},{"kind":"id","line":5669,"name":"false"},{"kind":"id","line":5669,"name":"currentsoundvolume"}]},"endLine":5669},{"kind":"assign","line":5670,"target":{"kind":"id","line":5670,"name":"currentsoundfreq"},"value":{"kind":"binary","line":5670,"op":"+","left":{"kind":"id","line":5670,"name":"currentsoundfreq"},"right":{"kind":"id","line":5670,"name":"soundfreqdelta"}},"objectAssignment":false,"endLine":5670},{"kind":"if","line":5671,"branches":[{"condition":{"kind":"binary","line":5671,"op":"<>","left":{"kind":"id","line":5671,"name":"currentsoundfreq"},"right":{"kind":"literal","line":5671,"value":100},"temporary":true},"body":[{"kind":"invoke","line":5671,"expression":{"kind":"call","line":5671,"target":{"kind":"id","line":5671,"name":"effectmusic"},"args":[{"kind":"literal","line":5671,"value":8},{"kind":"id","line":5671,"name":"setfrequency"},{"kind":"id","line":5672,"name":"currentsoundvolume"},{"kind":"id","line":5672,"name":"currentsoundfreq"}]},"endLine":5672}]}],"otherwise":[],"endLine":5672}]}],"otherwise":[{"kind":"assign","line":5674,"target":{"kind":"id","line":5674,"name":"playingsound"},"value":{"kind":"id","line":5674,"name":"false"},"objectAssignment":false,"endLine":5674}],"endLine":5675}]}],"otherwise":[],"endLine":5676}],"visibility":"public","default":false,"endLine":5677}],"endLine":5679}]});
}