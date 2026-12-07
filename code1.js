gdjs.pause_32menuCode = {};
gdjs.pause_32menuCode.localVariables = [];
gdjs.pause_32menuCode.idToCallbackMap = new Map();
gdjs.pause_32menuCode.GDNewTextObjects1= [];
gdjs.pause_32menuCode.GDNewTextObjects2= [];
gdjs.pause_32menuCode.GDBlueButtonObjects1= [];
gdjs.pause_32menuCode.GDBlueButtonObjects2= [];
gdjs.pause_32menuCode.GDRedButtonWithShadowObjects1= [];
gdjs.pause_32menuCode.GDRedButtonWithShadowObjects2= [];
gdjs.pause_32menuCode.GDNewTiledSpriteObjects1= [];
gdjs.pause_32menuCode.GDNewTiledSpriteObjects2= [];
gdjs.pause_32menuCode.GDNewSprite2Objects1= [];
gdjs.pause_32menuCode.GDNewSprite2Objects2= [];


gdjs.pause_32menuCode.mapOfGDgdjs_9546pause_959532menuCode_9546GDBlueButtonObjects1Objects = Hashtable.newFrom({"BlueButton": gdjs.pause_32menuCode.GDBlueButtonObjects1});
gdjs.pause_32menuCode.mapOfGDgdjs_9546pause_959532menuCode_9546GDRedButtonWithShadowObjects1Objects = Hashtable.newFrom({"RedButtonWithShadow": gdjs.pause_32menuCode.GDRedButtonWithShadowObjects1});
gdjs.pause_32menuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.pause_32menuCode.GDBlueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.pause_32menuCode.mapOfGDgdjs_9546pause_959532menuCode_9546GDBlueButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RedButtonWithShadow"), gdjs.pause_32menuCode.GDRedButtonWithShadowObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.pause_32menuCode.mapOfGDgdjs_9546pause_959532menuCode_9546GDRedButtonWithShadowObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main menu", true);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.pause_32menuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.pause_32menuCode.GDNewTextObjects1.length = 0;
gdjs.pause_32menuCode.GDNewTextObjects2.length = 0;
gdjs.pause_32menuCode.GDBlueButtonObjects1.length = 0;
gdjs.pause_32menuCode.GDBlueButtonObjects2.length = 0;
gdjs.pause_32menuCode.GDRedButtonWithShadowObjects1.length = 0;
gdjs.pause_32menuCode.GDRedButtonWithShadowObjects2.length = 0;
gdjs.pause_32menuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.pause_32menuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.pause_32menuCode.GDNewSprite2Objects1.length = 0;
gdjs.pause_32menuCode.GDNewSprite2Objects2.length = 0;

gdjs.pause_32menuCode.eventsList0(runtimeScene);
gdjs.pause_32menuCode.GDNewTextObjects1.length = 0;
gdjs.pause_32menuCode.GDNewTextObjects2.length = 0;
gdjs.pause_32menuCode.GDBlueButtonObjects1.length = 0;
gdjs.pause_32menuCode.GDBlueButtonObjects2.length = 0;
gdjs.pause_32menuCode.GDRedButtonWithShadowObjects1.length = 0;
gdjs.pause_32menuCode.GDRedButtonWithShadowObjects2.length = 0;
gdjs.pause_32menuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.pause_32menuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.pause_32menuCode.GDNewSprite2Objects1.length = 0;
gdjs.pause_32menuCode.GDNewSprite2Objects2.length = 0;


return;

}

gdjs['pause_32menuCode'] = gdjs.pause_32menuCode;
