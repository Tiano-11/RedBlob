gdjs.EncoreCode = {};
gdjs.EncoreCode.localVariables = [];
gdjs.EncoreCode.idToCallbackMap = new Map();
gdjs.EncoreCode.GDcoinObjects1= [];
gdjs.EncoreCode.GDcoinObjects2= [];
gdjs.EncoreCode.GDNewTextObjects1= [];
gdjs.EncoreCode.GDNewTextObjects2= [];
gdjs.EncoreCode.GDNewSpriteObjects1= [];
gdjs.EncoreCode.GDNewSpriteObjects2= [];
gdjs.EncoreCode.GDNewText2Objects1= [];
gdjs.EncoreCode.GDNewText2Objects2= [];
gdjs.EncoreCode.GDNewTiledSpriteObjects1= [];
gdjs.EncoreCode.GDNewTiledSpriteObjects2= [];
gdjs.EncoreCode.GDNewText3Objects1= [];
gdjs.EncoreCode.GDNewText3Objects2= [];
gdjs.EncoreCode.GDNewTiledSprite2Objects1= [];
gdjs.EncoreCode.GDNewTiledSprite2Objects2= [];
gdjs.EncoreCode.GDNewSprite2Objects1= [];
gdjs.EncoreCode.GDNewSprite2Objects2= [];


gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDcoinObjects1Objects = Hashtable.newFrom({"coin": gdjs.EncoreCode.GDcoinObjects1});
gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.EncoreCode.GDNewSprite2Objects1});
gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.EncoreCode.GDNewSprite2Objects1});
gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.EncoreCode.GDNewSpriteObjects1});
gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.EncoreCode.GDNewSprite2Objects1});
gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewTiledSprite2Objects1Objects = Hashtable.newFrom({"NewTiledSprite2": gdjs.EncoreCode.GDNewTiledSprite2Objects1});
gdjs.EncoreCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EncoreCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.EncoreCode.GDNewSprite2Objects1[k] = gdjs.EncoreCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.EncoreCode.GDNewSprite2Objects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].returnVariable(gdjs.EncoreCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)).add(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EncoreCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.EncoreCode.GDNewSprite2Objects1[k] = gdjs.EncoreCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.EncoreCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.anyKeyPressed(runtimeScene));
}
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("coin"), gdjs.EncoreCode.GDcoinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDcoinObjects1Objects, gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDcoinObjects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDcoinObjects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDcoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.EncoreCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewTextObjects1[i].getBehavior("Text").setText("Coins: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EncoreCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.EncoreCode.GDNewSprite2Objects1[i].getY() > 1194 ) {
        isConditionTrue_0 = true;
        gdjs.EncoreCode.GDNewSprite2Objects1[k] = gdjs.EncoreCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.EncoreCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].setPosition(37,71);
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

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.EncoreCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSprite2Objects1Objects, gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main menu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EncoreCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.EncoreCode.GDNewSprite2Objects1[k] = gdjs.EncoreCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.EncoreCode.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].returnVariable(gdjs.EncoreCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EncoreCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.EncoreCode.GDNewSprite2Objects1[i].getVariableNumber(gdjs.EncoreCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.EncoreCode.GDNewSprite2Objects1[k] = gdjs.EncoreCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.EncoreCode.GDNewSprite2Objects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].returnVariable(gdjs.EncoreCode.GDNewSprite2Objects1[i].getVariables().getFromIndex(0)).setNumber(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EncoreCode.GDNewSprite2Objects1.length;i<l;++i) {
    if ( !(gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").isOnFloor()) ) {
        isConditionTrue_0 = true;
        gdjs.EncoreCode.GDNewSprite2Objects1[k] = gdjs.EncoreCode.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.EncoreCode.GDNewSprite2Objects1.length = k;
}
if (isConditionTrue_0) {
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite2"), gdjs.EncoreCode.GDNewTiledSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewSprite2Objects1Objects, gdjs.EncoreCode.mapOfGDgdjs_9546EncoreCode_9546GDNewTiledSprite2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.EncoreCode.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].setPosition(37,71);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").simulateJumpKey();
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setJumpSpeed(1000);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.EncoreCode.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.EncoreCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.EncoreCode.GDNewSprite2Objects1[i].getBehavior("PlatformerObject").setMaxSpeed(500);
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

gdjs.EncoreCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EncoreCode.GDcoinObjects1.length = 0;
gdjs.EncoreCode.GDcoinObjects2.length = 0;
gdjs.EncoreCode.GDNewTextObjects1.length = 0;
gdjs.EncoreCode.GDNewTextObjects2.length = 0;
gdjs.EncoreCode.GDNewSpriteObjects1.length = 0;
gdjs.EncoreCode.GDNewSpriteObjects2.length = 0;
gdjs.EncoreCode.GDNewText2Objects1.length = 0;
gdjs.EncoreCode.GDNewText2Objects2.length = 0;
gdjs.EncoreCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.EncoreCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.EncoreCode.GDNewText3Objects1.length = 0;
gdjs.EncoreCode.GDNewText3Objects2.length = 0;
gdjs.EncoreCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.EncoreCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.EncoreCode.GDNewSprite2Objects1.length = 0;
gdjs.EncoreCode.GDNewSprite2Objects2.length = 0;

gdjs.EncoreCode.eventsList0(runtimeScene);
gdjs.EncoreCode.GDcoinObjects1.length = 0;
gdjs.EncoreCode.GDcoinObjects2.length = 0;
gdjs.EncoreCode.GDNewTextObjects1.length = 0;
gdjs.EncoreCode.GDNewTextObjects2.length = 0;
gdjs.EncoreCode.GDNewSpriteObjects1.length = 0;
gdjs.EncoreCode.GDNewSpriteObjects2.length = 0;
gdjs.EncoreCode.GDNewText2Objects1.length = 0;
gdjs.EncoreCode.GDNewText2Objects2.length = 0;
gdjs.EncoreCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.EncoreCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.EncoreCode.GDNewText3Objects1.length = 0;
gdjs.EncoreCode.GDNewText3Objects2.length = 0;
gdjs.EncoreCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.EncoreCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.EncoreCode.GDNewSprite2Objects1.length = 0;
gdjs.EncoreCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['EncoreCode'] = gdjs.EncoreCode;
