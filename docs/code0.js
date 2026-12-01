gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.forEachIndex2 = 0;

gdjs.GameCode.forEachIndex3 = 0;

gdjs.GameCode.forEachObjects2 = [];

gdjs.GameCode.forEachObjects3 = [];

gdjs.GameCode.forEachTemporary2 = null;

gdjs.GameCode.forEachTemporary3 = null;

gdjs.GameCode.forEachTotalCount2 = 0;

gdjs.GameCode.forEachTotalCount3 = 0;

gdjs.GameCode.GDTowerObjects1= [];
gdjs.GameCode.GDTowerObjects2= [];
gdjs.GameCode.GDTowerObjects3= [];
gdjs.GameCode.GDTowerObjects4= [];
gdjs.GameCode.GDTowerObjects5= [];
gdjs.GameCode.GDTowerObjects6= [];
gdjs.GameCode.GDTurretObjects1= [];
gdjs.GameCode.GDTurretObjects2= [];
gdjs.GameCode.GDTurretObjects3= [];
gdjs.GameCode.GDTurretObjects4= [];
gdjs.GameCode.GDTurretObjects5= [];
gdjs.GameCode.GDTurretObjects6= [];
gdjs.GameCode.GDBulletObjects1= [];
gdjs.GameCode.GDBulletObjects2= [];
gdjs.GameCode.GDBulletObjects3= [];
gdjs.GameCode.GDBulletObjects4= [];
gdjs.GameCode.GDBulletObjects5= [];
gdjs.GameCode.GDBulletObjects6= [];
gdjs.GameCode.GDMuzzleFlashObjects1= [];
gdjs.GameCode.GDMuzzleFlashObjects2= [];
gdjs.GameCode.GDMuzzleFlashObjects3= [];
gdjs.GameCode.GDMuzzleFlashObjects4= [];
gdjs.GameCode.GDMuzzleFlashObjects5= [];
gdjs.GameCode.GDMuzzleFlashObjects6= [];
gdjs.GameCode.GDCellObjects1= [];
gdjs.GameCode.GDCellObjects2= [];
gdjs.GameCode.GDCellObjects3= [];
gdjs.GameCode.GDCellObjects4= [];
gdjs.GameCode.GDCellObjects5= [];
gdjs.GameCode.GDCellObjects6= [];
gdjs.GameCode.GDCrackObjects1= [];
gdjs.GameCode.GDCrackObjects2= [];
gdjs.GameCode.GDCrackObjects3= [];
gdjs.GameCode.GDCrackObjects4= [];
gdjs.GameCode.GDCrackObjects5= [];
gdjs.GameCode.GDCrackObjects6= [];
gdjs.GameCode.GDRamObjects1= [];
gdjs.GameCode.GDRamObjects2= [];
gdjs.GameCode.GDRamObjects3= [];
gdjs.GameCode.GDRamObjects4= [];
gdjs.GameCode.GDRamObjects5= [];
gdjs.GameCode.GDRamObjects6= [];
gdjs.GameCode.GDXPBackObjects1= [];
gdjs.GameCode.GDXPBackObjects2= [];
gdjs.GameCode.GDXPBackObjects3= [];
gdjs.GameCode.GDXPBackObjects4= [];
gdjs.GameCode.GDXPBackObjects5= [];
gdjs.GameCode.GDXPBackObjects6= [];
gdjs.GameCode.GDXPFillObjects1= [];
gdjs.GameCode.GDXPFillObjects2= [];
gdjs.GameCode.GDXPFillObjects3= [];
gdjs.GameCode.GDXPFillObjects4= [];
gdjs.GameCode.GDXPFillObjects5= [];
gdjs.GameCode.GDXPFillObjects6= [];
gdjs.GameCode.GDLevelTextObjects1= [];
gdjs.GameCode.GDLevelTextObjects2= [];
gdjs.GameCode.GDLevelTextObjects3= [];
gdjs.GameCode.GDLevelTextObjects4= [];
gdjs.GameCode.GDLevelTextObjects5= [];
gdjs.GameCode.GDLevelTextObjects6= [];
gdjs.GameCode.GDLevelPanelObjects1= [];
gdjs.GameCode.GDLevelPanelObjects2= [];
gdjs.GameCode.GDLevelPanelObjects3= [];
gdjs.GameCode.GDLevelPanelObjects4= [];
gdjs.GameCode.GDLevelPanelObjects5= [];
gdjs.GameCode.GDLevelPanelObjects6= [];
gdjs.GameCode.GDLevelTitleObjects1= [];
gdjs.GameCode.GDLevelTitleObjects2= [];
gdjs.GameCode.GDLevelTitleObjects3= [];
gdjs.GameCode.GDLevelTitleObjects4= [];
gdjs.GameCode.GDLevelTitleObjects5= [];
gdjs.GameCode.GDLevelTitleObjects6= [];
gdjs.GameCode.GDPerkCardObjects1= [];
gdjs.GameCode.GDPerkCardObjects2= [];
gdjs.GameCode.GDPerkCardObjects3= [];
gdjs.GameCode.GDPerkCardObjects4= [];
gdjs.GameCode.GDPerkCardObjects5= [];
gdjs.GameCode.GDPerkCardObjects6= [];
gdjs.GameCode.GDPerkNameObjects1= [];
gdjs.GameCode.GDPerkNameObjects2= [];
gdjs.GameCode.GDPerkNameObjects3= [];
gdjs.GameCode.GDPerkNameObjects4= [];
gdjs.GameCode.GDPerkNameObjects5= [];
gdjs.GameCode.GDPerkNameObjects6= [];
gdjs.GameCode.GDPerkDescObjects1= [];
gdjs.GameCode.GDPerkDescObjects2= [];
gdjs.GameCode.GDPerkDescObjects3= [];
gdjs.GameCode.GDPerkDescObjects4= [];
gdjs.GameCode.GDPerkDescObjects5= [];
gdjs.GameCode.GDPerkDescObjects6= [];
gdjs.GameCode.GDSwapTextObjects1= [];
gdjs.GameCode.GDSwapTextObjects2= [];
gdjs.GameCode.GDSwapTextObjects3= [];
gdjs.GameCode.GDSwapTextObjects4= [];
gdjs.GameCode.GDSwapTextObjects5= [];
gdjs.GameCode.GDSwapTextObjects6= [];
gdjs.GameCode.GDSkipButtonObjects1= [];
gdjs.GameCode.GDSkipButtonObjects2= [];
gdjs.GameCode.GDSkipButtonObjects3= [];
gdjs.GameCode.GDSkipButtonObjects4= [];
gdjs.GameCode.GDSkipButtonObjects5= [];
gdjs.GameCode.GDSkipButtonObjects6= [];
gdjs.GameCode.GDSkipTextObjects1= [];
gdjs.GameCode.GDSkipTextObjects2= [];
gdjs.GameCode.GDSkipTextObjects3= [];
gdjs.GameCode.GDSkipTextObjects4= [];
gdjs.GameCode.GDSkipTextObjects5= [];
gdjs.GameCode.GDSkipTextObjects6= [];
gdjs.GameCode.GDRegrowthObjects1= [];
gdjs.GameCode.GDRegrowthObjects2= [];
gdjs.GameCode.GDRegrowthObjects3= [];
gdjs.GameCode.GDRegrowthObjects4= [];
gdjs.GameCode.GDRegrowthObjects5= [];
gdjs.GameCode.GDRegrowthObjects6= [];
gdjs.GameCode.GDRegionBannerObjects1= [];
gdjs.GameCode.GDRegionBannerObjects2= [];
gdjs.GameCode.GDRegionBannerObjects3= [];
gdjs.GameCode.GDRegionBannerObjects4= [];
gdjs.GameCode.GDRegionBannerObjects5= [];
gdjs.GameCode.GDRegionBannerObjects6= [];
gdjs.GameCode.GDRocketObjects1= [];
gdjs.GameCode.GDRocketObjects2= [];
gdjs.GameCode.GDRocketObjects3= [];
gdjs.GameCode.GDRocketObjects4= [];
gdjs.GameCode.GDRocketObjects5= [];
gdjs.GameCode.GDRocketObjects6= [];
gdjs.GameCode.GDBlastObjects1= [];
gdjs.GameCode.GDBlastObjects2= [];
gdjs.GameCode.GDBlastObjects3= [];
gdjs.GameCode.GDBlastObjects4= [];
gdjs.GameCode.GDBlastObjects5= [];
gdjs.GameCode.GDBlastObjects6= [];
gdjs.GameCode.GDLaserBeamObjects1= [];
gdjs.GameCode.GDLaserBeamObjects2= [];
gdjs.GameCode.GDLaserBeamObjects3= [];
gdjs.GameCode.GDLaserBeamObjects4= [];
gdjs.GameCode.GDLaserBeamObjects5= [];
gdjs.GameCode.GDLaserBeamObjects6= [];
gdjs.GameCode.GDPowerButtonObjects1= [];
gdjs.GameCode.GDPowerButtonObjects2= [];
gdjs.GameCode.GDPowerButtonObjects3= [];
gdjs.GameCode.GDPowerButtonObjects4= [];
gdjs.GameCode.GDPowerButtonObjects5= [];
gdjs.GameCode.GDPowerButtonObjects6= [];
gdjs.GameCode.GDPowerShadeObjects1= [];
gdjs.GameCode.GDPowerShadeObjects2= [];
gdjs.GameCode.GDPowerShadeObjects3= [];
gdjs.GameCode.GDPowerShadeObjects4= [];
gdjs.GameCode.GDPowerShadeObjects5= [];
gdjs.GameCode.GDPowerShadeObjects6= [];
gdjs.GameCode.GDGemObjects1= [];
gdjs.GameCode.GDGemObjects2= [];
gdjs.GameCode.GDGemObjects3= [];
gdjs.GameCode.GDGemObjects4= [];
gdjs.GameCode.GDGemObjects5= [];
gdjs.GameCode.GDGemObjects6= [];
gdjs.GameCode.GDGemMarkObjects1= [];
gdjs.GameCode.GDGemMarkObjects2= [];
gdjs.GameCode.GDGemMarkObjects3= [];
gdjs.GameCode.GDGemMarkObjects4= [];
gdjs.GameCode.GDGemMarkObjects5= [];
gdjs.GameCode.GDGemMarkObjects6= [];
gdjs.GameCode.GDGemPopupObjects1= [];
gdjs.GameCode.GDGemPopupObjects2= [];
gdjs.GameCode.GDGemPopupObjects3= [];
gdjs.GameCode.GDGemPopupObjects4= [];
gdjs.GameCode.GDGemPopupObjects5= [];
gdjs.GameCode.GDGemPopupObjects6= [];
gdjs.GameCode.GDDebrisObjects1= [];
gdjs.GameCode.GDDebrisObjects2= [];
gdjs.GameCode.GDDebrisObjects3= [];
gdjs.GameCode.GDDebrisObjects4= [];
gdjs.GameCode.GDDebrisObjects5= [];
gdjs.GameCode.GDDebrisObjects6= [];
gdjs.GameCode.GDSparkObjects1= [];
gdjs.GameCode.GDSparkObjects2= [];
gdjs.GameCode.GDSparkObjects3= [];
gdjs.GameCode.GDSparkObjects4= [];
gdjs.GameCode.GDSparkObjects5= [];
gdjs.GameCode.GDSparkObjects6= [];
gdjs.GameCode.GDCrosshairObjects1= [];
gdjs.GameCode.GDCrosshairObjects2= [];
gdjs.GameCode.GDCrosshairObjects3= [];
gdjs.GameCode.GDCrosshairObjects4= [];
gdjs.GameCode.GDCrosshairObjects5= [];
gdjs.GameCode.GDCrosshairObjects6= [];
gdjs.GameCode.GDCloudObjects1= [];
gdjs.GameCode.GDCloudObjects2= [];
gdjs.GameCode.GDCloudObjects3= [];
gdjs.GameCode.GDCloudObjects4= [];
gdjs.GameCode.GDCloudObjects5= [];
gdjs.GameCode.GDCloudObjects6= [];
gdjs.GameCode.GDGroundObjects1= [];
gdjs.GameCode.GDGroundObjects2= [];
gdjs.GameCode.GDGroundObjects3= [];
gdjs.GameCode.GDGroundObjects4= [];
gdjs.GameCode.GDGroundObjects5= [];
gdjs.GameCode.GDGroundObjects6= [];
gdjs.GameCode.GDHillsObjects1= [];
gdjs.GameCode.GDHillsObjects2= [];
gdjs.GameCode.GDHillsObjects3= [];
gdjs.GameCode.GDHillsObjects4= [];
gdjs.GameCode.GDHillsObjects5= [];
gdjs.GameCode.GDHillsObjects6= [];
gdjs.GameCode.GDSkyObjects1= [];
gdjs.GameCode.GDSkyObjects2= [];
gdjs.GameCode.GDSkyObjects3= [];
gdjs.GameCode.GDSkyObjects4= [];
gdjs.GameCode.GDSkyObjects5= [];
gdjs.GameCode.GDSkyObjects6= [];
gdjs.GameCode.GDDistanceTextObjects1= [];
gdjs.GameCode.GDDistanceTextObjects2= [];
gdjs.GameCode.GDDistanceTextObjects3= [];
gdjs.GameCode.GDDistanceTextObjects4= [];
gdjs.GameCode.GDDistanceTextObjects5= [];
gdjs.GameCode.GDDistanceTextObjects6= [];
gdjs.GameCode.GDBestTextObjects1= [];
gdjs.GameCode.GDBestTextObjects2= [];
gdjs.GameCode.GDBestTextObjects3= [];
gdjs.GameCode.GDBestTextObjects4= [];
gdjs.GameCode.GDBestTextObjects5= [];
gdjs.GameCode.GDBestTextObjects6= [];
gdjs.GameCode.GDGasTextObjects1= [];
gdjs.GameCode.GDGasTextObjects2= [];
gdjs.GameCode.GDGasTextObjects3= [];
gdjs.GameCode.GDGasTextObjects4= [];
gdjs.GameCode.GDGasTextObjects5= [];
gdjs.GameCode.GDGasTextObjects6= [];
gdjs.GameCode.GDGemTextObjects1= [];
gdjs.GameCode.GDGemTextObjects2= [];
gdjs.GameCode.GDGemTextObjects3= [];
gdjs.GameCode.GDGemTextObjects4= [];
gdjs.GameCode.GDGemTextObjects5= [];
gdjs.GameCode.GDGemTextObjects6= [];
gdjs.GameCode.GDGemsResultTextObjects1= [];
gdjs.GameCode.GDGemsResultTextObjects2= [];
gdjs.GameCode.GDGemsResultTextObjects3= [];
gdjs.GameCode.GDGemsResultTextObjects4= [];
gdjs.GameCode.GDGemsResultTextObjects5= [];
gdjs.GameCode.GDGemsResultTextObjects6= [];
gdjs.GameCode.GDOffsetButtonObjects1= [];
gdjs.GameCode.GDOffsetButtonObjects2= [];
gdjs.GameCode.GDOffsetButtonObjects3= [];
gdjs.GameCode.GDOffsetButtonObjects4= [];
gdjs.GameCode.GDOffsetButtonObjects5= [];
gdjs.GameCode.GDOffsetButtonObjects6= [];
gdjs.GameCode.GDOffsetTextObjects1= [];
gdjs.GameCode.GDOffsetTextObjects2= [];
gdjs.GameCode.GDOffsetTextObjects3= [];
gdjs.GameCode.GDOffsetTextObjects4= [];
gdjs.GameCode.GDOffsetTextObjects5= [];
gdjs.GameCode.GDOffsetTextObjects6= [];
gdjs.GameCode.GDHintTextObjects1= [];
gdjs.GameCode.GDHintTextObjects2= [];
gdjs.GameCode.GDHintTextObjects3= [];
gdjs.GameCode.GDHintTextObjects4= [];
gdjs.GameCode.GDHintTextObjects5= [];
gdjs.GameCode.GDHintTextObjects6= [];
gdjs.GameCode.GDWarningEdgeObjects1= [];
gdjs.GameCode.GDWarningEdgeObjects2= [];
gdjs.GameCode.GDWarningEdgeObjects3= [];
gdjs.GameCode.GDWarningEdgeObjects4= [];
gdjs.GameCode.GDWarningEdgeObjects5= [];
gdjs.GameCode.GDWarningEdgeObjects6= [];
gdjs.GameCode.GDPanelObjects1= [];
gdjs.GameCode.GDPanelObjects2= [];
gdjs.GameCode.GDPanelObjects3= [];
gdjs.GameCode.GDPanelObjects4= [];
gdjs.GameCode.GDPanelObjects5= [];
gdjs.GameCode.GDPanelObjects6= [];
gdjs.GameCode.GDGameOverTitleObjects1= [];
gdjs.GameCode.GDGameOverTitleObjects2= [];
gdjs.GameCode.GDGameOverTitleObjects3= [];
gdjs.GameCode.GDGameOverTitleObjects4= [];
gdjs.GameCode.GDGameOverTitleObjects5= [];
gdjs.GameCode.GDGameOverTitleObjects6= [];
gdjs.GameCode.GDResultTextObjects1= [];
gdjs.GameCode.GDResultTextObjects2= [];
gdjs.GameCode.GDResultTextObjects3= [];
gdjs.GameCode.GDResultTextObjects4= [];
gdjs.GameCode.GDResultTextObjects5= [];
gdjs.GameCode.GDResultTextObjects6= [];
gdjs.GameCode.GDBestResultTextObjects1= [];
gdjs.GameCode.GDBestResultTextObjects2= [];
gdjs.GameCode.GDBestResultTextObjects3= [];
gdjs.GameCode.GDBestResultTextObjects4= [];
gdjs.GameCode.GDBestResultTextObjects5= [];
gdjs.GameCode.GDBestResultTextObjects6= [];
gdjs.GameCode.GDRestartButtonObjects1= [];
gdjs.GameCode.GDRestartButtonObjects2= [];
gdjs.GameCode.GDRestartButtonObjects3= [];
gdjs.GameCode.GDRestartButtonObjects4= [];
gdjs.GameCode.GDRestartButtonObjects5= [];
gdjs.GameCode.GDRestartButtonObjects6= [];
gdjs.GameCode.GDRestartTextObjects1= [];
gdjs.GameCode.GDRestartTextObjects2= [];
gdjs.GameCode.GDRestartTextObjects3= [];
gdjs.GameCode.GDRestartTextObjects4= [];
gdjs.GameCode.GDRestartTextObjects5= [];
gdjs.GameCode.GDRestartTextObjects6= [];


gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("SaveProgress")) == 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.clearJSONFile("TowerRush");
}
}

}


};gdjs.GameCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("TowerRush", "Best");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("TowerRush", "Best", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(59));
}
}

}


};gdjs.GameCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BestResultText"), gdjs.GameCode.GDBestResultTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("GameOverTitle"), gdjs.GameCode.GDGameOverTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("GemsResultText"), gdjs.GameCode.GDGemsResultTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("MuzzleFlash"), gdjs.GameCode.GDMuzzleFlashObjects1);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.GameCode.GDPanelObjects1);
gdjs.copyArray(runtimeScene.getObjects("RestartButton"), gdjs.GameCode.GDRestartButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("RestartText"), gdjs.GameCode.GDRestartTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResultText"), gdjs.GameCode.GDResultTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(55).setString("Run");
}
{runtimeScene.getScene().getVariables().getFromIndex(57).setNumber((( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(58).setNumber(0);
}
{for(var i = 0, len = gdjs.GameCode.GDPanelObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPanelObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDGameOverTitleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverTitleObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDResultTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDResultTextObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDBestResultTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBestResultTextObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDGemsResultTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemsResultTextObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDRestartButtonObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRestartButtonObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDRestartTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRestartTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects1[i].hide();
}
}

{ //Subevents
gdjs.GameCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(56).setNumber(Math.min(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("MaxFrameTime"))));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(56).setNumber(0);
}
}

}


};gdjs.GameCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (((( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(57))) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58)));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDTowerObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(58).setNumber(((( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(57))) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
}

}


};gdjs.GameCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.floor(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58))) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(59)));
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDBestResultTextObjects2, gdjs.GameCode.GDBestResultTextObjects3);

{runtimeScene.getScene().getVariables().getFromIndex(59).setNumber(Math.floor(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58))));
}
{gdjs.evtTools.storage.writeNumberInJSONFile("TowerRush", "Best", gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(59)));
}
{for(var i = 0, len = gdjs.GameCode.GDBestResultTextObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDBestResultTextObjects3[i].getBehavior("Text").setText("NEW BEST!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.floor(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58))) <= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(59)));
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBestResultTextObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDBestResultTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBestResultTextObjects2[i].getBehavior("Text").setText("BEST  " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(59))) + " m");
}
}
}

}


};gdjs.GameCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Dying");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BestResultText"), gdjs.GameCode.GDBestResultTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("Crosshair"), gdjs.GameCode.GDCrosshairObjects2);
gdjs.copyArray(runtimeScene.getObjects("GameOverTitle"), gdjs.GameCode.GDGameOverTitleObjects2);
gdjs.copyArray(runtimeScene.getObjects("GemsResultText"), gdjs.GameCode.GDGemsResultTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("MuzzleFlash"), gdjs.GameCode.GDMuzzleFlashObjects2);
gdjs.copyArray(runtimeScene.getObjects("Panel"), gdjs.GameCode.GDPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("RestartButton"), gdjs.GameCode.GDRestartButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("RestartText"), gdjs.GameCode.GDRestartTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResultText"), gdjs.GameCode.GDResultTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(55).setString("Over");
}
{runtimeScene.getScene().getVariables().getFromIndex(60).setNumber(0);
}
{for(var i = 0, len = gdjs.GameCode.GDPanelObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPanelObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDGameOverTitleObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverTitleObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDResultTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDResultTextObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDBestResultTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBestResultTextObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDGemsResultTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGemsResultTextObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDRestartButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRestartButtonObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDRestartTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRestartTextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDCrosshairObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCrosshairObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDTowerObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDTowerObjects2[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.GameCode.GDResultTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDResultTextObjects2[i].getBehavior("Text").setText("DISTANCE  " + gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58)))) + " m");
}
}

{ //Subevents
gdjs.GameCode.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(60).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRestartButtonObjects2Objects = Hashtable.newFrom({"RestartButton": gdjs.GameCode.GDRestartButtonObjects2});
gdjs.GameCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("RestartButton"), gdjs.GameCode.GDRestartButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(60).getAsNumber() > 0.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRestartButtonObjects2Objects, runtimeScene, true, false);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(60).getAsNumber() > 0.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "r");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(60).getAsNumber() > 0.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


};gdjs.GameCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("RegionBanner"), gdjs.GameCode.GDRegionBannerObjects1);
{for(var i = 0, len = gdjs.GameCode.GDRegionBannerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRegionBannerObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(8).getChild(0).getChild("Name")));
}
}
}

}


};gdjs.GameCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("StartActives")) == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() < 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() < 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() < 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() < 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() < 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() < 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() < 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() < 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() < 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() < 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() < 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber() < 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() < 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(20).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(24).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(25).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(43).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(26).getAsNumber() < 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(44).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(45).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == -1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(40).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(43)));
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(44).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(45).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == -1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(40)) != gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(43)));
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(41).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(43)));
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(44).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(45).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == -1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(40)) != gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(43)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(41)) != gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(43)));
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(42).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(43)));
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList11 = function(runtimeScene) {

{


const repeatCount4 = 80;
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(43).setNumber(gdjs.random(26));
}
{runtimeScene.getScene().getVariables().getFromIndex(44).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(45).setNumber(0);
}

{ //Subevents: 
gdjs.GameCode.eventsList10(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() < 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
}

}


};gdjs.GameCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(34)) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(36)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(35)) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("LevelCap")));
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelTitle"), gdjs.GameCode.GDLevelTitleObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(35).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(34).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(36)));
}
{runtimeScene.getScene().getVariables().getFromIndex(36).setNumber(Math.round(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("XPBase")) * Math.pow(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("XPGrowth")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(35)) - 1)));
}
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(38).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(39).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(40).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(41).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(42).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(0);
}
{for(var i = 0, len = gdjs.GameCode.GDLevelTitleObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLevelTitleObjects2[i].getBehavior("Text").setText("LEVEL " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(35))) + "!   CHOOSE ONE");
}
}

{ //Subevents
gdjs.GameCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(38).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


};gdjs.GameCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList14 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList15 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKETS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList16 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList17 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(7)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList18 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList19 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(8)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList20 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList21 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GAS BLOWER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(9)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList22 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList23 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCKWAVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(10)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList24 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList25 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList26 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList27 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKETS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList28 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList29 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(7)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList30 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList31 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(8)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList32 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList33 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GAS BLOWER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(9)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList34 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList35 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCKWAVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(10)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList36 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList37 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(5)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList38 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList39 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKETS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(6)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList40 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList41 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(7)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList42 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList43 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(8)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList44 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList45 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GAS BLOWER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(9)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList46 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList47 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCKWAVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(10)) + 1));
}
}
}

}


};gdjs.GameCode.eventsList48 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("recharges faster");
}
}
}

}


};gdjs.GameCode.eventsList49 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GUN DAMAGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("more damage per shot: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))))) + " > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 1))) + "");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("FIRE RATE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("more shots per second: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))))) + " shots/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 1))) + " shots/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ACCURACY   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("less bullet spread: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))))) + " deg > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 1))) + " deg");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("TRACK SPEED   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("drive faster: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))))) + " px/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 1))) + " px/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GEM MAGNET   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("pull gems from further away: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("plough crushes low pieces as you drive");
}
}

{ //Subevents
gdjs.GameCode.eventsList14(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKETS   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList15(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("a salvo of exploding rockets");
}
}

{ //Subevents
gdjs.GameCode.eventsList16(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList17(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("a beam that cuts through anything");
}
}

{ //Subevents
gdjs.GameCode.eventsList18(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList19(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("double fire rate, +1 damage for a while");
}
}

{ //Subevents
gdjs.GameCode.eventsList20(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GAS BLOWER   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList21(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("shove the gas cloud back");
}
}

{ //Subevents
gdjs.GameCode.eventsList22(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCKWAVE   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList23(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("blast everything just ahead of you");
}
}

{ //Subevents
gdjs.GameCode.eventsList24(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM SIZE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the plough covers more of the tower: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM DURATION   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the plough stays out longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM DAMAGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("crushes tougher pieces faster: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13))))) + "/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)) + 1))) + "/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("MORE ROCKETS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("rockets per salvo: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15))))) + " > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)) + 1))) + "");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("BIGGER BLASTS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("rocket blast radius: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKET RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER DURATION   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the beam lasts longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("WIDER LASER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the beam cuts a wider path: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LONGER OVERDRIVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("overdrive lasts longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("STRONGER BLOWER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("pushes the gas further back: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23))))) + " m > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)) + 1))) + " m");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("BLOWER RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("WIDER SHOCKWAVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("shockwave radius: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCK RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(40).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GUN DAMAGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("more damage per shot: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))))) + " > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 1))) + "");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("FIRE RATE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("more shots per second: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))))) + " shots/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 1))) + " shots/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ACCURACY   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("less bullet spread: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))))) + " deg > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 1))) + " deg");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("TRACK SPEED   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("drive faster: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))))) + " px/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 1))) + " px/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GEM MAGNET   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("pull gems from further away: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList25(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("plough crushes low pieces as you drive");
}
}

{ //Subevents
gdjs.GameCode.eventsList26(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKETS   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList27(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("a salvo of exploding rockets");
}
}

{ //Subevents
gdjs.GameCode.eventsList28(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList29(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("a beam that cuts through anything");
}
}

{ //Subevents
gdjs.GameCode.eventsList30(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList31(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("double fire rate, +1 damage for a while");
}
}

{ //Subevents
gdjs.GameCode.eventsList32(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GAS BLOWER   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList33(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("shove the gas cloud back");
}
}

{ //Subevents
gdjs.GameCode.eventsList34(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCKWAVE   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList35(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("blast everything just ahead of you");
}
}

{ //Subevents
gdjs.GameCode.eventsList36(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM SIZE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the plough covers more of the tower: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM DURATION   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the plough stays out longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM DAMAGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("crushes tougher pieces faster: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13))))) + "/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)) + 1))) + "/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("MORE ROCKETS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("rockets per salvo: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15))))) + " > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)) + 1))) + "");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("BIGGER BLASTS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("rocket blast radius: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKET RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER DURATION   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the beam lasts longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("WIDER LASER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the beam cuts a wider path: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LONGER OVERDRIVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("overdrive lasts longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("STRONGER BLOWER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("pushes the gas further back: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23))))) + " m > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)) + 1))) + " m");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("BLOWER RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("WIDER SHOCKWAVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("shockwave radius: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCK RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(41).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide();
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GUN DAMAGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("more damage per shot: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))))) + " > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)) + 1))) + "");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("FIRE RATE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("more shots per second: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))))) + " shots/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)) + 1))) + " shots/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ACCURACY   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("less bullet spread: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))))) + " deg > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)) + 1))) + " deg");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("TRACK SPEED   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("drive faster: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))))) + " px/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) + 1))) + " px/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GEM MAGNET   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("pull gems from further away: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList37(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("plough crushes low pieces as you drive");
}
}

{ //Subevents
gdjs.GameCode.eventsList38(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKETS   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList39(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("a salvo of exploding rockets");
}
}

{ //Subevents
gdjs.GameCode.eventsList40(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList41(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("a beam that cuts through anything");
}
}

{ //Subevents
gdjs.GameCode.eventsList42(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList43(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("double fire rate, +1 damage for a while");
}
}

{ //Subevents
gdjs.GameCode.eventsList44(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("GAS BLOWER   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList45(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("shove the gas cloud back");
}
}

{ //Subevents
gdjs.GameCode.eventsList46(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCKWAVE   " + "NEW ACTIVE");
}
}

{ //Subevents
gdjs.GameCode.eventsList47(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("blast everything just ahead of you");
}
}

{ //Subevents
gdjs.GameCode.eventsList48(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM SIZE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the plough covers more of the tower: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM DURATION   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the plough stays out longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM DAMAGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("crushes tougher pieces faster: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13))))) + "/s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)) + 1))) + "/s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("RAM RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("MORE ROCKETS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("rockets per salvo: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15))))) + " > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)) + 1))) + "");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("BIGGER BLASTS   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("rocket blast radius: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("ROCKET RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER DURATION   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the beam lasts longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("WIDER LASER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("the beam cuts a wider path: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LASER RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("LONGER OVERDRIVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("overdrive lasts longer: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("OVERDRIVE RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("STRONGER BLOWER   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("pushes the gas further back: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23))))) + " m > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)) + 1))) + " m");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 23);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("BLOWER RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)) + 1))) + " s");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("WIDER SHOCKWAVE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("shockwave radius: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25))))) + " px > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)) + 1))) + " px");
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkCardObjects2, gdjs.GameCode.GDPerkCardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 25);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkNameObjects2, gdjs.GameCode.GDPerkNameObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkNameObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkNameObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkNameObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkNameObjects3[k] = gdjs.GameCode.GDPerkNameObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkNameObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkNameObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects3[i].getBehavior("Text").setText("SHOCK RECHARGE   LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)) + 1));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDPerkDescObjects2, gdjs.GameCode.GDPerkDescObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkDescObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkDescObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkDescObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkDescObjects3[k] = gdjs.GameCode.GDPerkDescObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkDescObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkDescObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects3[i].getBehavior("Text").setText("ready again sooner: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26))))) + " s > " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)) + 1))) + " s");
}
}
}

}


{

/* Reuse gdjs.GameCode.GDPerkCardObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(42).getAsNumber() == 26);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects2[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects2[k] = gdjs.GameCode.GDPerkCardObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPerkCardObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects2[i].hide(false);
}
}
}

}


};gdjs.GameCode.eventsList50 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelPanel"), gdjs.GameCode.GDLevelPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelTitle"), gdjs.GameCode.GDLevelTitleObjects2);
gdjs.copyArray(runtimeScene.getObjects("PerkCard"), gdjs.GameCode.GDPerkCardObjects2);
gdjs.copyArray(runtimeScene.getObjects("PerkDesc"), gdjs.GameCode.GDPerkDescObjects2);
gdjs.copyArray(runtimeScene.getObjects("PerkName"), gdjs.GameCode.GDPerkNameObjects2);
{for(var i = 0, len = gdjs.GameCode.GDLevelPanelObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLevelPanelObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDLevelTitleObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLevelTitleObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.GameCode.eventsList49(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelPanel"), gdjs.GameCode.GDLevelPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelTitle"), gdjs.GameCode.GDLevelTitleObjects2);
gdjs.copyArray(runtimeScene.getObjects("PerkCard"), gdjs.GameCode.GDPerkCardObjects2);
gdjs.copyArray(runtimeScene.getObjects("PerkDesc"), gdjs.GameCode.GDPerkDescObjects2);
gdjs.copyArray(runtimeScene.getObjects("PerkName"), gdjs.GameCode.GDPerkNameObjects2);
gdjs.copyArray(runtimeScene.getObjects("SkipButton"), gdjs.GameCode.GDSkipButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("SkipText"), gdjs.GameCode.GDSkipTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("SwapText"), gdjs.GameCode.GDSwapTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDLevelPanelObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLevelPanelObjects2[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDLevelTitleObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLevelTitleObjects2[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects2[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects2[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSwapTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDSwapTextObjects2[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDSkipButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDSkipButtonObjects2[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDSkipTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDSkipTextObjects2[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelPanel"), gdjs.GameCode.GDLevelPanelObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelTitle"), gdjs.GameCode.GDLevelTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("PerkCard"), gdjs.GameCode.GDPerkCardObjects1);
gdjs.copyArray(runtimeScene.getObjects("PerkDesc"), gdjs.GameCode.GDPerkDescObjects1);
gdjs.copyArray(runtimeScene.getObjects("PerkName"), gdjs.GameCode.GDPerkNameObjects1);
gdjs.copyArray(runtimeScene.getObjects("SkipButton"), gdjs.GameCode.GDSkipButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("SkipText"), gdjs.GameCode.GDSkipTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("SwapText"), gdjs.GameCode.GDSwapTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDLevelPanelObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDLevelPanelObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDLevelTitleObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDLevelTitleObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDPerkCardObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPerkCardObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDPerkNameObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPerkNameObjects1[i].hide();
}
for(var i = 0, len = gdjs.GameCode.GDPerkDescObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPerkDescObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSwapTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSwapTextObjects1[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDSkipButtonObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSkipButtonObjects1[i].hide(false);
}
for(var i = 0, len = gdjs.GameCode.GDSkipTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSkipTextObjects1[i].hide(false);
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPerkCardObjects3Objects = Hashtable.newFrom({"PerkCard": gdjs.GameCode.GDPerkCardObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPerkCardObjects3Objects = Hashtable.newFrom({"PerkCard": gdjs.GameCode.GDPerkCardObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPerkCardObjects3Objects = Hashtable.newFrom({"PerkCard": gdjs.GameCode.GDPerkCardObjects3});
gdjs.GameCode.eventsList51 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PerkCard"), gdjs.GameCode.GDPerkCardObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPerkCardObjects3Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(40)));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(40)));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PerkCard"), gdjs.GameCode.GDPerkCardObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPerkCardObjects3Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(41)));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(41)));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PerkCard"), gdjs.GameCode.GDPerkCardObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPerkCardObjects3Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPerkCardObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDPerkCardObjects3[i].getVariableNumber(gdjs.GameCode.GDPerkCardObjects3[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPerkCardObjects3[k] = gdjs.GameCode.GDPerkCardObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDPerkCardObjects3.length = k;
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(42)));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(42)));
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(0);
}
}

}


};gdjs.GameCode.eventsList52 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList53 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList54 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList55 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList56 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList57 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() >= 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList58 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 5);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList52(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 6);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList53(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 7);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList54(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 8);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList55(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 9);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList56(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 10);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList57(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 11);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(11).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 12);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 13);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 14);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 15);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(15).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 16);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 17);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 18);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(18).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 19);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 20);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(20).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 21);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(21).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 22);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(22).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 23);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(23).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 24);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(24).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 25);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(25).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() == 26);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(26).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(47).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(46).setNumber(-1);
}
}

}


};gdjs.GameCode.eventsList59 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(38).getAsNumber() > 0.4);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList51(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(47).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(46).getAsNumber() >= 0);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList58(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList60 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 6);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(49).add(1);
}
}

}


};gdjs.GameCode.eventsList61 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(48)));
}

{ //Subevents
gdjs.GameCode.eventsList60(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList62 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 6);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(49).add(1);
}
}

}


};gdjs.GameCode.eventsList63 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(48)));
}

{ //Subevents
gdjs.GameCode.eventsList62(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList64 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() == 6);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(49).add(1);
}
}

}


};gdjs.GameCode.eventsList65 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(48)));
}

{ //Subevents
gdjs.GameCode.eventsList64(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSkipButtonObjects1Objects = Hashtable.newFrom({"SkipButton": gdjs.GameCode.GDSkipButtonObjects1});
gdjs.GameCode.eventsList66 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList61(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList63(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList65(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SkipButton"), gdjs.GameCode.GDSkipButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSkipButtonObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(48).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
}

}


};gdjs.GameCode.eventsList67 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(48).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(38).getAsNumber() > 0.4);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList66(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList68 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LevelText"), gdjs.GameCode.GDLevelTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("XPFill"), gdjs.GameCode.GDXPFillObjects2);
{for(var i = 0, len = gdjs.GameCode.GDXPFillObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDXPFillObjects2[i].getBehavior("Resizable").setWidth(Math.max(1, 504 * Math.min(1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(34)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(36)))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDLevelTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLevelTextObjects2[i].getBehavior("Text").setText("LV " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(35))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(35)) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("LevelCap")));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelText"), gdjs.GameCode.GDLevelTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("XPFill"), gdjs.GameCode.GDXPFillObjects1);
{for(var i = 0, len = gdjs.GameCode.GDXPFillObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDXPFillObjects1[i].getBehavior("Resizable").setWidth(504);
}
}
{for(var i = 0, len = gdjs.GameCode.GDLevelTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDLevelTextObjects1[i].getBehavior("Text").setText("LV MAX");
}
}
}

}


};gdjs.GameCode.eventsList69 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)) == gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(99)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("EasyStart")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(2)) > 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(63).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139))).getChild(gdjs.randomInRange(0, gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(11).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139)))) - 1))));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)) == gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(99)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("EasyStart")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(4)) > 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(63).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4).getChild(gdjs.randomInRange(0, gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(4)) - 1))));
}
}

}


};gdjs.GameCode.eventsList70 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(65).getAsNumber() < 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(65).setNumber(gdjs.evtTools.string.strLen(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(64))));
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList71 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_stone.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList72 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_hard.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList73 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_hard.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList74 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_concrete.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList75 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_concrete.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList76 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_metal.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList77 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_metal.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList78 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_glass.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList79 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_glass.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList80 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_wood.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList81 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_wood.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList82 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_explosive.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList83 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_explosive.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList84 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_fracture.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList85 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_fracture.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList86 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_reinforced.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList87 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_reinforced.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList88 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_growth.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList89 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_growth.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList90 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_core.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList91 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_core.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList92 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_plaster.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList93 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_plaster.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList94 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_plastic.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList95 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_plastic.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList96 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_brick.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList97 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_brick.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList98 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_rubber.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList99 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_rubber.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList100 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_sandbag.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList101 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_sandbag.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList102 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_girder.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList103 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects4, gdjs.GameCode.GDCellObjects5);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects5.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects5[i].setTexture("tile_girder.png", runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(68).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")));
}
}
}

}


};gdjs.GameCode.eventsList104 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "|");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(71).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(70).setNumber(-1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "#");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Stone");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Stone").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Stone").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList71(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "H");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Hardstone");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Hardstone").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Hardstone").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList72(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "h");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Hardstone");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList73(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "C");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Concrete");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Concrete").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Concrete").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList74(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "c");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Concrete");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList75(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "M");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Metal");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Metal").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Metal").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList76(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "m");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Metal");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList77(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "G");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Glass");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Glass").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Glass").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList78(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "g");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Glass");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList79(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "W");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Wood");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Wood").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Wood").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList80(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "w");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Wood");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList81(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "X");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Explosive");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Explosive").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Explosive").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList82(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "x");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Explosive");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList83(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "F");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Fracture");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Fracture").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Fracture").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList84(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "f");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Fracture");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList85(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "R");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Reinforced");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Reinforced").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Reinforced").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList86(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "r");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Reinforced");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList87(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "V");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Growth");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Growth").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Growth").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList88(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "v");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Growth");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList89(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "O");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Core");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Core").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Core").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList90(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "o");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Core");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList91(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "L");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Plaster");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Plaster").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Plaster").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList92(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "l");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Plaster");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList93(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "T");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Plastic");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Plastic").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Plastic").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList94(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "t");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Plastic");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList95(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "B");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Brick");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Brick").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Brick").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList96(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "b");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Brick");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList97(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "U");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Rubber");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Rubber").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Rubber").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList98(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "u");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Rubber");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList99(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "S");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Sandbag");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Sandbag").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Sandbag").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList100(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "s");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Sandbag");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList101(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "I");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Girder");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Girder").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Girder").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList102(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(72).getAsString() == "i");
}
if (isConditionTrue_0) {
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(70)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(66)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(71))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Girder");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PartialHP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(73).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList103(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(70).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(69).add(1);
}
}

}


};gdjs.GameCode.eventsList105 = function(runtimeScene) {

};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemMarkObjects4Objects = Hashtable.newFrom({"GemMark": gdjs.GameCode.GDGemMarkObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemMarkObjects4Objects = Hashtable.newFrom({"GemMark": gdjs.GameCode.GDGemMarkObjects4});
gdjs.GameCode.eventsList106 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(102).getAsNumber() >= 0.0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(102).getAsNumber() < 70.0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(103).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(102).getAsNumber() >= 70.0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(102).getAsNumber() < 95.0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(103).setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(102).getAsNumber() >= 95.0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(103).setNumber(3);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.randomFloat(1) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemAboveLaneChance")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)) == gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(7)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getY() <= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - 96 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
gdjs.GameCode.GDGemMarkObjects4.length = 0;

{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects);
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(7)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(103)));
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemMarkObjects4Objects, (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getX()) + 2, (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getY()) + 2, "");
}
{for(var i = 0, len = gdjs.GameCode.GDGemMarkObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemMarkObjects4[i].setZOrder(12);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemMarkObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemMarkObjects4[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(103)) - 1);
}
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.GameCode.GDCellObjects4.length !== 0 ? gdjs.GameCode.GDCellObjects4[0] : null), (gdjs.GameCode.GDGemMarkObjects4.length !== 0 ? gdjs.GameCode.GDGemMarkObjects4[0] : null));
}
{runtimeScene.getScene().getVariables().getFromIndex(101).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(101).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)) == gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(7)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
gdjs.GameCode.GDGemMarkObjects4.length = 0;

{gdjs.evtTools.object.pickRandomObject(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects);
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(7)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(103)));
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemMarkObjects4Objects, (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getX()) + 2, (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getY()) + 2, "");
}
{for(var i = 0, len = gdjs.GameCode.GDGemMarkObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemMarkObjects4[i].setZOrder(12);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemMarkObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemMarkObjects4[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(103)) - 1);
}
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.GameCode.GDCellObjects4.length !== 0 ? gdjs.GameCode.GDCellObjects4[0] : null), (gdjs.GameCode.GDGemMarkObjects4.length !== 0 ? gdjs.GameCode.GDGemMarkObjects4[0] : null));
}
{runtimeScene.getScene().getVariables().getFromIndex(101).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList107 = function(runtimeScene) {

{


const repeatCount3 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(100));
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(101).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(102).setNumber(gdjs.randomFloat(100));
}

{ //Subevents: 
gdjs.GameCode.eventsList106(runtimeScene);} //Subevents end.
}
}

}


};gdjs.GameCode.eventsList108 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.randomFloat(1) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(141)));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(100).setNumber(gdjs.randomInRange(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemsMin")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemsMax"))));
}

{ //Subevents
gdjs.GameCode.eventsList107(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList109 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.randomFloat(1) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ClusterChance")));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(61).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(65)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")) + gdjs.randomInRange(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ClusterGapMin")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ClusterGapMax"))));
}
}

}


};gdjs.GameCode.eventsList110 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(62)) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("EasyStart")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(4)) > 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(63).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(4).getChild(gdjs.randomInRange(0, gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(4)) - 1))));
}
}

}


{


const repeatCount3 = 6;
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {

let isConditionTrue_0 = false;
if (true)
{

{ //Subevents: 
gdjs.GameCode.eventsList69(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("TestFormation")) >= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(63).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("TestFormation")));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(64).setString(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(2).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63))).getChild("Shape")));
}
{runtimeScene.getScene().getVariables().getFromIndex(68).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63))).getChild("Art")));
}
{runtimeScene.getScene().getVariables().getFromIndex(65).setNumber(gdjs.evtTools.string.strFind(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(64)), "|"));
}

{ //Subevents
gdjs.GameCode.eventsList70(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(66).setNumber((gdjs.evtTools.string.strLen(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(64))) + 1) / (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(65)) + 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(67).setNumber(Math.max(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(61)), (( gdjs.GameCode.GDTowerObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects2[0].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("MinSpawnAheadOfTower"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(70).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(71).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(69).setNumber(0);
}
}

}


{


const repeatCount3 = gdjs.evtTools.string.strLen(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(64)));
for (let repeatIndex3 = 0;repeatIndex3 < repeatCount3;++repeatIndex3) {

let isConditionTrue_0 = false;
if (true)
{
{runtimeScene.getScene().getVariables().getFromIndex(72).setString(gdjs.evtTools.string.subStr(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(64)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(69)), 1));
}

{ //Subevents: 
gdjs.GameCode.eventsList104(runtimeScene);} //Subevents end.
}
}

}


{


gdjs.GameCode.eventsList105(runtimeScene);
}


{


gdjs.GameCode.eventsList108(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(61).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(67)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(65)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CellSize")) + gdjs.randomInRange(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GapMin")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GapMax"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(99).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(63)));
}
{runtimeScene.getScene().getVariables().getFromIndex(62).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList109(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList111 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(61)) < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + 270 + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("SpawnAhead")));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(63).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(11).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139))).getChild(gdjs.randomInRange(0, gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getGame().getVariables().getFromIndex(11).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139)))) - 1))));
}

{ //Subevents
gdjs.GameCode.eventsList110(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList112 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects2[i].getX() < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 330 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects2[k] = gdjs.GameCode.GDCellObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Crack"), gdjs.GameCode.GDCrackObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCrackObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDCrackObjects2[i].getX() < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 330 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCrackObjects2[k] = gdjs.GameCode.GDCrackObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDCrackObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCrackObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCrackObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCrackObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GemMark"), gdjs.GameCode.GDGemMarkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemMarkObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemMarkObjects1[i].getX() < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 330 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemMarkObjects1[k] = gdjs.GameCode.GDGemMarkObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGemMarkObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemMarkObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDGemMarkObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemMarkObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.eventsList113 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("TowerRush", "AimOffset");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("TowerRush", "AimOffset", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(89));
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDOffsetButtonObjects2Objects = Hashtable.newFrom({"OffsetButton": gdjs.GameCode.GDOffsetButtonObjects2});
gdjs.GameCode.eventsList114 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(89).getAsNumber() > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AimOffsetMax")));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(89).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.storage.writeNumberInJSONFile("TowerRush", "AimOffset", gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(89)));
}
}

}


};gdjs.GameCode.eventsList115 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(89).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AimOffsetDefault")));
}

{ //Subevents
gdjs.GameCode.eventsList113(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OffsetButton"), gdjs.GameCode.GDOffsetButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDOffsetButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(89).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("AimOffsetStep")));
}

{ //Subevents
gdjs.GameCode.eventsList114(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("OffsetText"), gdjs.GameCode.GDOffsetTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDOffsetTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDOffsetTextObjects1[i].getBehavior("Text").setText("AIM +" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(89))));
}
}
}

}


};gdjs.GameCode.eventsList116 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchStarted(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(82).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(84).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(82).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(83).setNumber(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.hasAnyTouchStarted(runtimeScene));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(83)) > 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(82).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(84).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(84).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "UI", 0) + gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) > 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(84).setNumber(1);
}
}

}


};gdjs.GameCode.eventsList117 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(76).setNumber((( gdjs.GameCode.GDTowerObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects2[0].getPointX("TurretMount")));
}
{runtimeScene.getScene().getVariables().getFromIndex(77).setNumber((( gdjs.GameCode.GDTowerObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects2[0].getPointY("TurretMount")));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) > 96);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(85).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(85).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(86).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(85).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(86).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(86).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(86).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(78).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(79).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(89)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(82)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(84).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(78).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)) + 200);
}
{runtimeScene.getScene().getVariables().getFromIndex(79).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(80).setNumber(gdjs.toDegrees(Math.atan2(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(79)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(78)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)))));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(80).getAsNumber() > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("TurretMaxDown")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(80).getAsNumber() < 134);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(80).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("TurretMaxDown")));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(80).getAsNumber() >= 134);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(80).setNumber(-180);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Crosshair"), gdjs.GameCode.GDCrosshairObjects1);
gdjs.copyArray(runtimeScene.getObjects("Turret"), gdjs.GameCode.GDTurretObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(81).add(gdjs.evtTools.common.clamp(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(80)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)), -(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("TurretTurnSpeed"))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("TurretTurnSpeed")) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{for(var i = 0, len = gdjs.GameCode.GDTurretObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTurretObjects1[i].setPosition(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)),gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDTurretObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTurretObjects1[i].setAngle(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCrosshairObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCrosshairObjects1[i].setPosition(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(78)),gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(79)));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBulletObjects2Objects = Hashtable.newFrom({"Bullet": gdjs.GameCode.GDBulletObjects2});
gdjs.GameCode.eventsList118 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(87).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(88).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(84).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(85).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(87).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(87).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(88).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(88).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(87).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(88).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MuzzleFlash"), gdjs.GameCode.GDMuzzleFlashObjects2);
gdjs.GameCode.GDBulletObjects2.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(88).add(1 / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(115)));
}
{runtimeScene.getScene().getVariables().getFromIndex(90).add(1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBulletObjects2Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)), "");
}
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects2[i].setAngle(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)) + gdjs.randomFloatInRange(-(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(116))), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(116))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects2[i].returnVariable(gdjs.GameCode.GDBulletObjects2[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BarrelLength")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects2[i].setZOrder(22);
}
}
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects2[i].resetTimer("shown");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MuzzleFlash"), gdjs.GameCode.GDMuzzleFlashObjects2);
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects2[i].setPosition(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)) + Math.cos(gdjs.toRad(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BarrelLength")),gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)) + Math.sin(gdjs.toRad(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BarrelLength")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects2[i].setAngle(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MuzzleFlash"), gdjs.GameCode.GDMuzzleFlashObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDMuzzleFlashObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDMuzzleFlashObjects1[i].getTimerElapsedTimeInSecondsOrNaN("shown") > 0.05 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDMuzzleFlashObjects1[k] = gdjs.GameCode.GDMuzzleFlashObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDMuzzleFlashObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDMuzzleFlashObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDMuzzleFlashObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDMuzzleFlashObjects1[i].hide();
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList119 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(12)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList120 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(143).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(144).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(143).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(144).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(143).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(144).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(143).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(144).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(143).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(144).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(143).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRockets").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(15)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(144).setNumber(0);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList121 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(18)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList122 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveDuration").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(21)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList123 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
{runtimeScene.getScene().getVariables().getFromIndex(33).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
{runtimeScene.getScene().getVariables().getFromIndex(33).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
{runtimeScene.getScene().getVariables().getFromIndex(33).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
{runtimeScene.getScene().getVariables().getFromIndex(33).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
{runtimeScene.getScene().getVariables().getFromIndex(33).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(28).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerPush").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(23)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")));
}
{runtimeScene.getScene().getVariables().getFromIndex(33).add(1);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects = Hashtable.newFrom({"PowerButton": gdjs.GameCode.GDPowerButtonObjects2});
gdjs.GameCode.eventsList124 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num1");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num2");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDPowerButtonObjects2Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "UI", 0) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ButtonStripY")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Num3");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(37).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Duration")));
}
{runtimeScene.getScene().getVariables().getFromIndex(145).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(1);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRamObjects2Objects = Hashtable.newFrom({"Ram": gdjs.GameCode.GDRamObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects2Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects2});
gdjs.GameCode.eventsList125 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects2);
/* Reuse gdjs.GameCode.GDRamObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRamObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects2[i].returnVariable(gdjs.GameCode.GDCellObjects2[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamDamage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(13)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
}

}


};gdjs.GameCode.eventsList126 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ram"), gdjs.GameCode.GDRamObjects2);
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects2);
{for(var i = 0, len = gdjs.GameCode.GDRamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRamObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRamObjects2[i].setPosition((( gdjs.GameCode.GDTowerObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects2[0].getPointX("")) + 28,gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRamObjects2[i].getBehavior("Resizable").setSize(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Ram").getChild("Reach")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamSize").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(11)))));
}
}

{ //Subevents
gdjs.GameCode.eventsList125(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ram"), gdjs.GameCode.GDRamObjects1);
{for(var i = 0, len = gdjs.GameCode.GDRamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRamObjects1[i].hide();
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRocketObjects2Objects = Hashtable.newFrom({"Rocket": gdjs.GameCode.GDRocketObjects2});
gdjs.GameCode.eventsList127 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(144).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.GameCode.GDRocketObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRocketObjects2Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)), "");
}
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects2[i].setAngle(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)) + gdjs.randomFloatInRange(-(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Spread"))), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Spread"))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects2[i].returnVariable(gdjs.GameCode.GDRocketObjects2[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BarrelLength")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects2[i].setZOrder(23);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(143).sub(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(144).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Interval")));
}
{runtimeScene.getScene().getVariables().getFromIndex(148).add(1);
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects4Objects = Hashtable.newFrom({"Blast": gdjs.GameCode.GDBlastObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects4Objects = Hashtable.newFrom({"Blast": gdjs.GameCode.GDBlastObjects4});
gdjs.GameCode.eventsList128 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDBlastObjects4 */
gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)))), false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Damage")));
}
}
}

}


};gdjs.GameCode.eventsList129 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects4);
gdjs.copyArray(gdjs.GameCode.GDRocketObjects3, gdjs.GameCode.GDRocketObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.raycastObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, (( gdjs.GameCode.GDRocketObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRocketObjects4[0].getPointX("")), (( gdjs.GameCode.GDRocketObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRocketObjects4[0].getPointY("")), (( gdjs.GameCode.GDRocketObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRocketObjects4[0].getAngle()), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(146)) + (gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDRocketObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRocketObjects4[0].getVariables()).getFromIndex(0))), runtimeScene.getScene().getVariables().getFromIndex(93), runtimeScene.getScene().getVariables().getFromIndex(94), false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(147).setNumber(1);
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDRocketObjects3, gdjs.GameCode.GDRocketObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(147).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDRocketObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRocketObjects4[0].getPointY("")) + Math.sin(gdjs.toRad((( gdjs.GameCode.GDRocketObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRocketObjects4[0].getAngle()))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(146)) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRocketObjects4 */
{runtimeScene.getScene().getVariables().getFromIndex(147).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(93).setNumber((( gdjs.GameCode.GDRocketObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRocketObjects4[0].getPointX("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(94).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(147).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDRocketObjects3, gdjs.GameCode.GDRocketObjects4);

gdjs.GameCode.GDBlastObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects4Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(93)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(94)), "");
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects4[i].setZOrder(28);
}
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects4[i].getBehavior("Resizable").setSize(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)))) * 2, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoBlast").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(16)))) * 2);
}
}
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects4[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(149).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList128(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(147).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDRocketObjects3, gdjs.GameCode.GDRocketObjects4);

{for(var i = 0, len = gdjs.GameCode.GDRocketObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects4[i].setPosition((gdjs.GameCode.GDRocketObjects4[i].getPointX("")) + Math.cos(gdjs.toRad((gdjs.GameCode.GDRocketObjects4[i].getAngle()))) * (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(146)) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDRocketObjects4[i].getVariables().getFromIndex(0)))),(gdjs.GameCode.GDRocketObjects4[i].getPointY("")) + Math.sin(gdjs.toRad((gdjs.GameCode.GDRocketObjects4[i].getAngle()))) * (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(146)) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDRocketObjects4[i].getVariables().getFromIndex(0)))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects4[i].returnVariable(gdjs.GameCode.GDRocketObjects4[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


};gdjs.GameCode.eventsList130 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(143).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(144).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}

{ //Subevents
gdjs.GameCode.eventsList127(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(146).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Speed")) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Rocket"), gdjs.GameCode.GDRocketObjects2);

for (gdjs.GameCode.forEachIndex3 = 0;gdjs.GameCode.forEachIndex3 < gdjs.GameCode.GDRocketObjects2.length;++gdjs.GameCode.forEachIndex3) {
gdjs.GameCode.GDRocketObjects3.length = 0;


gdjs.GameCode.forEachTemporary3 = gdjs.GameCode.GDRocketObjects2[gdjs.GameCode.forEachIndex3];
gdjs.GameCode.GDRocketObjects3.push(gdjs.GameCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {
{runtimeScene.getScene().getVariables().getFromIndex(147).setNumber(0);
}

{ //Subevents: 
gdjs.GameCode.eventsList129(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Rocket"), gdjs.GameCode.GDRocketObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRocketObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRocketObjects2[i].getX() > gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + 320 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRocketObjects2[k] = gdjs.GameCode.GDRocketObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRocketObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRocketObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Rocket"), gdjs.GameCode.GDRocketObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRocketObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDRocketObjects2[i].getY() < -60 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRocketObjects2[k] = gdjs.GameCode.GDRocketObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDRocketObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRocketObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDRocketObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDRocketObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Blast"), gdjs.GameCode.GDBlastObjects2);
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects2[i].returnVariable(gdjs.GameCode.GDBlastObjects2[i].getVariables().getFromIndex(0)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects2[i].getBehavior("Opacity").setOpacity(255 * (1 - (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDBlastObjects2[i].getVariables().getFromIndex(0))) / 0.35));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Blast"), gdjs.GameCode.GDBlastObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDBlastObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDBlastObjects1[i].getVariableNumber(gdjs.GameCode.GDBlastObjects1[i].getVariables().getFromIndex(0)) > 0.35 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDBlastObjects1[k] = gdjs.GameCode.GDBlastObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDBlastObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBlastObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDLaserBeamObjects2Objects = Hashtable.newFrom({"LaserBeam": gdjs.GameCode.GDLaserBeamObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects2Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects2});
gdjs.GameCode.eventsList131 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects2);
/* Reuse gdjs.GameCode.GDLaserBeamObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDLaserBeamObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects2[i].returnVariable(gdjs.GameCode.GDCellObjects2[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Laser").getChild("Dps")) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
}

}


};gdjs.GameCode.eventsList132 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LaserBeam"), gdjs.GameCode.GDLaserBeamObjects2);
{for(var i = 0, len = gdjs.GameCode.GDLaserBeamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLaserBeamObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDLaserBeamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLaserBeamObjects2[i].setPosition(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(76)) + Math.cos(gdjs.toRad(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BarrelLength")),gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(77)) + Math.sin(gdjs.toRad(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BarrelLength")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDLaserBeamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLaserBeamObjects2[i].setAngle(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(81)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDLaserBeamObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDLaserBeamObjects2[i].getBehavior("Resizable").setSize(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Laser").getChild("Range")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserWidth").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(19)))) - 2 + gdjs.randomFloat(4));
}
}

{ //Subevents
gdjs.GameCode.eventsList131(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LaserBeam"), gdjs.GameCode.GDLaserBeamObjects1);
{for(var i = 0, len = gdjs.GameCode.GDLaserBeamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDLaserBeamObjects1[i].hide();
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects1Objects = Hashtable.newFrom({"Blast": gdjs.GameCode.GDBlastObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects1Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects1Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects1});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects1Objects = Hashtable.newFrom({"Blast": gdjs.GameCode.GDBlastObjects1});
gdjs.GameCode.eventsList133 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDBlastObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects1Objects);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects1Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects1Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)))), false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects1[i].returnVariable(gdjs.GameCode.GDCellObjects1[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Damage")));
}
}
}

}


};gdjs.GameCode.eventsList134 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(31).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
gdjs.GameCode.GDBlastObjects1.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(31).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(32).add(1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects1Objects, (( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) + 40, (( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointY("")) - 42, "");
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects1[i].setZOrder(28);
}
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects1[i].getBehavior("Resizable").setSize(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)))) * 2, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(25)))) * 2);
}
}

{ //Subevents
gdjs.GameCode.eventsList133(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemPopupObjects1Objects = Hashtable.newFrom({"GemPopup": gdjs.GameCode.GDGemPopupObjects1});
gdjs.GameCode.eventsList135 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(28)) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(30)));
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
gdjs.GameCode.GDGemPopupObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemPopupObjects1Objects, (( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) - 60, (( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointY("")) - 140, "");
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects1[i].getBehavior("Text").setText("GAS -" + gdjs.evtTools.common.toString(Math.round((gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(28)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(30))) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter")))) + " m");
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects1[i].setColor("190;255;140");
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects1[i].setZOrder(60);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(30).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(28)));
}
}

}


};gdjs.GameCode.eventsList136 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(50)) - 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(125)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(126)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(127)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(128)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(129)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(130)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(50).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(51)) - 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(125)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(126)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(127)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(128)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(129)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(130)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(51).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(52)) - 1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() > 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(125)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("RamRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(14))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(119).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(125).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(126)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("SalvoRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(17))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(120).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(126).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(127)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("LaserRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(20))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(121).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(127).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(128)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("OverdriveRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(22))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(128).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(129)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("BlowerRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(24))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(123).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(129).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("150;150;150");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerShade"), gdjs.GameCode.GDPowerShadeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerShadeObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerShadeObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerShadeObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerShadeObjects2[k] = gdjs.GameCode.GDPowerShadeObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerShadeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerShadeObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerShadeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerShadeObjects2[i].getBehavior("Resizable").setHeight(60 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(130)) / Math.max(0.1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(9).getChild("ShockRecharge").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(26))))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;240;120");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects2[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects2[k] = gdjs.GameCode.GDPowerButtonObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() <= 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PowerButton"), gdjs.GameCode.GDPowerButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDPowerButtonObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDPowerButtonObjects1[i].getVariableNumber(gdjs.GameCode.GDPowerButtonObjects1[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDPowerButtonObjects1[k] = gdjs.GameCode.GDPowerButtonObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDPowerButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(52).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(124).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(130).getAsNumber() > 0);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDPowerButtonObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDPowerButtonObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDPowerButtonObjects1[i].setColor("150;150;150");
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSparkObjects3Objects = Hashtable.newFrom({"Spark": gdjs.GameCode.GDSparkObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCrackObjects4Objects = Hashtable.newFrom({"Crack": gdjs.GameCode.GDCrackObjects4});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCrackObjects3Objects = Hashtable.newFrom({"Crack": gdjs.GameCode.GDCrackObjects3});
gdjs.GameCode.eventsList137 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDCellObjects3, gdjs.GameCode.GDCellObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(4)) >= 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(5)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects4 */
gdjs.GameCode.GDCrackObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCrackObjects4Objects, (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getX()), (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getY()), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCrackObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCrackObjects4[i].setZOrder(11);
}
}
{gdjs.evtTools.linkedObjects.linkObjects(runtimeScene, (gdjs.GameCode.GDCellObjects4.length !== 0 ? gdjs.GameCode.GDCellObjects4[0] : null), (gdjs.GameCode.GDCrackObjects4.length !== 0 ? gdjs.GameCode.GDCrackObjects4[0] : null));
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(5)).setNumber(1);
}
}
}

}


{

/* Reuse gdjs.GameCode.GDCellObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Crack"), gdjs.GameCode.GDCrackObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCrackObjects3Objects, (gdjs.GameCode.GDCellObjects3.length !== 0 ? gdjs.GameCode.GDCellObjects3[0] : null), null);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
/* Reuse gdjs.GameCode.GDCrackObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDCrackObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCrackObjects3[i].getBehavior("Animation").setAnimationName("Crack" + gdjs.evtTools.common.toString((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(4)))));
}
}
}

}


};gdjs.GameCode.eventsList138 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDCellObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getVariableNumber(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(0)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].setColor("255;170;140");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].resetTimer("flash");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].returnVariable(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(3)).setNumber(1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].returnVariable(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(4)).setNumber(Math.min(2, Math.floor((1 - (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(0))) / (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(1)))) * 3)));
}
}

{ //Subevents
gdjs.GameCode.eventsList137(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList139 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDBulletObjects2, gdjs.GameCode.GDBulletObjects3);

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.raycastObject(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects, (( gdjs.GameCode.GDBulletObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDBulletObjects3[0].getPointX("")), (( gdjs.GameCode.GDBulletObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDBulletObjects3[0].getPointY("")), (( gdjs.GameCode.GDBulletObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDBulletObjects3[0].getAngle()), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(91)) + (gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDBulletObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDBulletObjects3[0].getVariables()).getFromIndex(0))), runtimeScene.getScene().getVariables().getFromIndex(93), runtimeScene.getScene().getVariables().getFromIndex(94), false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBulletObjects3 */
/* Reuse gdjs.GameCode.GDCellObjects3 */
gdjs.GameCode.GDSparkObjects3.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(92).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(95).add(1);
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].returnVariable(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(114)));
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSparkObjects3Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(93)), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(94)), "");
}
{for(var i = 0, len = gdjs.GameCode.GDSparkObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDSparkObjects3[i].setZOrder(26);
}
}
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects3[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.GameCode.eventsList138(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(92).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDBulletObjects2, gdjs.GameCode.GDBulletObjects3);

{for(var i = 0, len = gdjs.GameCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects3[i].setPosition((gdjs.GameCode.GDBulletObjects3[i].getPointX("")) + Math.cos(gdjs.toRad((gdjs.GameCode.GDBulletObjects3[i].getAngle()))) * (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(91)) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDBulletObjects3[i].getVariables().getFromIndex(0)))),(gdjs.GameCode.GDBulletObjects3[i].getPointY("")) + Math.sin(gdjs.toRad((gdjs.GameCode.GDBulletObjects3[i].getAngle()))) * (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(91)) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDBulletObjects3[i].getVariables().getFromIndex(0)))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects3[i].returnVariable(gdjs.GameCode.GDBulletObjects3[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSparkObjects2Objects = Hashtable.newFrom({"Spark": gdjs.GameCode.GDSparkObjects2});
gdjs.GameCode.eventsList140 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.GameCode.GDBulletObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDBulletObjects2[i].getY() > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDBulletObjects2[k] = gdjs.GameCode.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDBulletObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBulletObjects2 */
gdjs.GameCode.GDSparkObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDSparkObjects2Objects, (( gdjs.GameCode.GDBulletObjects2.length === 0 ) ? 0 :gdjs.GameCode.GDBulletObjects2[0].getPointX("")), gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDSparkObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDSparkObjects2[i].setZOrder(26);
}
}
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.GameCode.GDBulletObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDBulletObjects2[i].getX() > gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + 320 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDBulletObjects2[k] = gdjs.GameCode.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDBulletObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBulletObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.GameCode.GDBulletObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDBulletObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDBulletObjects2[i].getX() < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 320 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDBulletObjects2[k] = gdjs.GameCode.GDBulletObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDBulletObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBulletObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.GameCode.GDBulletObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDBulletObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDBulletObjects1[i].getY() < -60 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDBulletObjects1[k] = gdjs.GameCode.GDBulletObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDBulletObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDBulletObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDBulletObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBulletObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects3Objects = Hashtable.newFrom({"Blast": gdjs.GameCode.GDBlastObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects3Objects = Hashtable.newFrom({"Blast": gdjs.GameCode.GDBlastObjects3});
gdjs.GameCode.eventsList141 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDBlastObjects3 */
/* Reuse gdjs.GameCode.GDCellObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects3Objects, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ExplosionRadius")), false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].returnVariable(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(0)).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ExplosionDamage")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects3});
gdjs.GameCode.eventsList142 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDCellObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects3Objects);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getVariableNumber(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(6)) == gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(133)) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getY() < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(132)) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getX() >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(131)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("FractureReach")) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getX() <= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(131)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("FractureReach")) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].returnVariable(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRegrowthObjects3Objects = Hashtable.newFrom({"Regrowth": gdjs.GameCode.GDRegrowthObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCrackObjects3Objects = Hashtable.newFrom({"Crack": gdjs.GameCode.GDCrackObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemObjects3Objects = Hashtable.newFrom({"Gem": gdjs.GameCode.GDGemObjects3});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemMarkObjects4Objects = Hashtable.newFrom({"GemMark": gdjs.GameCode.GDGemMarkObjects4});
gdjs.GameCode.eventsList143 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDCellObjects3, gdjs.GameCode.GDCellObjects4);

gdjs.copyArray(runtimeScene.getObjects("GemMark"), gdjs.GameCode.GDGemMarkObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemMarkObjects4Objects, (gdjs.GameCode.GDCellObjects4.length !== 0 ? gdjs.GameCode.GDCellObjects4[0] : null), null);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemMarkObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDGemMarkObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemMarkObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDGemObjects3, gdjs.GameCode.GDGemObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects4[i].getVariableNumber(gdjs.GameCode.GDGemObjects4[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects4[k] = gdjs.GameCode.GDGemObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects4[i].returnVariable(gdjs.GameCode.GDGemObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5).getChild("Common").getChild("Value")));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDGemObjects3, gdjs.GameCode.GDGemObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects4[i].getVariableNumber(gdjs.GameCode.GDGemObjects4[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects4[k] = gdjs.GameCode.GDGemObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects4[i].returnVariable(gdjs.GameCode.GDGemObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5).getChild("Rare").getChild("Value")));
}
}
}

}


{

/* Reuse gdjs.GameCode.GDGemObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects3[i].getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(0)) == 3 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects3[k] = gdjs.GameCode.GDGemObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(5).getChild("Legendary").getChild("Value")));
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDDebrisObjects4Objects = Hashtable.newFrom({"Debris": gdjs.GameCode.GDDebrisObjects4});
gdjs.GameCode.eventsList144 = function(runtimeScene) {

};gdjs.GameCode.eventsList145 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getVariableString(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(2)) == "Explosive" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
gdjs.GameCode.GDBlastObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDBlastObjects3Objects, (( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getCenterXInScene()), (( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects3[i].setZOrder(28);
}
}
{for(var i = 0, len = gdjs.GameCode.GDBlastObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDBlastObjects3[i].getBehavior("Resizable").setSize(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ExplosionRadius")) * 2, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ExplosionRadius")) * 2);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(136).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList141(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getVariableString(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(2)) == "Fracture" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(131).setNumber((( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getX()));
}
{runtimeScene.getScene().getVariables().getFromIndex(132).setNumber((( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getY()));
}
{runtimeScene.getScene().getVariables().getFromIndex(133).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(6))));
}
{runtimeScene.getScene().getVariables().getFromIndex(137).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList142(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getVariableString(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(2)) == "Growth" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
gdjs.GameCode.GDRegrowthObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDRegrowthObjects3Objects, (( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getX()), (( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getY()), "");
}
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects3[i].returnVariable(gdjs.GameCode.GDRegrowthObjects3[i].getVariables().getFromIndex(0)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(6))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects3[i].returnVariable(gdjs.GameCode.GDRegrowthObjects3[i].getVariables().getFromIndex(1)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(8))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects3[i].returnVariable(gdjs.GameCode.GDRegrowthObjects3[i].getVariables().getFromIndex(2)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(10))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects3[i].returnVariable(gdjs.GameCode.GDRegrowthObjects3[i].getVariables().getFromIndex(3)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(11))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects3[i].setZOrder(9);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects3);

gdjs.copyArray(runtimeScene.getObjects("Crack"), gdjs.GameCode.GDCrackObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.linkedObjects.pickObjectsLinkedTo(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCrackObjects3Objects, (gdjs.GameCode.GDCellObjects3.length !== 0 ? gdjs.GameCode.GDCellObjects3[0] : null), null);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCrackObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDCrackObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCrackObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects3[i].getVariableNumber(gdjs.GameCode.GDCellObjects3[i].getVariables().getFromIndex(7)) > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects3[k] = gdjs.GameCode.GDCellObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects3 */
gdjs.GameCode.GDGemObjects3.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemObjects3Objects, (( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getCenterXInScene()), (( gdjs.GameCode.GDCellObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects3[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(0)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects3[0].getVariables()).getFromIndex(7))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(2)).setNumber(gdjs.randomFloatInRange(-40, 90));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(3)).setNumber(gdjs.randomFloatInRange(-280, -170));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].setZOrder(27);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].getBehavior("Animation").setAnimationIndex((gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(0))) - 1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(104).add(1);
}

{ //Subevents
gdjs.GameCode.eventsList143(runtimeScene);} //End of subevents
}

}


{


const repeatCount4 = 3;
for (let repeatIndex4 = 0;repeatIndex4 < repeatCount4;++repeatIndex4) {
gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects4);

gdjs.GameCode.GDDebrisObjects4.length = 0;


let isConditionTrue_0 = false;
if (true)
{
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDDebrisObjects4Objects, (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getCenterXInScene()), (( gdjs.GameCode.GDCellObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDCellObjects4[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects4[i].setColor(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(1).getChild((gdjs.RuntimeObject.getVariableString(((gdjs.GameCode.GDCellObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects4[0].getVariables()).getFromIndex(2)))).getChild("DebrisColor")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects4[i].returnVariable(gdjs.GameCode.GDDebrisObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.randomFloatInRange(-60, 160));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects4[i].returnVariable(gdjs.GameCode.GDDebrisObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.randomFloatInRange(-260, -60));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects4[i].setZOrder(25);
}
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.GameCode.GDCellObjects2, gdjs.GameCode.GDCellObjects3);

{for(var i = 0, len = gdjs.GameCode.GDCellObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.eventsList146 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDCellObjects1 */

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDCellObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDCellObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDCellObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDCellObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {
{runtimeScene.getScene().getVariables().getFromIndex(96).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(53).add((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects2.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects2[0].getVariables()).getFromIndex(1))));
}

{ //Subevents: 
gdjs.GameCode.eventsList145(runtimeScene);} //Subevents end.
}
}

}


};gdjs.GameCode.eventsList147 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects1[i].getVariableNumber(gdjs.GameCode.GDCellObjects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects1[k] = gdjs.GameCode.GDCellObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList146(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects4});
gdjs.GameCode.eventsList148 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDCellObjects4 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(2).getChild((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDCellObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDCellObjects4[0].getVariables()).getFromIndex(8)))).getChild("Art")) == 1);
}
if (isConditionTrue_0) {
}

}


};gdjs.GameCode.eventsList149 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects4);
gdjs.copyArray(gdjs.GameCode.GDRegrowthObjects3, gdjs.GameCode.GDRegrowthObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableString(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)) == "Core" ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects4[i].getVariableNumber(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)) == (gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRegrowthObjects4[0].getVariables()).getFromIndex(0))) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects4[k] = gdjs.GameCode.GDCellObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects4.length = k;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(134).setNumber(1);
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDRegrowthObjects3, gdjs.GameCode.GDRegrowthObjects4);

gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects4);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRegrowthObjects4[0].getPointX("")) + 12 > (( gdjs.GameCode.GDTowerObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects4[0].getPointX("")) - 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRegrowthObjects4[0].getPointX("")) < (( gdjs.GameCode.GDTowerObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects4[0].getPointX("")) + 27.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRegrowthObjects4[0].getPointY("")) + 12 > (( gdjs.GameCode.GDTowerObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects4[0].getPointY("")) - 80);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(135).setNumber(1);
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDRegrowthObjects3, gdjs.GameCode.GDRegrowthObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRegrowthObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDRegrowthObjects4[i].getVariableNumber(gdjs.GameCode.GDRegrowthObjects4[i].getVariables().getFromIndex(4)) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("RegrowTime")) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRegrowthObjects4[k] = gdjs.GameCode.GDRegrowthObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDRegrowthObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(134).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRegrowthObjects4 */
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects4[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDRegrowthObjects3, gdjs.GameCode.GDRegrowthObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRegrowthObjects4.length;i<l;++i) {
    if ( gdjs.GameCode.GDRegrowthObjects4[i].getVariableNumber(gdjs.GameCode.GDRegrowthObjects4[i].getVariables().getFromIndex(4)) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("RegrowTime")) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRegrowthObjects4[k] = gdjs.GameCode.GDRegrowthObjects4[i];
        ++k;
    }
}
gdjs.GameCode.GDRegrowthObjects4.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(134).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(135).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRegrowthObjects4 */
gdjs.GameCode.GDCellObjects4.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects4Objects, (( gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRegrowthObjects4[0].getPointX("")), (( gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? 0 :gdjs.GameCode.GDRegrowthObjects4[0].getPointY("")), "");
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(2)).setString("Growth");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(1)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Growth").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(0)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("Growth").getChild("HP")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(6)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRegrowthObjects4[0].getVariables()).getFromIndex(0))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(8)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRegrowthObjects4[0].getVariables()).getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(10)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRegrowthObjects4[0].getVariables()).getFromIndex(2))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(11)).setNumber((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDRegrowthObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDRegrowthObjects4[0].getVariables()).getFromIndex(3))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].returnVariable(gdjs.GameCode.GDCellObjects4[i].getVariables().getFromIndex(9)).setNumber(1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setZOrder(10);
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects4[i].setTexture("tile_growth.png", runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(138).add(1);
}
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects4.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects4[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.GameCode.eventsList148(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.eventsList150 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Regrowth"), gdjs.GameCode.GDRegrowthObjects2);

for (gdjs.GameCode.forEachIndex3 = 0;gdjs.GameCode.forEachIndex3 < gdjs.GameCode.GDRegrowthObjects2.length;++gdjs.GameCode.forEachIndex3) {
gdjs.GameCode.GDRegrowthObjects3.length = 0;


gdjs.GameCode.forEachTemporary3 = gdjs.GameCode.GDRegrowthObjects2[gdjs.GameCode.forEachIndex3];
gdjs.GameCode.GDRegrowthObjects3.push(gdjs.GameCode.forEachTemporary3);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects3[i].returnVariable(gdjs.GameCode.GDRegrowthObjects3[i].getVariables().getFromIndex(4)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(134).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(135).setNumber(0);
}

{ //Subevents: 
gdjs.GameCode.eventsList149(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Regrowth"), gdjs.GameCode.GDRegrowthObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDRegrowthObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDRegrowthObjects1[i].getX() < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 330 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDRegrowthObjects1[k] = gdjs.GameCode.GDRegrowthObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDRegrowthObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDRegrowthObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDRegrowthObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRegrowthObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.eventsList151 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects1[i].getVariableNumber(gdjs.GameCode.GDCellObjects1[i].getVariables().getFromIndex(3)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects1[k] = gdjs.GameCode.GDCellObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDCellObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDCellObjects1[i].getTimerElapsedTimeInSecondsOrNaN("flash") > 0.06 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDCellObjects1[k] = gdjs.GameCode.GDCellObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDCellObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects1[i].setColor("255;255;255");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects1[i].returnVariable(gdjs.GameCode.GDCellObjects1[i].getVariables().getFromIndex(3)).setNumber(0);
}
}
}

}


};gdjs.GameCode.eventsList152 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Debris"), gdjs.GameCode.GDDebrisObjects2);
gdjs.copyArray(runtimeScene.getObjects("Spark"), gdjs.GameCode.GDSparkObjects2);
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects2[i].returnVariable(gdjs.GameCode.GDDebrisObjects2[i].getVariables().getFromIndex(1)).add(900 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects2[i].setPosition((gdjs.GameCode.GDDebrisObjects2[i].getPointX("")) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDDebrisObjects2[i].getVariables().getFromIndex(0))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)),(gdjs.GameCode.GDDebrisObjects2[i].getPointY("")) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDDebrisObjects2[i].getVariables().getFromIndex(1))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects2[i].returnVariable(gdjs.GameCode.GDDebrisObjects2[i].getVariables().getFromIndex(2)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDSparkObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDSparkObjects2[i].returnVariable(gdjs.GameCode.GDSparkObjects2[i].getVariables().getFromIndex(0)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Debris"), gdjs.GameCode.GDDebrisObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDDebrisObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDDebrisObjects2[i].getVariableNumber(gdjs.GameCode.GDDebrisObjects2[i].getVariables().getFromIndex(2)) > 0.7 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDDebrisObjects2[k] = gdjs.GameCode.GDDebrisObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDDebrisObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDDebrisObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Debris"), gdjs.GameCode.GDDebrisObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDDebrisObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDDebrisObjects2[i].getY() > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDDebrisObjects2[k] = gdjs.GameCode.GDDebrisObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDDebrisObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDDebrisObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDDebrisObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDDebrisObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Spark"), gdjs.GameCode.GDSparkObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDSparkObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDSparkObjects1[i].getVariableNumber(gdjs.GameCode.GDSparkObjects1[i].getVariables().getFromIndex(0)) > 0.07 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDSparkObjects1[k] = gdjs.GameCode.GDSparkObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDSparkObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDSparkObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDSparkObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSparkObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDTowerObjects2Objects = Hashtable.newFrom({"Tower": gdjs.GameCode.GDTowerObjects2});
gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects2Objects = Hashtable.newFrom({"Cell": gdjs.GameCode.GDCellObjects2});
gdjs.GameCode.eventsList153 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 10) > 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDCellObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDCellObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects2[i].setColor("255;110;90");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects2[i].resetTimer("flash");
}
}
{for(var i = 0, len = gdjs.GameCode.GDCellObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCellObjects2[i].returnVariable(gdjs.GameCode.GDCellObjects2[i].getVariables().getFromIndex(3)).setNumber(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(27).add(1);
}
}

}


};gdjs.GameCode.eventsList154 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cell"), gdjs.GameCode.GDCellObjects2);
gdjs.copyArray(gdjs.GameCode.GDTowerObjects1, gdjs.GameCode.GDTowerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDTowerObjects2Objects, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDCellObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDTowerObjects2 */
{for(var i = 0, len = gdjs.GameCode.GDTowerObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDTowerObjects2[i].setX(gdjs.GameCode.GDTowerObjects2[i].getX() - (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(74))));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(75).setNumber(1);
}

{ //Subevents
gdjs.GameCode.eventsList153(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(75).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDTowerObjects1, gdjs.GameCode.GDTowerObjects2);

{for(var i = 0, len = gdjs.GameCode.GDTowerObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDTowerObjects2[i].getBehavior("Animation").resumeAnimation();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(75).getAsNumber() == 1);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDTowerObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDTowerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTowerObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


};gdjs.GameCode.eventsList155 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.storage.elementExistsInJSONFile("TowerRush", "TotalGems");
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("TowerRush", "TotalGems", runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(106));
}
}

}


};gdjs.GameCode.eventsList156 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDGemObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDGemObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDGemObjects3[0].getVariables()).getFromIndex(3)))) < 60);
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(3)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
}

}


};gdjs.GameCode.eventsList157 = function(runtimeScene) {

{

/* Reuse gdjs.GameCode.GDGemObjects3 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects3[i].getY() > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - 6 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects3[k] = gdjs.GameCode.GDGemObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].setPosition((gdjs.GameCode.GDGemObjects3[i].getPointX("")),gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) - 6);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(3)).setNumber(-((gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(3)))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemBounce")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(2)).mul(0.7);
}
}

{ //Subevents
gdjs.GameCode.eventsList156(runtimeScene);} //End of subevents
}

}


};gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemPopupObjects3Objects = Hashtable.newFrom({"GemPopup": gdjs.GameCode.GDGemPopupObjects3});
gdjs.GameCode.eventsList158 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.GameCode.GDGemObjects2, gdjs.GameCode.GDGemObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects3[i].getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects3[k] = gdjs.GameCode.GDGemObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(3)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemGravity")) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].setPosition((gdjs.GameCode.GDGemObjects3[i].getPointX("")) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(2))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)),(gdjs.GameCode.GDGemObjects3[i].getPointY("")) + (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(3))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

{ //Subevents
gdjs.GameCode.eventsList157(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.GameCode.GDGemObjects2, gdjs.GameCode.GDGemObjects3);

gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects3);
{runtimeScene.getScene().getVariables().getFromIndex(110).setNumber((( gdjs.GameCode.GDTowerObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects3[0].getPointX("")) - (( gdjs.GameCode.GDGemObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDGemObjects3[0].getPointX("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(111).setNumber((( gdjs.GameCode.GDTowerObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects3[0].getPointY("")) - 48 - (( gdjs.GameCode.GDGemObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDGemObjects3[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(112).setNumber(Math.sqrt(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(110)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(110)) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(111)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(111))));
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDGemObjects2, gdjs.GameCode.GDGemObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects3[i].getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(4)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects3[k] = gdjs.GameCode.GDGemObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(112).getAsNumber() < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(118)));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(4)).setNumber(1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(5)).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemMagnetSpeed")));
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDGemObjects2, gdjs.GameCode.GDGemObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects3[i].getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(4)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects3[k] = gdjs.GameCode.GDGemObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(112).getAsNumber() < 14);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects3);
gdjs.GameCode.GDGemPopupObjects3.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(105).add((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDGemObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDGemObjects3[0].getVariables()).getFromIndex(1))));
}
{runtimeScene.getScene().getVariables().getFromIndex(107).add(1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.GameCode.mapOfGDgdjs_9546GameCode_9546GDGemPopupObjects3Objects, (( gdjs.GameCode.GDTowerObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects3[0].getPointX("")) - 10, (( gdjs.GameCode.GDTowerObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects3[0].getPointY("")) - 120, "");
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects3[i].getBehavior("Text").setText("+" + gdjs.evtTools.common.toString((gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDGemObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDGemObjects3[0].getVariables()).getFromIndex(1)))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects3[i].setZOrder(60);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDGemObjects2, gdjs.GameCode.GDGemObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects3[i].getVariableNumber(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(4)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects3[k] = gdjs.GameCode.GDGemObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(112).getAsNumber() >= 14);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].returnVariable(gdjs.GameCode.GDGemObjects3[i].getVariables().getFromIndex(5)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GemMagnetAccel")) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(113).setNumber(Math.min(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(112)), (gdjs.RuntimeObject.getVariableNumber(((gdjs.GameCode.GDGemObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.GameCode.GDGemObjects3[0].getVariables()).getFromIndex(5))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects3[i].setPosition((gdjs.GameCode.GDGemObjects3[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(110)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(112)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(113)),(gdjs.GameCode.GDGemObjects3[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(111)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(112)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(113)));
}
}
}

}


};gdjs.GameCode.eventsList159 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GemPopup"), gdjs.GameCode.GDGemPopupObjects2);
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects2[i].returnVariable(gdjs.GameCode.GDGemPopupObjects2[i].getVariables().getFromIndex(0)).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects2[i].setPosition((gdjs.GameCode.GDGemPopupObjects2[i].getX()),(gdjs.GameCode.GDGemPopupObjects2[i].getY()) - 50 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects2[i].setOpacity(255 * (1 - (gdjs.RuntimeObject.getVariableNumber(gdjs.GameCode.GDGemPopupObjects2[i].getVariables().getFromIndex(0))) / 0.8));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GemPopup"), gdjs.GameCode.GDGemPopupObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemPopupObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemPopupObjects1[i].getVariableNumber(gdjs.GameCode.GDGemPopupObjects1[i].getVariables().getFromIndex(0)) > 0.8 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemPopupObjects1[k] = gdjs.GameCode.GDGemPopupObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGemPopupObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemPopupObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDGemPopupObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemPopupObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.GameCode.eventsList160 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(109).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GemsResultText"), gdjs.GameCode.GDGemsResultTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(106).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(105)));
}
{gdjs.evtTools.storage.writeNumberInJSONFile("TowerRush", "TotalGems", gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(106)));
}
{runtimeScene.getScene().getVariables().getFromIndex(109).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDGemsResultTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemsResultTextObjects1[i].getBehavior("Text").setText("GEMS  +" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(105))) + "   (TOTAL " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(106))) + ")");
}
}
}

}


};gdjs.GameCode.eventsList161 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BestText"), gdjs.GameCode.GDBestTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("DistanceText"), gdjs.GameCode.GDDistanceTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("GasText"), gdjs.GameCode.GDGasTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("WarningEdge"), gdjs.GameCode.GDWarningEdgeObjects2);
{for(var i = 0, len = gdjs.GameCode.GDDistanceTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDDistanceTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58)))) + " m");
}
}
{for(var i = 0, len = gdjs.GameCode.GDBestTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDBestTextObjects2[i].getBehavior("Text").setText("BEST " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(59))) + " m");
}
}
{for(var i = 0, len = gdjs.GameCode.GDGasTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGasTextObjects2[i].getBehavior("Text").setText("GAS " + gdjs.evtTools.common.toString(Math.max(0, Math.floor(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(98)) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PixelsPerMeter"))))) + " m BEHIND");
}
}
{for(var i = 0, len = gdjs.GameCode.GDWarningEdgeObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDWarningEdgeObjects2[i].getBehavior("Opacity").setOpacity(gdjs.evtTools.common.clamp((gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("WarningDistance")) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(98))) / gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("WarningDistance")), 0, 1) * (190 + 65 * Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 14)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GemText"), gdjs.GameCode.GDGemTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDGemTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGemTextObjects2[i].getBehavior("Text").setText("GEMS " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(105))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(98).getAsNumber() < gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("WarningDistance")));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GasText"), gdjs.GameCode.GDGasTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDGasTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGasTextObjects2[i].setColor("255;80;60");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(98).getAsNumber() >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("WarningDistance")));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GasText"), gdjs.GameCode.GDGasTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDGasTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDGasTextObjects2[i].setColor("200;235;150");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(90).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HintText"), gdjs.GameCode.GDHintTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHintTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHintTextObjects1[i].hide();
}
}
}

}


};gdjs.GameCode.eventsList162 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(10).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(10).setNumber(1);
}

{ //Subevents
gdjs.GameCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(114).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Damage").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(115).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("FireRate").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(116).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("Accuracy").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(117).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("TrackSpeed").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)))));
}
{runtimeScene.getScene().getVariables().getFromIndex(118).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getChild("PickupRadius").getChild("Values").getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(4)))));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(122).getAsNumber() > 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(115).mul(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Overdrive").getChild("FireMult")));
}
{runtimeScene.getScene().getVariables().getFromIndex(114).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Overdrive").getChild("DamageBonus")));
}
}

}


{


gdjs.GameCode.eventsList2(runtimeScene);
}


{


gdjs.GameCode.eventsList3(runtimeScene);
}


{


gdjs.GameCode.eventsList4(runtimeScene);
}


{


gdjs.GameCode.eventsList6(runtimeScene);
}


{


gdjs.GameCode.eventsList7(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(139).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(142).setNumber(2.5);
}

{ //Subevents
gdjs.GameCode.eventsList8(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(139).getAsNumber() < 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(58)) >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139)) + 1).getChild("Start")));
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("RegionBanner"), gdjs.GameCode.GDRegionBannerObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(139).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(142).setNumber(2.5);
}
{for(var i = 0, len = gdjs.GameCode.GDRegionBannerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRegionBannerObjects1[i].getBehavior("Text").setText("REGION " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139)) + 1) + ":  " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(8).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139))).getChild("Name")));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("RegionBanner"), gdjs.GameCode.GDRegionBannerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sky"), gdjs.GameCode.GDSkyObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(140).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139))).getChild("CloudSpeed")));
}
{runtimeScene.getScene().getVariables().getFromIndex(141).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(8).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139))).getChild("GemChance")));
}
{for(var i = 0, len = gdjs.GameCode.GDSkyObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSkyObjects1[i].setColor(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(8).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(139))).getChild("Tint")));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(142).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(142)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{for(var i = 0, len = gdjs.GameCode.GDRegionBannerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRegionBannerObjects1[i].setOpacity(255 * Math.min(1, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(142))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDRegionBannerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRegionBannerObjects1[i].setPosition(270 - (gdjs.GameCode.GDRegionBannerObjects1[i].getWidth()) / 2,190);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(35).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(34).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(36).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("XPBase")));
}
{runtimeScene.getScene().getVariables().getFromIndex(37).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(50).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(51).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(52).setNumber(0);
}

{ //Subevents
gdjs.GameCode.eventsList9(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(34).add((gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(53)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(54))) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("XPPerHP")));
}
{runtimeScene.getScene().getVariables().getFromIndex(54).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(53)));
}
}

}


{


gdjs.GameCode.eventsList12(runtimeScene);
}


{


gdjs.GameCode.eventsList50(runtimeScene);
}


{


gdjs.GameCode.eventsList59(runtimeScene);
}


{


gdjs.GameCode.eventsList67(runtimeScene);
}


{


gdjs.GameCode.eventsList68(runtimeScene);
}


{


gdjs.GameCode.eventsList111(runtimeScene);
}


{


gdjs.GameCode.eventsList112(runtimeScene);
}


{


gdjs.GameCode.eventsList115(runtimeScene);
}


{


gdjs.GameCode.eventsList116(runtimeScene);
}


{


gdjs.GameCode.eventsList117(runtimeScene);
}


{


gdjs.GameCode.eventsList118(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Ram").getChild("Cooldown")) * (1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PowerStartCharged"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Salvo").getChild("Cooldown")) * (1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PowerStartCharged"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Laser").getChild("Cooldown")) * (1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PowerStartCharged"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Overdrive").getChild("Cooldown")) * (1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PowerStartCharged"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Blower").getChild("Cooldown")) * (1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PowerStartCharged"))));
}
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(7).getChild("Shock").getChild("Cooldown")) * (1 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("PowerStartCharged"))));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(125).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(125)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(126).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(126)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(127).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(127)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(128).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(128)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(129).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(129)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(130).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(130)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(119).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(119)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(120).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(120)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(121).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(121)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(122).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(122)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(123).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(123)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
{runtimeScene.getScene().getVariables().getFromIndex(124).setNumber(Math.max(0, gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(124)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56))));
}
}

}


{


gdjs.GameCode.eventsList119(runtimeScene);
}


{


gdjs.GameCode.eventsList120(runtimeScene);
}


{


gdjs.GameCode.eventsList121(runtimeScene);
}


{


gdjs.GameCode.eventsList122(runtimeScene);
}


{


gdjs.GameCode.eventsList123(runtimeScene);
}


{


gdjs.GameCode.eventsList124(runtimeScene);
}


{


gdjs.GameCode.eventsList126(runtimeScene);
}


{


gdjs.GameCode.eventsList130(runtimeScene);
}


{


gdjs.GameCode.eventsList132(runtimeScene);
}


{


gdjs.GameCode.eventsList134(runtimeScene);
}


{


gdjs.GameCode.eventsList135(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LaserBeam"), gdjs.GameCode.GDLaserBeamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ram"), gdjs.GameCode.GDRamObjects1);
{for(var i = 0, len = gdjs.GameCode.GDLaserBeamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDLaserBeamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDRamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDRamObjects1[i].hide();
}
}
}

}


{


gdjs.GameCode.eventsList136(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(91).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("BulletSpeed")) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bullet"), gdjs.GameCode.GDBulletObjects1);

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDBulletObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDBulletObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDBulletObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDBulletObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {
{runtimeScene.getScene().getVariables().getFromIndex(92).setNumber(0);
}

{ //Subevents: 
gdjs.GameCode.eventsList139(runtimeScene);} //Subevents end.
}
}

}


{


gdjs.GameCode.eventsList140(runtimeScene);
}


{


gdjs.GameCode.eventsList147(runtimeScene);
}


{


gdjs.GameCode.eventsList150(runtimeScene);
}


{


gdjs.GameCode.eventsList151(runtimeScene);
}


{


gdjs.GameCode.eventsList152(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(74).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(117)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
{runtimeScene.getScene().getVariables().getFromIndex(75).setNumber(0);
}
{for(var i = 0, len = gdjs.GameCode.GDTowerObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTowerObjects1[i].setX(gdjs.GameCode.GDTowerObjects1[i].getX() + (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(74))));
}
}

{ //Subevents
gdjs.GameCode.eventsList154(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList155(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Gem"), gdjs.GameCode.GDGemObjects1);

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDGemObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDGemObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDGemObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDGemObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.GameCode.eventsList158(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Gem"), gdjs.GameCode.GDGemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGemObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGemObjects1[i].getX() < gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 330 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGemObjects1[k] = gdjs.GameCode.GDGemObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGemObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDGemObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(108).add(1);
}
{for(var i = 0, len = gdjs.GameCode.GDGemObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGemObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


gdjs.GameCode.eventsList159(runtimeScene);
}


{


gdjs.GameCode.eventsList160(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(97).setNumber((( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) - 22 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CloudStartGap")));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(97).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(140)) * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(28)) > gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(29)));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(97).sub(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(28)) - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(29)));
}
{runtimeScene.getScene().getVariables().getFromIndex(29).setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(28)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Over");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(97)) < (( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) + 60);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(97).add(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(140)) * 2 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(56)));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cloud"), gdjs.GameCode.GDCloudObjects1);
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(98).setNumber((( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) - 22 - gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(97)));
}
{for(var i = 0, len = gdjs.GameCode.GDCloudObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCloudObjects1[i].setPosition(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(97)),-20 + Math.sin(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) * 1.7) * 8);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(55).getAsString() == "Run");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(98).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(55).setString("Dying");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Ground"), gdjs.GameCode.GDGroundObjects1);
gdjs.copyArray(runtimeScene.getObjects("Hills"), gdjs.GameCode.GDHillsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Tower"), gdjs.GameCode.GDTowerObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, (( gdjs.GameCode.GDTowerObjects1.length === 0 ) ? 0 :gdjs.GameCode.GDTowerObjects1[0].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("CameraLead")), "", 0);
}
{/* Skipped action (empty type) */}
{for(var i = 0, len = gdjs.GameCode.GDGroundObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGroundObjects1[i].setPosition(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 270,gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")));
}
}
{for(var i = 0, len = gdjs.GameCode.GDGroundObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGroundObjects1[i].setXOffset(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 270);
}
}
{for(var i = 0, len = gdjs.GameCode.GDHillsObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHillsObjects1[i].setPosition(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - 270,gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("GroundY")) + 20 - 260);
}
}
{for(var i = 0, len = gdjs.GameCode.GDHillsObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHillsObjects1[i].setXOffset(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) * 0.3);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("ShowFarLayer")) == 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Hills"), gdjs.GameCode.GDHillsObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHillsObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHillsObjects1[i].hide();
}
}
}

}


{


gdjs.GameCode.eventsList161(runtimeScene);
}


};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDTowerObjects1.length = 0;
gdjs.GameCode.GDTowerObjects2.length = 0;
gdjs.GameCode.GDTowerObjects3.length = 0;
gdjs.GameCode.GDTowerObjects4.length = 0;
gdjs.GameCode.GDTowerObjects5.length = 0;
gdjs.GameCode.GDTowerObjects6.length = 0;
gdjs.GameCode.GDTurretObjects1.length = 0;
gdjs.GameCode.GDTurretObjects2.length = 0;
gdjs.GameCode.GDTurretObjects3.length = 0;
gdjs.GameCode.GDTurretObjects4.length = 0;
gdjs.GameCode.GDTurretObjects5.length = 0;
gdjs.GameCode.GDTurretObjects6.length = 0;
gdjs.GameCode.GDBulletObjects1.length = 0;
gdjs.GameCode.GDBulletObjects2.length = 0;
gdjs.GameCode.GDBulletObjects3.length = 0;
gdjs.GameCode.GDBulletObjects4.length = 0;
gdjs.GameCode.GDBulletObjects5.length = 0;
gdjs.GameCode.GDBulletObjects6.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects1.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects2.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects3.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects4.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects5.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects6.length = 0;
gdjs.GameCode.GDCellObjects1.length = 0;
gdjs.GameCode.GDCellObjects2.length = 0;
gdjs.GameCode.GDCellObjects3.length = 0;
gdjs.GameCode.GDCellObjects4.length = 0;
gdjs.GameCode.GDCellObjects5.length = 0;
gdjs.GameCode.GDCellObjects6.length = 0;
gdjs.GameCode.GDCrackObjects1.length = 0;
gdjs.GameCode.GDCrackObjects2.length = 0;
gdjs.GameCode.GDCrackObjects3.length = 0;
gdjs.GameCode.GDCrackObjects4.length = 0;
gdjs.GameCode.GDCrackObjects5.length = 0;
gdjs.GameCode.GDCrackObjects6.length = 0;
gdjs.GameCode.GDRamObjects1.length = 0;
gdjs.GameCode.GDRamObjects2.length = 0;
gdjs.GameCode.GDRamObjects3.length = 0;
gdjs.GameCode.GDRamObjects4.length = 0;
gdjs.GameCode.GDRamObjects5.length = 0;
gdjs.GameCode.GDRamObjects6.length = 0;
gdjs.GameCode.GDXPBackObjects1.length = 0;
gdjs.GameCode.GDXPBackObjects2.length = 0;
gdjs.GameCode.GDXPBackObjects3.length = 0;
gdjs.GameCode.GDXPBackObjects4.length = 0;
gdjs.GameCode.GDXPBackObjects5.length = 0;
gdjs.GameCode.GDXPBackObjects6.length = 0;
gdjs.GameCode.GDXPFillObjects1.length = 0;
gdjs.GameCode.GDXPFillObjects2.length = 0;
gdjs.GameCode.GDXPFillObjects3.length = 0;
gdjs.GameCode.GDXPFillObjects4.length = 0;
gdjs.GameCode.GDXPFillObjects5.length = 0;
gdjs.GameCode.GDXPFillObjects6.length = 0;
gdjs.GameCode.GDLevelTextObjects1.length = 0;
gdjs.GameCode.GDLevelTextObjects2.length = 0;
gdjs.GameCode.GDLevelTextObjects3.length = 0;
gdjs.GameCode.GDLevelTextObjects4.length = 0;
gdjs.GameCode.GDLevelTextObjects5.length = 0;
gdjs.GameCode.GDLevelTextObjects6.length = 0;
gdjs.GameCode.GDLevelPanelObjects1.length = 0;
gdjs.GameCode.GDLevelPanelObjects2.length = 0;
gdjs.GameCode.GDLevelPanelObjects3.length = 0;
gdjs.GameCode.GDLevelPanelObjects4.length = 0;
gdjs.GameCode.GDLevelPanelObjects5.length = 0;
gdjs.GameCode.GDLevelPanelObjects6.length = 0;
gdjs.GameCode.GDLevelTitleObjects1.length = 0;
gdjs.GameCode.GDLevelTitleObjects2.length = 0;
gdjs.GameCode.GDLevelTitleObjects3.length = 0;
gdjs.GameCode.GDLevelTitleObjects4.length = 0;
gdjs.GameCode.GDLevelTitleObjects5.length = 0;
gdjs.GameCode.GDLevelTitleObjects6.length = 0;
gdjs.GameCode.GDPerkCardObjects1.length = 0;
gdjs.GameCode.GDPerkCardObjects2.length = 0;
gdjs.GameCode.GDPerkCardObjects3.length = 0;
gdjs.GameCode.GDPerkCardObjects4.length = 0;
gdjs.GameCode.GDPerkCardObjects5.length = 0;
gdjs.GameCode.GDPerkCardObjects6.length = 0;
gdjs.GameCode.GDPerkNameObjects1.length = 0;
gdjs.GameCode.GDPerkNameObjects2.length = 0;
gdjs.GameCode.GDPerkNameObjects3.length = 0;
gdjs.GameCode.GDPerkNameObjects4.length = 0;
gdjs.GameCode.GDPerkNameObjects5.length = 0;
gdjs.GameCode.GDPerkNameObjects6.length = 0;
gdjs.GameCode.GDPerkDescObjects1.length = 0;
gdjs.GameCode.GDPerkDescObjects2.length = 0;
gdjs.GameCode.GDPerkDescObjects3.length = 0;
gdjs.GameCode.GDPerkDescObjects4.length = 0;
gdjs.GameCode.GDPerkDescObjects5.length = 0;
gdjs.GameCode.GDPerkDescObjects6.length = 0;
gdjs.GameCode.GDSwapTextObjects1.length = 0;
gdjs.GameCode.GDSwapTextObjects2.length = 0;
gdjs.GameCode.GDSwapTextObjects3.length = 0;
gdjs.GameCode.GDSwapTextObjects4.length = 0;
gdjs.GameCode.GDSwapTextObjects5.length = 0;
gdjs.GameCode.GDSwapTextObjects6.length = 0;
gdjs.GameCode.GDSkipButtonObjects1.length = 0;
gdjs.GameCode.GDSkipButtonObjects2.length = 0;
gdjs.GameCode.GDSkipButtonObjects3.length = 0;
gdjs.GameCode.GDSkipButtonObjects4.length = 0;
gdjs.GameCode.GDSkipButtonObjects5.length = 0;
gdjs.GameCode.GDSkipButtonObjects6.length = 0;
gdjs.GameCode.GDSkipTextObjects1.length = 0;
gdjs.GameCode.GDSkipTextObjects2.length = 0;
gdjs.GameCode.GDSkipTextObjects3.length = 0;
gdjs.GameCode.GDSkipTextObjects4.length = 0;
gdjs.GameCode.GDSkipTextObjects5.length = 0;
gdjs.GameCode.GDSkipTextObjects6.length = 0;
gdjs.GameCode.GDRegrowthObjects1.length = 0;
gdjs.GameCode.GDRegrowthObjects2.length = 0;
gdjs.GameCode.GDRegrowthObjects3.length = 0;
gdjs.GameCode.GDRegrowthObjects4.length = 0;
gdjs.GameCode.GDRegrowthObjects5.length = 0;
gdjs.GameCode.GDRegrowthObjects6.length = 0;
gdjs.GameCode.GDRegionBannerObjects1.length = 0;
gdjs.GameCode.GDRegionBannerObjects2.length = 0;
gdjs.GameCode.GDRegionBannerObjects3.length = 0;
gdjs.GameCode.GDRegionBannerObjects4.length = 0;
gdjs.GameCode.GDRegionBannerObjects5.length = 0;
gdjs.GameCode.GDRegionBannerObjects6.length = 0;
gdjs.GameCode.GDRocketObjects1.length = 0;
gdjs.GameCode.GDRocketObjects2.length = 0;
gdjs.GameCode.GDRocketObjects3.length = 0;
gdjs.GameCode.GDRocketObjects4.length = 0;
gdjs.GameCode.GDRocketObjects5.length = 0;
gdjs.GameCode.GDRocketObjects6.length = 0;
gdjs.GameCode.GDBlastObjects1.length = 0;
gdjs.GameCode.GDBlastObjects2.length = 0;
gdjs.GameCode.GDBlastObjects3.length = 0;
gdjs.GameCode.GDBlastObjects4.length = 0;
gdjs.GameCode.GDBlastObjects5.length = 0;
gdjs.GameCode.GDBlastObjects6.length = 0;
gdjs.GameCode.GDLaserBeamObjects1.length = 0;
gdjs.GameCode.GDLaserBeamObjects2.length = 0;
gdjs.GameCode.GDLaserBeamObjects3.length = 0;
gdjs.GameCode.GDLaserBeamObjects4.length = 0;
gdjs.GameCode.GDLaserBeamObjects5.length = 0;
gdjs.GameCode.GDLaserBeamObjects6.length = 0;
gdjs.GameCode.GDPowerButtonObjects1.length = 0;
gdjs.GameCode.GDPowerButtonObjects2.length = 0;
gdjs.GameCode.GDPowerButtonObjects3.length = 0;
gdjs.GameCode.GDPowerButtonObjects4.length = 0;
gdjs.GameCode.GDPowerButtonObjects5.length = 0;
gdjs.GameCode.GDPowerButtonObjects6.length = 0;
gdjs.GameCode.GDPowerShadeObjects1.length = 0;
gdjs.GameCode.GDPowerShadeObjects2.length = 0;
gdjs.GameCode.GDPowerShadeObjects3.length = 0;
gdjs.GameCode.GDPowerShadeObjects4.length = 0;
gdjs.GameCode.GDPowerShadeObjects5.length = 0;
gdjs.GameCode.GDPowerShadeObjects6.length = 0;
gdjs.GameCode.GDGemObjects1.length = 0;
gdjs.GameCode.GDGemObjects2.length = 0;
gdjs.GameCode.GDGemObjects3.length = 0;
gdjs.GameCode.GDGemObjects4.length = 0;
gdjs.GameCode.GDGemObjects5.length = 0;
gdjs.GameCode.GDGemObjects6.length = 0;
gdjs.GameCode.GDGemMarkObjects1.length = 0;
gdjs.GameCode.GDGemMarkObjects2.length = 0;
gdjs.GameCode.GDGemMarkObjects3.length = 0;
gdjs.GameCode.GDGemMarkObjects4.length = 0;
gdjs.GameCode.GDGemMarkObjects5.length = 0;
gdjs.GameCode.GDGemMarkObjects6.length = 0;
gdjs.GameCode.GDGemPopupObjects1.length = 0;
gdjs.GameCode.GDGemPopupObjects2.length = 0;
gdjs.GameCode.GDGemPopupObjects3.length = 0;
gdjs.GameCode.GDGemPopupObjects4.length = 0;
gdjs.GameCode.GDGemPopupObjects5.length = 0;
gdjs.GameCode.GDGemPopupObjects6.length = 0;
gdjs.GameCode.GDDebrisObjects1.length = 0;
gdjs.GameCode.GDDebrisObjects2.length = 0;
gdjs.GameCode.GDDebrisObjects3.length = 0;
gdjs.GameCode.GDDebrisObjects4.length = 0;
gdjs.GameCode.GDDebrisObjects5.length = 0;
gdjs.GameCode.GDDebrisObjects6.length = 0;
gdjs.GameCode.GDSparkObjects1.length = 0;
gdjs.GameCode.GDSparkObjects2.length = 0;
gdjs.GameCode.GDSparkObjects3.length = 0;
gdjs.GameCode.GDSparkObjects4.length = 0;
gdjs.GameCode.GDSparkObjects5.length = 0;
gdjs.GameCode.GDSparkObjects6.length = 0;
gdjs.GameCode.GDCrosshairObjects1.length = 0;
gdjs.GameCode.GDCrosshairObjects2.length = 0;
gdjs.GameCode.GDCrosshairObjects3.length = 0;
gdjs.GameCode.GDCrosshairObjects4.length = 0;
gdjs.GameCode.GDCrosshairObjects5.length = 0;
gdjs.GameCode.GDCrosshairObjects6.length = 0;
gdjs.GameCode.GDCloudObjects1.length = 0;
gdjs.GameCode.GDCloudObjects2.length = 0;
gdjs.GameCode.GDCloudObjects3.length = 0;
gdjs.GameCode.GDCloudObjects4.length = 0;
gdjs.GameCode.GDCloudObjects5.length = 0;
gdjs.GameCode.GDCloudObjects6.length = 0;
gdjs.GameCode.GDGroundObjects1.length = 0;
gdjs.GameCode.GDGroundObjects2.length = 0;
gdjs.GameCode.GDGroundObjects3.length = 0;
gdjs.GameCode.GDGroundObjects4.length = 0;
gdjs.GameCode.GDGroundObjects5.length = 0;
gdjs.GameCode.GDGroundObjects6.length = 0;
gdjs.GameCode.GDHillsObjects1.length = 0;
gdjs.GameCode.GDHillsObjects2.length = 0;
gdjs.GameCode.GDHillsObjects3.length = 0;
gdjs.GameCode.GDHillsObjects4.length = 0;
gdjs.GameCode.GDHillsObjects5.length = 0;
gdjs.GameCode.GDHillsObjects6.length = 0;
gdjs.GameCode.GDSkyObjects1.length = 0;
gdjs.GameCode.GDSkyObjects2.length = 0;
gdjs.GameCode.GDSkyObjects3.length = 0;
gdjs.GameCode.GDSkyObjects4.length = 0;
gdjs.GameCode.GDSkyObjects5.length = 0;
gdjs.GameCode.GDSkyObjects6.length = 0;
gdjs.GameCode.GDDistanceTextObjects1.length = 0;
gdjs.GameCode.GDDistanceTextObjects2.length = 0;
gdjs.GameCode.GDDistanceTextObjects3.length = 0;
gdjs.GameCode.GDDistanceTextObjects4.length = 0;
gdjs.GameCode.GDDistanceTextObjects5.length = 0;
gdjs.GameCode.GDDistanceTextObjects6.length = 0;
gdjs.GameCode.GDBestTextObjects1.length = 0;
gdjs.GameCode.GDBestTextObjects2.length = 0;
gdjs.GameCode.GDBestTextObjects3.length = 0;
gdjs.GameCode.GDBestTextObjects4.length = 0;
gdjs.GameCode.GDBestTextObjects5.length = 0;
gdjs.GameCode.GDBestTextObjects6.length = 0;
gdjs.GameCode.GDGasTextObjects1.length = 0;
gdjs.GameCode.GDGasTextObjects2.length = 0;
gdjs.GameCode.GDGasTextObjects3.length = 0;
gdjs.GameCode.GDGasTextObjects4.length = 0;
gdjs.GameCode.GDGasTextObjects5.length = 0;
gdjs.GameCode.GDGasTextObjects6.length = 0;
gdjs.GameCode.GDGemTextObjects1.length = 0;
gdjs.GameCode.GDGemTextObjects2.length = 0;
gdjs.GameCode.GDGemTextObjects3.length = 0;
gdjs.GameCode.GDGemTextObjects4.length = 0;
gdjs.GameCode.GDGemTextObjects5.length = 0;
gdjs.GameCode.GDGemTextObjects6.length = 0;
gdjs.GameCode.GDGemsResultTextObjects1.length = 0;
gdjs.GameCode.GDGemsResultTextObjects2.length = 0;
gdjs.GameCode.GDGemsResultTextObjects3.length = 0;
gdjs.GameCode.GDGemsResultTextObjects4.length = 0;
gdjs.GameCode.GDGemsResultTextObjects5.length = 0;
gdjs.GameCode.GDGemsResultTextObjects6.length = 0;
gdjs.GameCode.GDOffsetButtonObjects1.length = 0;
gdjs.GameCode.GDOffsetButtonObjects2.length = 0;
gdjs.GameCode.GDOffsetButtonObjects3.length = 0;
gdjs.GameCode.GDOffsetButtonObjects4.length = 0;
gdjs.GameCode.GDOffsetButtonObjects5.length = 0;
gdjs.GameCode.GDOffsetButtonObjects6.length = 0;
gdjs.GameCode.GDOffsetTextObjects1.length = 0;
gdjs.GameCode.GDOffsetTextObjects2.length = 0;
gdjs.GameCode.GDOffsetTextObjects3.length = 0;
gdjs.GameCode.GDOffsetTextObjects4.length = 0;
gdjs.GameCode.GDOffsetTextObjects5.length = 0;
gdjs.GameCode.GDOffsetTextObjects6.length = 0;
gdjs.GameCode.GDHintTextObjects1.length = 0;
gdjs.GameCode.GDHintTextObjects2.length = 0;
gdjs.GameCode.GDHintTextObjects3.length = 0;
gdjs.GameCode.GDHintTextObjects4.length = 0;
gdjs.GameCode.GDHintTextObjects5.length = 0;
gdjs.GameCode.GDHintTextObjects6.length = 0;
gdjs.GameCode.GDWarningEdgeObjects1.length = 0;
gdjs.GameCode.GDWarningEdgeObjects2.length = 0;
gdjs.GameCode.GDWarningEdgeObjects3.length = 0;
gdjs.GameCode.GDWarningEdgeObjects4.length = 0;
gdjs.GameCode.GDWarningEdgeObjects5.length = 0;
gdjs.GameCode.GDWarningEdgeObjects6.length = 0;
gdjs.GameCode.GDPanelObjects1.length = 0;
gdjs.GameCode.GDPanelObjects2.length = 0;
gdjs.GameCode.GDPanelObjects3.length = 0;
gdjs.GameCode.GDPanelObjects4.length = 0;
gdjs.GameCode.GDPanelObjects5.length = 0;
gdjs.GameCode.GDPanelObjects6.length = 0;
gdjs.GameCode.GDGameOverTitleObjects1.length = 0;
gdjs.GameCode.GDGameOverTitleObjects2.length = 0;
gdjs.GameCode.GDGameOverTitleObjects3.length = 0;
gdjs.GameCode.GDGameOverTitleObjects4.length = 0;
gdjs.GameCode.GDGameOverTitleObjects5.length = 0;
gdjs.GameCode.GDGameOverTitleObjects6.length = 0;
gdjs.GameCode.GDResultTextObjects1.length = 0;
gdjs.GameCode.GDResultTextObjects2.length = 0;
gdjs.GameCode.GDResultTextObjects3.length = 0;
gdjs.GameCode.GDResultTextObjects4.length = 0;
gdjs.GameCode.GDResultTextObjects5.length = 0;
gdjs.GameCode.GDResultTextObjects6.length = 0;
gdjs.GameCode.GDBestResultTextObjects1.length = 0;
gdjs.GameCode.GDBestResultTextObjects2.length = 0;
gdjs.GameCode.GDBestResultTextObjects3.length = 0;
gdjs.GameCode.GDBestResultTextObjects4.length = 0;
gdjs.GameCode.GDBestResultTextObjects5.length = 0;
gdjs.GameCode.GDBestResultTextObjects6.length = 0;
gdjs.GameCode.GDRestartButtonObjects1.length = 0;
gdjs.GameCode.GDRestartButtonObjects2.length = 0;
gdjs.GameCode.GDRestartButtonObjects3.length = 0;
gdjs.GameCode.GDRestartButtonObjects4.length = 0;
gdjs.GameCode.GDRestartButtonObjects5.length = 0;
gdjs.GameCode.GDRestartButtonObjects6.length = 0;
gdjs.GameCode.GDRestartTextObjects1.length = 0;
gdjs.GameCode.GDRestartTextObjects2.length = 0;
gdjs.GameCode.GDRestartTextObjects3.length = 0;
gdjs.GameCode.GDRestartTextObjects4.length = 0;
gdjs.GameCode.GDRestartTextObjects5.length = 0;
gdjs.GameCode.GDRestartTextObjects6.length = 0;

gdjs.GameCode.eventsList162(runtimeScene);
gdjs.GameCode.GDTowerObjects1.length = 0;
gdjs.GameCode.GDTowerObjects2.length = 0;
gdjs.GameCode.GDTowerObjects3.length = 0;
gdjs.GameCode.GDTowerObjects4.length = 0;
gdjs.GameCode.GDTowerObjects5.length = 0;
gdjs.GameCode.GDTowerObjects6.length = 0;
gdjs.GameCode.GDTurretObjects1.length = 0;
gdjs.GameCode.GDTurretObjects2.length = 0;
gdjs.GameCode.GDTurretObjects3.length = 0;
gdjs.GameCode.GDTurretObjects4.length = 0;
gdjs.GameCode.GDTurretObjects5.length = 0;
gdjs.GameCode.GDTurretObjects6.length = 0;
gdjs.GameCode.GDBulletObjects1.length = 0;
gdjs.GameCode.GDBulletObjects2.length = 0;
gdjs.GameCode.GDBulletObjects3.length = 0;
gdjs.GameCode.GDBulletObjects4.length = 0;
gdjs.GameCode.GDBulletObjects5.length = 0;
gdjs.GameCode.GDBulletObjects6.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects1.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects2.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects3.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects4.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects5.length = 0;
gdjs.GameCode.GDMuzzleFlashObjects6.length = 0;
gdjs.GameCode.GDCellObjects1.length = 0;
gdjs.GameCode.GDCellObjects2.length = 0;
gdjs.GameCode.GDCellObjects3.length = 0;
gdjs.GameCode.GDCellObjects4.length = 0;
gdjs.GameCode.GDCellObjects5.length = 0;
gdjs.GameCode.GDCellObjects6.length = 0;
gdjs.GameCode.GDCrackObjects1.length = 0;
gdjs.GameCode.GDCrackObjects2.length = 0;
gdjs.GameCode.GDCrackObjects3.length = 0;
gdjs.GameCode.GDCrackObjects4.length = 0;
gdjs.GameCode.GDCrackObjects5.length = 0;
gdjs.GameCode.GDCrackObjects6.length = 0;
gdjs.GameCode.GDRamObjects1.length = 0;
gdjs.GameCode.GDRamObjects2.length = 0;
gdjs.GameCode.GDRamObjects3.length = 0;
gdjs.GameCode.GDRamObjects4.length = 0;
gdjs.GameCode.GDRamObjects5.length = 0;
gdjs.GameCode.GDRamObjects6.length = 0;
gdjs.GameCode.GDXPBackObjects1.length = 0;
gdjs.GameCode.GDXPBackObjects2.length = 0;
gdjs.GameCode.GDXPBackObjects3.length = 0;
gdjs.GameCode.GDXPBackObjects4.length = 0;
gdjs.GameCode.GDXPBackObjects5.length = 0;
gdjs.GameCode.GDXPBackObjects6.length = 0;
gdjs.GameCode.GDXPFillObjects1.length = 0;
gdjs.GameCode.GDXPFillObjects2.length = 0;
gdjs.GameCode.GDXPFillObjects3.length = 0;
gdjs.GameCode.GDXPFillObjects4.length = 0;
gdjs.GameCode.GDXPFillObjects5.length = 0;
gdjs.GameCode.GDXPFillObjects6.length = 0;
gdjs.GameCode.GDLevelTextObjects1.length = 0;
gdjs.GameCode.GDLevelTextObjects2.length = 0;
gdjs.GameCode.GDLevelTextObjects3.length = 0;
gdjs.GameCode.GDLevelTextObjects4.length = 0;
gdjs.GameCode.GDLevelTextObjects5.length = 0;
gdjs.GameCode.GDLevelTextObjects6.length = 0;
gdjs.GameCode.GDLevelPanelObjects1.length = 0;
gdjs.GameCode.GDLevelPanelObjects2.length = 0;
gdjs.GameCode.GDLevelPanelObjects3.length = 0;
gdjs.GameCode.GDLevelPanelObjects4.length = 0;
gdjs.GameCode.GDLevelPanelObjects5.length = 0;
gdjs.GameCode.GDLevelPanelObjects6.length = 0;
gdjs.GameCode.GDLevelTitleObjects1.length = 0;
gdjs.GameCode.GDLevelTitleObjects2.length = 0;
gdjs.GameCode.GDLevelTitleObjects3.length = 0;
gdjs.GameCode.GDLevelTitleObjects4.length = 0;
gdjs.GameCode.GDLevelTitleObjects5.length = 0;
gdjs.GameCode.GDLevelTitleObjects6.length = 0;
gdjs.GameCode.GDPerkCardObjects1.length = 0;
gdjs.GameCode.GDPerkCardObjects2.length = 0;
gdjs.GameCode.GDPerkCardObjects3.length = 0;
gdjs.GameCode.GDPerkCardObjects4.length = 0;
gdjs.GameCode.GDPerkCardObjects5.length = 0;
gdjs.GameCode.GDPerkCardObjects6.length = 0;
gdjs.GameCode.GDPerkNameObjects1.length = 0;
gdjs.GameCode.GDPerkNameObjects2.length = 0;
gdjs.GameCode.GDPerkNameObjects3.length = 0;
gdjs.GameCode.GDPerkNameObjects4.length = 0;
gdjs.GameCode.GDPerkNameObjects5.length = 0;
gdjs.GameCode.GDPerkNameObjects6.length = 0;
gdjs.GameCode.GDPerkDescObjects1.length = 0;
gdjs.GameCode.GDPerkDescObjects2.length = 0;
gdjs.GameCode.GDPerkDescObjects3.length = 0;
gdjs.GameCode.GDPerkDescObjects4.length = 0;
gdjs.GameCode.GDPerkDescObjects5.length = 0;
gdjs.GameCode.GDPerkDescObjects6.length = 0;
gdjs.GameCode.GDSwapTextObjects1.length = 0;
gdjs.GameCode.GDSwapTextObjects2.length = 0;
gdjs.GameCode.GDSwapTextObjects3.length = 0;
gdjs.GameCode.GDSwapTextObjects4.length = 0;
gdjs.GameCode.GDSwapTextObjects5.length = 0;
gdjs.GameCode.GDSwapTextObjects6.length = 0;
gdjs.GameCode.GDSkipButtonObjects1.length = 0;
gdjs.GameCode.GDSkipButtonObjects2.length = 0;
gdjs.GameCode.GDSkipButtonObjects3.length = 0;
gdjs.GameCode.GDSkipButtonObjects4.length = 0;
gdjs.GameCode.GDSkipButtonObjects5.length = 0;
gdjs.GameCode.GDSkipButtonObjects6.length = 0;
gdjs.GameCode.GDSkipTextObjects1.length = 0;
gdjs.GameCode.GDSkipTextObjects2.length = 0;
gdjs.GameCode.GDSkipTextObjects3.length = 0;
gdjs.GameCode.GDSkipTextObjects4.length = 0;
gdjs.GameCode.GDSkipTextObjects5.length = 0;
gdjs.GameCode.GDSkipTextObjects6.length = 0;
gdjs.GameCode.GDRegrowthObjects1.length = 0;
gdjs.GameCode.GDRegrowthObjects2.length = 0;
gdjs.GameCode.GDRegrowthObjects3.length = 0;
gdjs.GameCode.GDRegrowthObjects4.length = 0;
gdjs.GameCode.GDRegrowthObjects5.length = 0;
gdjs.GameCode.GDRegrowthObjects6.length = 0;
gdjs.GameCode.GDRegionBannerObjects1.length = 0;
gdjs.GameCode.GDRegionBannerObjects2.length = 0;
gdjs.GameCode.GDRegionBannerObjects3.length = 0;
gdjs.GameCode.GDRegionBannerObjects4.length = 0;
gdjs.GameCode.GDRegionBannerObjects5.length = 0;
gdjs.GameCode.GDRegionBannerObjects6.length = 0;
gdjs.GameCode.GDRocketObjects1.length = 0;
gdjs.GameCode.GDRocketObjects2.length = 0;
gdjs.GameCode.GDRocketObjects3.length = 0;
gdjs.GameCode.GDRocketObjects4.length = 0;
gdjs.GameCode.GDRocketObjects5.length = 0;
gdjs.GameCode.GDRocketObjects6.length = 0;
gdjs.GameCode.GDBlastObjects1.length = 0;
gdjs.GameCode.GDBlastObjects2.length = 0;
gdjs.GameCode.GDBlastObjects3.length = 0;
gdjs.GameCode.GDBlastObjects4.length = 0;
gdjs.GameCode.GDBlastObjects5.length = 0;
gdjs.GameCode.GDBlastObjects6.length = 0;
gdjs.GameCode.GDLaserBeamObjects1.length = 0;
gdjs.GameCode.GDLaserBeamObjects2.length = 0;
gdjs.GameCode.GDLaserBeamObjects3.length = 0;
gdjs.GameCode.GDLaserBeamObjects4.length = 0;
gdjs.GameCode.GDLaserBeamObjects5.length = 0;
gdjs.GameCode.GDLaserBeamObjects6.length = 0;
gdjs.GameCode.GDPowerButtonObjects1.length = 0;
gdjs.GameCode.GDPowerButtonObjects2.length = 0;
gdjs.GameCode.GDPowerButtonObjects3.length = 0;
gdjs.GameCode.GDPowerButtonObjects4.length = 0;
gdjs.GameCode.GDPowerButtonObjects5.length = 0;
gdjs.GameCode.GDPowerButtonObjects6.length = 0;
gdjs.GameCode.GDPowerShadeObjects1.length = 0;
gdjs.GameCode.GDPowerShadeObjects2.length = 0;
gdjs.GameCode.GDPowerShadeObjects3.length = 0;
gdjs.GameCode.GDPowerShadeObjects4.length = 0;
gdjs.GameCode.GDPowerShadeObjects5.length = 0;
gdjs.GameCode.GDPowerShadeObjects6.length = 0;
gdjs.GameCode.GDGemObjects1.length = 0;
gdjs.GameCode.GDGemObjects2.length = 0;
gdjs.GameCode.GDGemObjects3.length = 0;
gdjs.GameCode.GDGemObjects4.length = 0;
gdjs.GameCode.GDGemObjects5.length = 0;
gdjs.GameCode.GDGemObjects6.length = 0;
gdjs.GameCode.GDGemMarkObjects1.length = 0;
gdjs.GameCode.GDGemMarkObjects2.length = 0;
gdjs.GameCode.GDGemMarkObjects3.length = 0;
gdjs.GameCode.GDGemMarkObjects4.length = 0;
gdjs.GameCode.GDGemMarkObjects5.length = 0;
gdjs.GameCode.GDGemMarkObjects6.length = 0;
gdjs.GameCode.GDGemPopupObjects1.length = 0;
gdjs.GameCode.GDGemPopupObjects2.length = 0;
gdjs.GameCode.GDGemPopupObjects3.length = 0;
gdjs.GameCode.GDGemPopupObjects4.length = 0;
gdjs.GameCode.GDGemPopupObjects5.length = 0;
gdjs.GameCode.GDGemPopupObjects6.length = 0;
gdjs.GameCode.GDDebrisObjects1.length = 0;
gdjs.GameCode.GDDebrisObjects2.length = 0;
gdjs.GameCode.GDDebrisObjects3.length = 0;
gdjs.GameCode.GDDebrisObjects4.length = 0;
gdjs.GameCode.GDDebrisObjects5.length = 0;
gdjs.GameCode.GDDebrisObjects6.length = 0;
gdjs.GameCode.GDSparkObjects1.length = 0;
gdjs.GameCode.GDSparkObjects2.length = 0;
gdjs.GameCode.GDSparkObjects3.length = 0;
gdjs.GameCode.GDSparkObjects4.length = 0;
gdjs.GameCode.GDSparkObjects5.length = 0;
gdjs.GameCode.GDSparkObjects6.length = 0;
gdjs.GameCode.GDCrosshairObjects1.length = 0;
gdjs.GameCode.GDCrosshairObjects2.length = 0;
gdjs.GameCode.GDCrosshairObjects3.length = 0;
gdjs.GameCode.GDCrosshairObjects4.length = 0;
gdjs.GameCode.GDCrosshairObjects5.length = 0;
gdjs.GameCode.GDCrosshairObjects6.length = 0;
gdjs.GameCode.GDCloudObjects1.length = 0;
gdjs.GameCode.GDCloudObjects2.length = 0;
gdjs.GameCode.GDCloudObjects3.length = 0;
gdjs.GameCode.GDCloudObjects4.length = 0;
gdjs.GameCode.GDCloudObjects5.length = 0;
gdjs.GameCode.GDCloudObjects6.length = 0;
gdjs.GameCode.GDGroundObjects1.length = 0;
gdjs.GameCode.GDGroundObjects2.length = 0;
gdjs.GameCode.GDGroundObjects3.length = 0;
gdjs.GameCode.GDGroundObjects4.length = 0;
gdjs.GameCode.GDGroundObjects5.length = 0;
gdjs.GameCode.GDGroundObjects6.length = 0;
gdjs.GameCode.GDHillsObjects1.length = 0;
gdjs.GameCode.GDHillsObjects2.length = 0;
gdjs.GameCode.GDHillsObjects3.length = 0;
gdjs.GameCode.GDHillsObjects4.length = 0;
gdjs.GameCode.GDHillsObjects5.length = 0;
gdjs.GameCode.GDHillsObjects6.length = 0;
gdjs.GameCode.GDSkyObjects1.length = 0;
gdjs.GameCode.GDSkyObjects2.length = 0;
gdjs.GameCode.GDSkyObjects3.length = 0;
gdjs.GameCode.GDSkyObjects4.length = 0;
gdjs.GameCode.GDSkyObjects5.length = 0;
gdjs.GameCode.GDSkyObjects6.length = 0;
gdjs.GameCode.GDDistanceTextObjects1.length = 0;
gdjs.GameCode.GDDistanceTextObjects2.length = 0;
gdjs.GameCode.GDDistanceTextObjects3.length = 0;
gdjs.GameCode.GDDistanceTextObjects4.length = 0;
gdjs.GameCode.GDDistanceTextObjects5.length = 0;
gdjs.GameCode.GDDistanceTextObjects6.length = 0;
gdjs.GameCode.GDBestTextObjects1.length = 0;
gdjs.GameCode.GDBestTextObjects2.length = 0;
gdjs.GameCode.GDBestTextObjects3.length = 0;
gdjs.GameCode.GDBestTextObjects4.length = 0;
gdjs.GameCode.GDBestTextObjects5.length = 0;
gdjs.GameCode.GDBestTextObjects6.length = 0;
gdjs.GameCode.GDGasTextObjects1.length = 0;
gdjs.GameCode.GDGasTextObjects2.length = 0;
gdjs.GameCode.GDGasTextObjects3.length = 0;
gdjs.GameCode.GDGasTextObjects4.length = 0;
gdjs.GameCode.GDGasTextObjects5.length = 0;
gdjs.GameCode.GDGasTextObjects6.length = 0;
gdjs.GameCode.GDGemTextObjects1.length = 0;
gdjs.GameCode.GDGemTextObjects2.length = 0;
gdjs.GameCode.GDGemTextObjects3.length = 0;
gdjs.GameCode.GDGemTextObjects4.length = 0;
gdjs.GameCode.GDGemTextObjects5.length = 0;
gdjs.GameCode.GDGemTextObjects6.length = 0;
gdjs.GameCode.GDGemsResultTextObjects1.length = 0;
gdjs.GameCode.GDGemsResultTextObjects2.length = 0;
gdjs.GameCode.GDGemsResultTextObjects3.length = 0;
gdjs.GameCode.GDGemsResultTextObjects4.length = 0;
gdjs.GameCode.GDGemsResultTextObjects5.length = 0;
gdjs.GameCode.GDGemsResultTextObjects6.length = 0;
gdjs.GameCode.GDOffsetButtonObjects1.length = 0;
gdjs.GameCode.GDOffsetButtonObjects2.length = 0;
gdjs.GameCode.GDOffsetButtonObjects3.length = 0;
gdjs.GameCode.GDOffsetButtonObjects4.length = 0;
gdjs.GameCode.GDOffsetButtonObjects5.length = 0;
gdjs.GameCode.GDOffsetButtonObjects6.length = 0;
gdjs.GameCode.GDOffsetTextObjects1.length = 0;
gdjs.GameCode.GDOffsetTextObjects2.length = 0;
gdjs.GameCode.GDOffsetTextObjects3.length = 0;
gdjs.GameCode.GDOffsetTextObjects4.length = 0;
gdjs.GameCode.GDOffsetTextObjects5.length = 0;
gdjs.GameCode.GDOffsetTextObjects6.length = 0;
gdjs.GameCode.GDHintTextObjects1.length = 0;
gdjs.GameCode.GDHintTextObjects2.length = 0;
gdjs.GameCode.GDHintTextObjects3.length = 0;
gdjs.GameCode.GDHintTextObjects4.length = 0;
gdjs.GameCode.GDHintTextObjects5.length = 0;
gdjs.GameCode.GDHintTextObjects6.length = 0;
gdjs.GameCode.GDWarningEdgeObjects1.length = 0;
gdjs.GameCode.GDWarningEdgeObjects2.length = 0;
gdjs.GameCode.GDWarningEdgeObjects3.length = 0;
gdjs.GameCode.GDWarningEdgeObjects4.length = 0;
gdjs.GameCode.GDWarningEdgeObjects5.length = 0;
gdjs.GameCode.GDWarningEdgeObjects6.length = 0;
gdjs.GameCode.GDPanelObjects1.length = 0;
gdjs.GameCode.GDPanelObjects2.length = 0;
gdjs.GameCode.GDPanelObjects3.length = 0;
gdjs.GameCode.GDPanelObjects4.length = 0;
gdjs.GameCode.GDPanelObjects5.length = 0;
gdjs.GameCode.GDPanelObjects6.length = 0;
gdjs.GameCode.GDGameOverTitleObjects1.length = 0;
gdjs.GameCode.GDGameOverTitleObjects2.length = 0;
gdjs.GameCode.GDGameOverTitleObjects3.length = 0;
gdjs.GameCode.GDGameOverTitleObjects4.length = 0;
gdjs.GameCode.GDGameOverTitleObjects5.length = 0;
gdjs.GameCode.GDGameOverTitleObjects6.length = 0;
gdjs.GameCode.GDResultTextObjects1.length = 0;
gdjs.GameCode.GDResultTextObjects2.length = 0;
gdjs.GameCode.GDResultTextObjects3.length = 0;
gdjs.GameCode.GDResultTextObjects4.length = 0;
gdjs.GameCode.GDResultTextObjects5.length = 0;
gdjs.GameCode.GDResultTextObjects6.length = 0;
gdjs.GameCode.GDBestResultTextObjects1.length = 0;
gdjs.GameCode.GDBestResultTextObjects2.length = 0;
gdjs.GameCode.GDBestResultTextObjects3.length = 0;
gdjs.GameCode.GDBestResultTextObjects4.length = 0;
gdjs.GameCode.GDBestResultTextObjects5.length = 0;
gdjs.GameCode.GDBestResultTextObjects6.length = 0;
gdjs.GameCode.GDRestartButtonObjects1.length = 0;
gdjs.GameCode.GDRestartButtonObjects2.length = 0;
gdjs.GameCode.GDRestartButtonObjects3.length = 0;
gdjs.GameCode.GDRestartButtonObjects4.length = 0;
gdjs.GameCode.GDRestartButtonObjects5.length = 0;
gdjs.GameCode.GDRestartButtonObjects6.length = 0;
gdjs.GameCode.GDRestartTextObjects1.length = 0;
gdjs.GameCode.GDRestartTextObjects2.length = 0;
gdjs.GameCode.GDRestartTextObjects3.length = 0;
gdjs.GameCode.GDRestartTextObjects4.length = 0;
gdjs.GameCode.GDRestartTextObjects5.length = 0;
gdjs.GameCode.GDRestartTextObjects6.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
