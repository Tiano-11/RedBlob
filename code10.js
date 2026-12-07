gdjs._50x_32Speed_32ChallengeCode = {};
gdjs._50x_32Speed_32ChallengeCode.localVariables = [];
gdjs._50x_32Speed_32ChallengeCode.idToCallbackMap = new Map();
gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewText2Objects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewText2Objects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSpriteObjects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSpriteObjects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewText3Objects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewText3Objects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects2= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1= [];
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects2= [];


gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDcoinObjects1Objects = Hashtable.newFrom({"coin": gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1});
gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1});
gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1});
gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects1});
gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1});
gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewTiledSprite2Objects1Objects = Hashtable.newFrom({"NewTiledSprite2": gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects1});
gdjs._50x_32Speed_32ChallengeCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[k] = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].returnVariable(gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[k] = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.anyKeyPressed(runtimeScene));
}
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("coin"), gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDcoinObjects1Objects, gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects1[i].getBehavior("Text").setText("Coins: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getY() > 1194 ) {
        isConditionTrue_0 = true;
        gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[k] = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].setPosition(-18,833);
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

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSprite2Objects1Objects, gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main menu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[k] = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].returnVariable(gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getVariableNumber(gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[k] = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].returnVariable(gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)).setNumber(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( !(gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor()) ) {
        isConditionTrue_0 = true;
        gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[k] = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = k;
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewSprite2Objects1Objects, gdjs._50x_32Speed_32ChallengeCode.mapOfGDgdjs_9546_959550x_959532Speed_959532ChallengeCode_9546GDNewTiledSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].setPosition(29,874);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateJumpKey();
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setMaxSpeed(500);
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

gdjs._50x_32Speed_32ChallengeCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText2Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText2Objects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSpriteObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSpriteObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText3Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText3Objects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects2.length = 0;

gdjs._50x_32Speed_32ChallengeCode.eventsList0(runtimeScene);
gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDcoinObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTextObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSpriteObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText2Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText2Objects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSpriteObjects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSpriteObjects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText3Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewText3Objects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewTiledSprite2Objects2.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects1.length = 0;
gdjs._50x_32Speed_32ChallengeCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['_50x_32Speed_32ChallengeCode'] = gdjs._50x_32Speed_32ChallengeCode;
