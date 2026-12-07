gdjs.Level_323Code = {};
gdjs.Level_323Code.localVariables = [];
gdjs.Level_323Code.idToCallbackMap = new Map();
gdjs.Level_323Code.GDNewTiledSpriteObjects1= [];
gdjs.Level_323Code.GDNewTiledSpriteObjects2= [];
gdjs.Level_323Code.GDNewTiledSprite2Objects1= [];
gdjs.Level_323Code.GDNewTiledSprite2Objects2= [];
gdjs.Level_323Code.GDcoinObjects1= [];
gdjs.Level_323Code.GDcoinObjects2= [];
gdjs.Level_323Code.GDNewTextObjects1= [];
gdjs.Level_323Code.GDNewTextObjects2= [];
gdjs.Level_323Code.GDNewSpriteObjects1= [];
gdjs.Level_323Code.GDNewSpriteObjects2= [];
gdjs.Level_323Code.GDNewText2Objects1= [];
gdjs.Level_323Code.GDNewText2Objects2= [];
gdjs.Level_323Code.GDNewSprite2Objects1= [];
gdjs.Level_323Code.GDNewSprite2Objects2= [];


gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDcoinObjects1Objects = Hashtable.newFrom({"coin": gdjs.Level_323Code.GDcoinObjects1});
gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.Level_323Code.GDNewSprite2Objects1});
gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.Level_323Code.GDNewSprite2Objects1});
gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Level_323Code.GDNewSpriteObjects1});
gdjs.Level_323Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_323Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Level_323Code.GDNewSprite2Objects1[k] = gdjs.Level_323Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Level_323Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.anyKeyPressed(runtimeScene));
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_323Code.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("coin"), gdjs.Level_323Code.GDcoinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDcoinObjects1Objects, gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_323Code.GDcoinObjects1 */
{for(var i = 0, len = gdjs.Level_323Code.GDcoinObjects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDcoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.Level_323Code.GDNewTextObjects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewTextObjects1[i].getBehavior("Text").setText("Coins: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_323Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Level_323Code.GDNewSprite2Objects1[i].getY() > 617 ) {
        isConditionTrue_0 = true;
        gdjs.Level_323Code.GDNewSprite2Objects1[k] = gdjs.Level_323Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Level_323Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_323Code.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].setPosition(16,39);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "pause menu");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Level_323Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDNewSprite2Objects1Objects, gdjs.Level_323Code.mapOfGDgdjs_9546Level_9595323Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Finale", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite2"), gdjs.Level_323Code.GDNewTiledSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewTiledSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewTiledSprite2Objects1[i].setX(500 + 150 * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Level_323Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.Level_323Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Level_323Code.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setMaxSpeed(500);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Level_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level_323Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.Level_323Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.Level_323Code.GDNewTiledSprite2Objects1.length = 0;
gdjs.Level_323Code.GDNewTiledSprite2Objects2.length = 0;
gdjs.Level_323Code.GDcoinObjects1.length = 0;
gdjs.Level_323Code.GDcoinObjects2.length = 0;
gdjs.Level_323Code.GDNewTextObjects1.length = 0;
gdjs.Level_323Code.GDNewTextObjects2.length = 0;
gdjs.Level_323Code.GDNewSpriteObjects1.length = 0;
gdjs.Level_323Code.GDNewSpriteObjects2.length = 0;
gdjs.Level_323Code.GDNewText2Objects1.length = 0;
gdjs.Level_323Code.GDNewText2Objects2.length = 0;
gdjs.Level_323Code.GDNewSprite2Objects1.length = 0;
gdjs.Level_323Code.GDNewSprite2Objects2.length = 0;

gdjs.Level_323Code.eventsList0(runtimeScene);
gdjs.Level_323Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.Level_323Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.Level_323Code.GDNewTiledSprite2Objects1.length = 0;
gdjs.Level_323Code.GDNewTiledSprite2Objects2.length = 0;
gdjs.Level_323Code.GDcoinObjects1.length = 0;
gdjs.Level_323Code.GDcoinObjects2.length = 0;
gdjs.Level_323Code.GDNewTextObjects1.length = 0;
gdjs.Level_323Code.GDNewTextObjects2.length = 0;
gdjs.Level_323Code.GDNewSpriteObjects1.length = 0;
gdjs.Level_323Code.GDNewSpriteObjects2.length = 0;
gdjs.Level_323Code.GDNewText2Objects1.length = 0;
gdjs.Level_323Code.GDNewText2Objects2.length = 0;
gdjs.Level_323Code.GDNewSprite2Objects1.length = 0;
gdjs.Level_323Code.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['Level_323Code'] = gdjs.Level_323Code;
