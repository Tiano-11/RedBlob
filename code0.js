gdjs.Main_32menuCode = {};
gdjs.Main_32menuCode.localVariables = [];
gdjs.Main_32menuCode.idToCallbackMap = new Map();
gdjs.Main_32menuCode.GDNewTextObjects1= [];
gdjs.Main_32menuCode.GDNewTextObjects2= [];
gdjs.Main_32menuCode.GDNewTiledSpriteObjects1= [];
gdjs.Main_32menuCode.GDNewTiledSpriteObjects2= [];
gdjs.Main_32menuCode.GDNewTiledSprite2Objects1= [];
gdjs.Main_32menuCode.GDNewTiledSprite2Objects2= [];
gdjs.Main_32menuCode.GDRedButtonWithShadowObjects1= [];
gdjs.Main_32menuCode.GDRedButtonWithShadowObjects2= [];
gdjs.Main_32menuCode.GDYellowButtonObjects1= [];
gdjs.Main_32menuCode.GDYellowButtonObjects2= [];
gdjs.Main_32menuCode.GDBlueButtonObjects1= [];
gdjs.Main_32menuCode.GDBlueButtonObjects2= [];
gdjs.Main_32menuCode.GDBlueButton2Objects1= [];
gdjs.Main_32menuCode.GDBlueButton2Objects2= [];
gdjs.Main_32menuCode.GDNewSprite2Objects1= [];
gdjs.Main_32menuCode.GDNewSprite2Objects2= [];


gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDRedButtonWithShadowObjects1Objects = Hashtable.newFrom({"RedButtonWithShadow": gdjs.Main_32menuCode.GDRedButtonWithShadowObjects1});
gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDYellowButtonObjects1Objects = Hashtable.newFrom({"YellowButton": gdjs.Main_32menuCode.GDYellowButtonObjects1});
gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDBlueButtonObjects1Objects = Hashtable.newFrom({"BlueButton": gdjs.Main_32menuCode.GDBlueButtonObjects1});
gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDBlueButton2Objects1Objects = Hashtable.newFrom({"BlueButton2": gdjs.Main_32menuCode.GDBlueButton2Objects1});
gdjs.Main_32menuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("RedButtonWithShadow"), gdjs.Main_32menuCode.GDRedButtonWithShadowObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDRedButtonWithShadowObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("YellowButton"), gdjs.Main_32menuCode.GDYellowButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDYellowButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Shop", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.Main_32menuCode.GDBlueButtonObjects1);
{for(var i = 0, len = gdjs.Main_32menuCode.GDBlueButtonObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDBlueButtonObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("BlueButton2"), gdjs.Main_32menuCode.GDBlueButton2Objects1);
{for(var i = 0, len = gdjs.Main_32menuCode.GDBlueButton2Objects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDBlueButton2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.Main_32menuCode.GDBlueButtonObjects1);
{for(var i = 0, len = gdjs.Main_32menuCode.GDBlueButtonObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDBlueButtonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BlueButton2"), gdjs.Main_32menuCode.GDBlueButton2Objects1);
{for(var i = 0, len = gdjs.Main_32menuCode.GDBlueButton2Objects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDBlueButton2Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.Main_32menuCode.GDBlueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDBlueButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2x Jump Challenge", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BlueButton2"), gdjs.Main_32menuCode.GDBlueButton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Main_32menuCode.mapOfGDgdjs_9546Main_959532menuCode_9546GDBlueButton2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "2x Speed Challenge", false);
}
}

}


};

gdjs.Main_32menuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_32menuCode.GDNewTextObjects1.length = 0;
gdjs.Main_32menuCode.GDNewTextObjects2.length = 0;
gdjs.Main_32menuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Main_32menuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Main_32menuCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Main_32menuCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Main_32menuCode.GDRedButtonWithShadowObjects1.length = 0;
gdjs.Main_32menuCode.GDRedButtonWithShadowObjects2.length = 0;
gdjs.Main_32menuCode.GDYellowButtonObjects1.length = 0;
gdjs.Main_32menuCode.GDYellowButtonObjects2.length = 0;
gdjs.Main_32menuCode.GDBlueButtonObjects1.length = 0;
gdjs.Main_32menuCode.GDBlueButtonObjects2.length = 0;
gdjs.Main_32menuCode.GDBlueButton2Objects1.length = 0;
gdjs.Main_32menuCode.GDBlueButton2Objects2.length = 0;
gdjs.Main_32menuCode.GDNewSprite2Objects1.length = 0;
gdjs.Main_32menuCode.GDNewSprite2Objects2.length = 0;

gdjs.Main_32menuCode.eventsList0(runtimeScene);
gdjs.Main_32menuCode.GDNewTextObjects1.length = 0;
gdjs.Main_32menuCode.GDNewTextObjects2.length = 0;
gdjs.Main_32menuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Main_32menuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Main_32menuCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Main_32menuCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Main_32menuCode.GDRedButtonWithShadowObjects1.length = 0;
gdjs.Main_32menuCode.GDRedButtonWithShadowObjects2.length = 0;
gdjs.Main_32menuCode.GDYellowButtonObjects1.length = 0;
gdjs.Main_32menuCode.GDYellowButtonObjects2.length = 0;
gdjs.Main_32menuCode.GDBlueButtonObjects1.length = 0;
gdjs.Main_32menuCode.GDBlueButtonObjects2.length = 0;
gdjs.Main_32menuCode.GDBlueButton2Objects1.length = 0;
gdjs.Main_32menuCode.GDBlueButton2Objects2.length = 0;
gdjs.Main_32menuCode.GDNewSprite2Objects1.length = 0;
gdjs.Main_32menuCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['Main_32menuCode'] = gdjs.Main_32menuCode;
