const test=require('node:test');const assert=require('node:assert/strict');
const {newGame,inspect,accuse,scriptedReply,CASE,hint}=require('../game');
test('Starts with empty clues',()=>{assert.equal(newGame().clues.length,0);});
test('Inspecting a room reveals exactly two clues without duplicating',()=>{const g=newGame();assert.equal(inspect(g,'gallery').discovered.length,2);assert.equal(inspect(g,'gallery').discovered.length,0);assert.equal(g.clues.length,2);});
test('Cannot accuse before gathering three clues',()=>{const g=newGame();assert.match(accuse(g,'iris').error,/three clues/);});
test('Incorrect accusation does not end the game',()=>{const g=newGame();inspect(g,'gallery');inspect(g,'security');assert.equal(accuse(g,'mara').correct,false);assert.equal(g.solved,false);});
test('Correct accusation ends the game and awards score',()=>{const g=newGame();for(const l of CASE.locations)inspect(g,l.id);assert.equal(accuse(g,'iris').correct,true);assert.equal(g.score,100);});
test('Hint moves player to first unvisited location',()=>{const g=newGame();assert.match(hint(g),/East Gallery/);inspect(g,'gallery');assert.match(hint(g),/Security Office/);});
test('Scripted conversation responds to camera question',()=>{const g=newGame();assert.match(scriptedReply(g,CASE.suspects[1],'What happened to the camera?'),/feed interruption/i);});
