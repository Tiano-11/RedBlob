gdjs.EndingCode = {};
gdjs.EndingCode.localVariables = [];
gdjs.EndingCode.idToCallbackMap = new Map();
gdjs.EndingCode.GDNewTextObjects1= [];
gdjs.EndingCode.GDNewTextObjects2= [];
gdjs.EndingCode.GDNewText2Objects1= [];
gdjs.EndingCode.GDNewText2Objects2= [];
gdjs.EndingCode.GDYellowButtonObjects1= [];
gdjs.EndingCode.GDYellowButtonObjects2= [];
gdjs.EndingCode.GDYellowButton2Objects1= [];
gdjs.EndingCode.GDYellowButton2Objects2= [];
gdjs.EndingCode.GDYellowButton3Objects1= [];
gdjs.EndingCode.GDYellowButton3Objects2= [];
gdjs.EndingCode.GDNewSprite2Objects1= [];
gdjs.EndingCode.GDNewSprite2Objects2= [];


gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDYellowButtonObjects1Objects = Hashtable.newFrom({"YellowButton": gdjs.EndingCode.GDYellowButtonObjects1});
gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDYellowButton2Objects1Objects = Hashtable.newFrom({"YellowButton2": gdjs.EndingCode.GDYellowButton2Objects1});
gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDYellowButton3Objects1Objects = Hashtable.newFrom({"YellowButton3": gdjs.EndingCode.GDYellowButton3Objects1});
gdjs.EndingCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("YellowButton"), gdjs.EndingCode.GDYellowButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDYellowButtonObjects1Objects, runtimeScene, true, false, true);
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

gdjs.copyArray(runtimeScene.getObjects("YellowButton2"), gdjs.EndingCode.GDYellowButton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDYellowButton2Objects1Objects, runtimeScene, true, false, true);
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

gdjs.copyArray(runtimeScene.getObjects("YellowButton3"), gdjs.EndingCode.GDYellowButton3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDYellowButton3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Encore", false);
}
}

}


};

gdjs.EndingCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EndingCode.GDNewTextObjects1.length = 0;
gdjs.EndingCode.GDNewTextObjects2.length = 0;
gdjs.EndingCode.GDNewText2Objects1.length = 0;
gdjs.EndingCode.GDNewText2Objects2.length = 0;
gdjs.EndingCode.GDYellowButtonObjects1.length = 0;
gdjs.EndingCode.GDYellowButtonObjects2.length = 0;
gdjs.EndingCode.GDYellowButton2Objects1.length = 0;
gdjs.EndingCode.GDYellowButton2Objects2.length = 0;
gdjs.EndingCode.GDYellowButton3Objects1.length = 0;
gdjs.EndingCode.GDYellowButton3Objects2.length = 0;
gdjs.EndingCode.GDNewSprite2Objects1.length = 0;
gdjs.EndingCode.GDNewSprite2Objects2.length = 0;

gdjs.EndingCode.eventsList0(runtimeScene);
gdjs.EndingCode.GDNewTextObjects1.length = 0;
gdjs.EndingCode.GDNewTextObjects2.length = 0;
gdjs.EndingCode.GDNewText2Objects1.length = 0;
gdjs.EndingCode.GDNewText2Objects2.length = 0;
gdjs.EndingCode.GDYellowButtonObjects1.length = 0;
gdjs.EndingCode.GDYellowButtonObjects2.length = 0;
gdjs.EndingCode.GDYellowButton2Objects1.length = 0;
gdjs.EndingCode.GDYellowButton2Objects2.length = 0;
gdjs.EndingCode.GDYellowButton3Objects1.length = 0;
gdjs.EndingCode.GDYellowButton3Objects2.length = 0;
gdjs.EndingCode.GDNewSprite2Objects1.length = 0;
gdjs.EndingCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['EndingCode'] = gdjs.EndingCode;
