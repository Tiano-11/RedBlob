gdjs.ShopCode = {};
gdjs.ShopCode.localVariables = [];
gdjs.ShopCode.idToCallbackMap = new Map();
gdjs.ShopCode.GDNewTextObjects1= [];
gdjs.ShopCode.GDNewTextObjects2= [];
gdjs.ShopCode.GDNewTiledSpriteObjects1= [];
gdjs.ShopCode.GDNewTiledSpriteObjects2= [];
gdjs.ShopCode.GDNewText2Objects1= [];
gdjs.ShopCode.GDNewText2Objects2= [];
gdjs.ShopCode.GDBlueButtonObjects1= [];
gdjs.ShopCode.GDBlueButtonObjects2= [];
gdjs.ShopCode.GDNewText3Objects1= [];
gdjs.ShopCode.GDNewText3Objects2= [];
gdjs.ShopCode.GDBlueButton2Objects1= [];
gdjs.ShopCode.GDBlueButton2Objects2= [];
gdjs.ShopCode.GDNewText4Objects1= [];
gdjs.ShopCode.GDNewText4Objects2= [];
gdjs.ShopCode.GDNewSpriteObjects1= [];
gdjs.ShopCode.GDNewSpriteObjects2= [];
gdjs.ShopCode.GDYellowButtonObjects1= [];
gdjs.ShopCode.GDYellowButtonObjects2= [];
gdjs.ShopCode.GDNewSprite2Objects1= [];
gdjs.ShopCode.GDNewSprite2Objects2= [];


gdjs.ShopCode.mapOfGDgdjs_9546ShopCode_9546GDBlueButtonObjects1Objects = Hashtable.newFrom({"BlueButton": gdjs.ShopCode.GDBlueButtonObjects1});
gdjs.ShopCode.mapOfGDgdjs_9546ShopCode_9546GDBlueButton2Objects1Objects = Hashtable.newFrom({"BlueButton2": gdjs.ShopCode.GDBlueButton2Objects1});
gdjs.ShopCode.mapOfGDgdjs_9546ShopCode_9546GDYellowButtonObjects1Objects = Hashtable.newFrom({"YellowButton": gdjs.ShopCode.GDYellowButtonObjects1});
gdjs.ShopCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.ShopCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.ShopCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.ShopCode.GDNewTextObjects1[i].getBehavior("Text").setText("Coins: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.ShopCode.GDBlueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopCode.mapOfGDgdjs_9546ShopCode_9546GDBlueButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 0);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(50);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BlueButton2"), gdjs.ShopCode.GDBlueButton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopCode.mapOfGDgdjs_9546ShopCode_9546GDBlueButton2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() >= 50);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() == 0);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(50);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("YellowButton"), gdjs.ShopCode.GDYellowButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopCode.mapOfGDgdjs_9546ShopCode_9546GDYellowButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main menu", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.ShopCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.ShopCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.ShopCode.GDNewText2Objects1[i].getBehavior("Text").setText("Coins: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0))));
}
}
}

}


};

gdjs.ShopCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ShopCode.GDNewTextObjects1.length = 0;
gdjs.ShopCode.GDNewTextObjects2.length = 0;
gdjs.ShopCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.ShopCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.ShopCode.GDNewText2Objects1.length = 0;
gdjs.ShopCode.GDNewText2Objects2.length = 0;
gdjs.ShopCode.GDBlueButtonObjects1.length = 0;
gdjs.ShopCode.GDBlueButtonObjects2.length = 0;
gdjs.ShopCode.GDNewText3Objects1.length = 0;
gdjs.ShopCode.GDNewText3Objects2.length = 0;
gdjs.ShopCode.GDBlueButton2Objects1.length = 0;
gdjs.ShopCode.GDBlueButton2Objects2.length = 0;
gdjs.ShopCode.GDNewText4Objects1.length = 0;
gdjs.ShopCode.GDNewText4Objects2.length = 0;
gdjs.ShopCode.GDNewSpriteObjects1.length = 0;
gdjs.ShopCode.GDNewSpriteObjects2.length = 0;
gdjs.ShopCode.GDYellowButtonObjects1.length = 0;
gdjs.ShopCode.GDYellowButtonObjects2.length = 0;
gdjs.ShopCode.GDNewSprite2Objects1.length = 0;
gdjs.ShopCode.GDNewSprite2Objects2.length = 0;

gdjs.ShopCode.eventsList0(runtimeScene);
gdjs.ShopCode.GDNewTextObjects1.length = 0;
gdjs.ShopCode.GDNewTextObjects2.length = 0;
gdjs.ShopCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.ShopCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.ShopCode.GDNewText2Objects1.length = 0;
gdjs.ShopCode.GDNewText2Objects2.length = 0;
gdjs.ShopCode.GDBlueButtonObjects1.length = 0;
gdjs.ShopCode.GDBlueButtonObjects2.length = 0;
gdjs.ShopCode.GDNewText3Objects1.length = 0;
gdjs.ShopCode.GDNewText3Objects2.length = 0;
gdjs.ShopCode.GDBlueButton2Objects1.length = 0;
gdjs.ShopCode.GDBlueButton2Objects2.length = 0;
gdjs.ShopCode.GDNewText4Objects1.length = 0;
gdjs.ShopCode.GDNewText4Objects2.length = 0;
gdjs.ShopCode.GDNewSpriteObjects1.length = 0;
gdjs.ShopCode.GDNewSpriteObjects2.length = 0;
gdjs.ShopCode.GDYellowButtonObjects1.length = 0;
gdjs.ShopCode.GDYellowButtonObjects2.length = 0;
gdjs.ShopCode.GDNewSprite2Objects1.length = 0;
gdjs.ShopCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['ShopCode'] = gdjs.ShopCode;
