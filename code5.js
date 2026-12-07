gdjs.FinaleCode = {};
gdjs.FinaleCode.localVariables = [];
gdjs.FinaleCode.idToCallbackMap = new Map();
gdjs.FinaleCode.GDNewTiledSpriteObjects1= [];
gdjs.FinaleCode.GDNewTiledSpriteObjects2= [];
gdjs.FinaleCode.GDcoinObjects1= [];
gdjs.FinaleCode.GDcoinObjects2= [];
gdjs.FinaleCode.GDNewSpriteObjects1= [];
gdjs.FinaleCode.GDNewSpriteObjects2= [];
gdjs.FinaleCode.GDNewTiledSprite2Objects1= [];
gdjs.FinaleCode.GDNewTiledSprite2Objects2= [];
gdjs.FinaleCode.GDNewTextObjects1= [];
gdjs.FinaleCode.GDNewTextObjects2= [];
gdjs.FinaleCode.GDNewText2Objects1= [];
gdjs.FinaleCode.GDNewText2Objects2= [];
gdjs.FinaleCode.GDNewSprite2Objects1= [];
gdjs.FinaleCode.GDNewSprite2Objects2= [];


gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDcoinObjects1Objects = Hashtable.newFrom({"coin": gdjs.FinaleCode.GDcoinObjects1});
gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.FinaleCode.GDNewSprite2Objects1});
gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.FinaleCode.GDNewSprite2Objects1});
gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.FinaleCode.GDNewSpriteObjects1});
gdjs.FinaleCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.FinaleCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.FinaleCode.GDNewSprite2Objects1[k] = gdjs.FinaleCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.FinaleCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.anyKeyPressed(runtimeScene));
}
if (isConditionTrue_0) {
/* Reuse gdjs.FinaleCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("coin"), gdjs.FinaleCode.GDcoinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDcoinObjects1Objects, gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.FinaleCode.GDcoinObjects1 */
{for(var i = 0, len = gdjs.FinaleCode.GDcoinObjects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDcoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.FinaleCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewTextObjects1[i].getBehavior("Text").setText("Coins: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.FinaleCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.FinaleCode.GDNewSprite2Objects1[i].getY() > 617 ) {
        isConditionTrue_0 = true;
        gdjs.FinaleCode.GDNewSprite2Objects1[k] = gdjs.FinaleCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.FinaleCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.FinaleCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].setPosition(-26,87);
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

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.FinaleCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDNewSprite2Objects1Objects, gdjs.FinaleCode.mapOfGDgdjs_9546FinaleCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Ending", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite2"), gdjs.FinaleCode.GDNewTiledSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewTiledSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewTiledSprite2Objects1[i].setX(500 + 150 * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateJumpKey();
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.FinaleCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.FinaleCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.FinaleCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setMaxSpeed(500);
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

gdjs.FinaleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.FinaleCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.FinaleCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.FinaleCode.GDcoinObjects1.length = 0;
gdjs.FinaleCode.GDcoinObjects2.length = 0;
gdjs.FinaleCode.GDNewSpriteObjects1.length = 0;
gdjs.FinaleCode.GDNewSpriteObjects2.length = 0;
gdjs.FinaleCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.FinaleCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.FinaleCode.GDNewTextObjects1.length = 0;
gdjs.FinaleCode.GDNewTextObjects2.length = 0;
gdjs.FinaleCode.GDNewText2Objects1.length = 0;
gdjs.FinaleCode.GDNewText2Objects2.length = 0;
gdjs.FinaleCode.GDNewSprite2Objects1.length = 0;
gdjs.FinaleCode.GDNewSprite2Objects2.length = 0;

gdjs.FinaleCode.eventsList0(runtimeScene);
gdjs.FinaleCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.FinaleCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.FinaleCode.GDcoinObjects1.length = 0;
gdjs.FinaleCode.GDcoinObjects2.length = 0;
gdjs.FinaleCode.GDNewSpriteObjects1.length = 0;
gdjs.FinaleCode.GDNewSpriteObjects2.length = 0;
gdjs.FinaleCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.FinaleCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.FinaleCode.GDNewTextObjects1.length = 0;
gdjs.FinaleCode.GDNewTextObjects2.length = 0;
gdjs.FinaleCode.GDNewText2Objects1.length = 0;
gdjs.FinaleCode.GDNewText2Objects2.length = 0;
gdjs.FinaleCode.GDNewSprite2Objects1.length = 0;
gdjs.FinaleCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['FinaleCode'] = gdjs.FinaleCode;
