/*
 * Copyright (c) 2025, 2026 Paul Elliott Hubbard
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * Licensed under the MIT License: https://opensource.org/license/mit/
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
 */

//-----------This Node module calls data from 
//------        From all available DONKI Space Weather APIs
//------        at this time, and displays some data of 
//------        of interest. Its just a demo... for now. 
//----------------------------------------------Global Vars
import common from './commonModule.js';
const CurrentDate = new Date();
const nDay = CurrentDate.getDate();
const strDay = common.GetTwoDigitStringFunc(nDay);
const nMonth = CurrentDate.getMonth() + 1;
const strMonth = common.GetTwoDigitStringFunc(nMonth);

//--------------------------------------DONKI Vars
const DateSevenDaysAgo = new Date();
DateSevenDaysAgo.setDate(CurrentDate.getDate() - 7);
const nSevenDays = DateSevenDaysAgo.getDate();
const strSevenDays = common.GetTwoDigitStringFunc(nSevenDays);
const nMonthSevenDaysAgo = DateSevenDaysAgo.getMonth() + 1;
const strMonthSevenDaysAgo = common.GetTwoDigitStringFunc(nMonthSevenDaysAgo);
const DONKIEndDate = `${CurrentDate.getFullYear()}-${strMonth}-${strDay}`;
const DONKIStartDate = `${DateSevenDaysAgo.getFullYear()}-${strMonthSevenDaysAgo}-${strSevenDays}`;

//-------InterPlanetary Shock Specific Vars
const DateAboutOneYearAgo = new Date();
DateAboutOneYearAgo.setDate(CurrentDate.getDate() - 60);

//------Solar Flare Specific Vars
const DateThirtyDaysAgo = new Date();
DateThirtyDaysAgo.setDate(CurrentDate.getDate() - 30);
const DONKIThirtyDayStartDate = `${DateThirtyDaysAgo.getFullYear()}-${common.GetTwoDigitStringFunc(DateThirtyDaysAgo.getMonth() + 1)}-${common.GetTwoDigitStringFunc(DateThirtyDaysAgo.getDate())}`
const DONKIThirtyDayEndDate = `${CurrentDate.getFullYear()}-${strMonth}-${strDay}`;

//----------------------------DONKI APIs
const DONKIAPIs = {
    //-------------------------------------------------DONKI
    //---DONKI - CME (Coronal Mass Ejection) for the past 7 days. 
    ApiDONKICME: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/CME?startDate=${DONKIStartDate}&endDate=${DONKIEndDate}&api_key=`,
    //---DONKI - CME (Coronal Mass Ejection) Analysis for the past 7 days
    ApiDONKILookup: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/CMEAnalysis?startDate=${DONKIStartDate}&endDate=${DONKIEndDate}&mostAccurateOnly=true&speed=500&halfAngle=30&catalog=ALL&api_key=`,
    //---DONKI - GeoMagnetic Storms (GST) for the past 7 days
    ApiDONKIGST: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/GST?startDate=${DONKIStartDate}&endDate=${DONKIEndDate}&api_key=`,
    //---DONKI - Interplanetary Shock (IPS) for the past 7 days
    ApiDONKIIPS: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/IPS?startDate=${DONKIThirtyDayStartDate}&endDate=${DONKIThirtyDayEndDate}&api_key=`,
    //---DONKI - Solar Flare (FLR) for the past 30 days
    ApiDONKIFLR: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/FLR?startDate=${DONKIThirtyDayStartDate}&endDate=${DONKIThirtyDayEndDate}&api_key=`,
    //---DONKI - Solar Energetic Particles (SEP) for the past 30 days
    ApiDONKISEP: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/SEP?startDate=${DONKIThirtyDayStartDate}&endDate=${DONKIThirtyDayEndDate}&api_key=`,
    //---DONKI - Magnetopause Crossing (MPC) for the past 30 days
    ApiDONKIMPC: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/MPC?startDate=${DONKIThirtyDayStartDate}&endDate=${DONKIThirtyDayEndDate}&api_key=`,
    //---DONKI - Radiation Belt Enhancement (RBE) for the past 30 days
    ApiDONKIRBE: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/RBE?startDate=${DONKIThirtyDayStartDate}&endDate=${DONKIThirtyDayEndDate}&api_key=`,
    //---DONKI - Height Speed Stream (HSS) for the past 30 days
    ApiDONKIHSS: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/HSS?startDate=${DONKIThirtyDayStartDate}&endDate=${DONKIThirtyDayEndDate}&api_key=`,
    //---DONKI - WSA+EnlilSimulation for the past 30 days
    ApiDONKIWsaElilSimulation: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/WSAEnlilSimulations?startDate=${DONKIStartDate}&endDate=${DONKIEndDate}&api_key=`,
    //---DONKI - DONKI Notifactions for the past 30 days
    ApiDONKINotifications: `https://ccmc.gsfc.nasa.gov/DONKI-API/get/notifications?startDate=${DONKIStartDate}&endDate=${DONKIEndDate}&api_key=`,
}

async function GetDONKINotifications(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKINotifications}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`DONKI NOTIFICATION API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();

        common.PrintHeaderFunc("DONKI Notifcation API Data for the Past Seven Days");
        console.log(`Notifications Data Start Time: ${DONKIStartDate}`);
        console.log(`Notifications Data End Time: ${DONKIEndDate}\n`);

        if (Array.isArray(body) && body.length > 0) {
            const Messages = body;
            for (const Message in Messages) {
                if (body.hasOwnProperty.call(Messages, Message)) {
                    const MessageData = Messages[Message];

                    console.log("\n!!!!!!!!!!!!!!!!!!!!!!!!!--------------------------------------------------->>>>>>>>>>>>>>> DONKI NOTIFICATION FOUND")
                    if (MessageData.messageType) {
                        console.log(`\n------------------> Notification Type: ${MessageData.messageType}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("NOTIFICATION TYPE");
                    }
                    if (MessageData.messageID) {
                        console.log(`\n------------------> Notification Id: ${MessageData.messageID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("NOTIFICATION ID");
                    }
                    if (MessageData.messageURL) {
                        console.log(`\n------------------> Notification URL: ${MessageData.messageURL}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("NOTIFICATION URL");
                    }
                    if (MessageData.messageIssueTime) {
                        console.log(`\n------------------> Notification Timestamp: ${MessageData.messageIssueTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("NOTIFICATION TIMESTAMP");
                    }
                    if (MessageData.messageBody && MessageData.messageBody.length > 4) {
                        console.log(`--> Notification:\n ${MessageData.messageBody}`)
                    }
                    else {
                        common.PrintNoDataFoundFunc("NOTIFICATION BODY");
                        console.log(`\n`)
                    }

                }
            }
        }
        else {
            console.log("NO DONKI NOTIFICATION DATA RETURNED")
        }

    } catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`DONKI NOTIFICATION API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKICME(ApiKey) {

    try {
        const url = `${DONKIAPIs.ApiDONKICME}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`CME API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();

        common.PrintHeaderFunc("DONKI Coronal Mass Ejections API Data for the Past Seven Days\n");
        console.log(`CME Data Start Time: ${DONKIStartDate}`);
        console.log(`CME Data End Time: ${DONKIEndDate}\n`);

        if (Array.isArray(body) && body.length > 0) {
            const CMEData = body;
            for (const CMEActivity in CMEData) {
                if (body.hasOwnProperty.call(CMEData, CMEActivity)) {
                    console.log("--------------------------------> Coronal Mass Ejection Found");
                    const CMEActivityData = CMEData[CMEActivity];

                    if (CMEActivityData.activityID) {
                        console.log(`--- CME Activity ID: ${CMEActivityData.activityID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME ACTIVITY ID");
                    }

                    if (CMEActivityData.submissionTime) {
                        console.log(`--- CME Submission Time: ${CMEActivityData.submissionTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME SUBMISSION TIME");
                    }

                    if (CMEActivityData.link) {
                        console.log(`--- CME Link: ${CMEActivityData.link}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME LINK");
                    }

                    if (CMEActivityData.note) {
                        console.log(`\nNOTE: \n    ${CMEActivityData.note}\n`);
                        console.log(`----------->\n`)
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME NOTE");
                    }
                }
            }
        }
        else {
            console.log("NO DATA RETURNED FOR CME");
        }
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`CME API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKIGST(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKIGST}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`GST API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();

        common.PrintHeaderFunc("DONKI GeoMagnectic Storm API Data for the Past Seven Days");
        console.log(`GST Data Start Time: ${DONKIStartDate}`);
        console.log(`GST Data End Time: ${DONKIEndDate}\n`);

        if (Array.isArray(body) && body.length > 0) {
            const GSTData = body;
            let nCount = 0;

            for (const GeoMagneticStorm in GSTData) {
                if (GSTData.hasOwnProperty.call(GSTData, GeoMagneticStorm)) {
                    console.log("-----------------------> GeoMagnetic Storm Found");
                    let GeoStormData = GSTData[GeoMagneticStorm];

                    if (GeoStormData.gstID) {
                        console.log(`--- GeoMagnetic Storm ID: ${GeoStormData.gstID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc(`GEO STORM ID`);
                    }

                    if (GeoStormData.startTime) {
                        console.log(`--- GeoMagnetic Storm Start Time: ${GeoStormData.startTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc(`GEO STORM START TIME`);
                    }

                    if (GeoStormData.link) {
                        console.log(`--------------- Link to Event Information: ${GeoStormData.link}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc(`GEO STORM LINK`);
                    }

                    console.log(`\nEvents Related to the Storm by Event ID:`);
                    if (GSTData[GeoMagneticStorm].linkedEvents) {

                        const RelatedEvents = GSTData[GeoMagneticStorm].linkedEvents;

                        if (Array.isArray(RelatedEvents) && RelatedEvents.length > 0) {
                            for (const GSTEvent in RelatedEvents) {
                                if (RelatedEvents.hasOwnProperty.call(RelatedEvents, GSTEvent)) {
                                    if (RelatedEvents[GSTEvent].activityID) {
                                        console.log(`---- Event ID: ${RelatedEvents[GSTEvent].activityID}`);
                                    }
                                    else {
                                        common.PrintNoDataFoundFunc("RELATED GEO STORM EVENT ACTIVITY ID");
                                    }
                                }
                            }
                        }
                        nCount++;
                        common.PrintSectionLinkFunc(`GeoMagnetic Storm`, `${GeoStormData.link}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc(`GEO STORM LINK`);
                    }

                }
            }
            console.log(`------------------------------------------- Number of GeoMagnetic Storms Returned for the Past 7 Days: ${nCount}`);
        }
        else {
            console.log("\nNO GST DATA RETURNED FOR THE LAST 7 DAYS\n")
        }

    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`GST API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKICMEAnalysis(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKILookup}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`CME ANALYSIS API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();

        common.PrintHeaderFunc("DONKI Coronal Mass Ejections Analysis API Data for the Past Seven Days");
        console.log(`CME Data Start Time: ${DONKIStartDate}`);
        console.log(`CME Data End Time: ${DONKIEndDate}\n`);

        if (Array.isArray(body) && body.length > 0) {
            const CMEData = body;
            for (const CMEActivity in CMEData) {
                //Example Return data: 
                // time21_5: '2025-12-08T04:41Z',
                // latitude: 11,
                // longitude: 11,
                // halfAngle: 34,
                // speed: 767,
                // type: 'C',
                // isMostAccurate: true,
                // associatedCMEID: '2025-12-08T01:38:00-CME-001',
                // associatedCMEstartTime: '2025-12-08T01:38Z',
                // note: 'Measurement based on fit in STEREO A COR2 with visible source location.',
                // associatedCMELink: 'https://webtools.ccmc.gsfc.nasa.gov/DONKI/view/CME/43340/-1',
                // catalog: 'M2M_CATALOG',
                // featureCode: 'LE',
                // dataLevel: '0',
                // measurementTechnique: 'SWPC_CAT',
                // imageType: 'running difference',
                // tilt: null,
                // minorHalfWidth: null,
                // speedMeasuredAtHeight: null,
                // submissionTime: '2025-12-08T14:16Z',
                // versionId: 1,
                // link: 
                if (body.hasOwnProperty.call(CMEData, CMEActivity)) {
                    console.log("------------------------------------------------------- CME ANALYSIS FOUND");
                    let CMEEntry = CMEData[CMEActivity];

                    if (CMEEntry.associatedCMEID) {
                        console.log(`-------------> CME ID: ${CMEEntry.associatedCMEID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME ID");
                    }

                    if (CMEEntry.time21_5) {
                        console.log(`--- CME Time: ${CMEEntry.time21_5}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME TIME");
                    }

                    if (CMEEntry.note) {
                        console.log(`--- CME Note:\n\t ${CMEEntry.note}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME NOTE");
                    }

                    if (CMEEntry.associatedCMELink) {
                        console.log(`--- CME ASSOCIATED LINK`);
                        console.log(`-------------------> ${CMEEntry.associatedCMELink}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("ASSOCIATED LINK");
                    }

                    if (CMEEntry.link) {
                        console.log(`--- CME LINK`);
                        console.log(`-------------------> ${CMEEntry.link}\n`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("CME LINK");
                        console.log("\n\n");
                    }
                }
            }
        }
        else {
            console.log("\nNO CME ANALYSIS INFORMATION WAS RETURED FOR THE LAST 7 DAYS\n")
        }
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`CME ANALYSIS API RESPONSE ERROR: ${error}`);
    }
}

async function GetIPSData(ApiKey) {
    //---IPS Data Return entry example
    // catalog: 'M2M_CATALOG',
    // activityID: '2025-10-11T08:42:00-IPS-001',
    // location: 'Earth',
    // eventTime: '2025-10-11T08:42Z',
    // submissionTime: '2025-10-14T18:13Z',
    // versionId: 2,
    // link: 'https://webtools.ccmc.gsfc.nasa.gov/DONKI/view/IPS/41701/-1',
    // instruments: [ [Object], [Object] ],
    // linkedEvents: [ [Object] ],
    // sentNotifications: null
    try {
        const url = `${DONKIAPIs.ApiDONKIIPS}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`IPS API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();

        if (Array.isArray(body) && body.length > 0) {

            let IPSBody = body;

            //Print that data! 
            common.PrintHeaderFunc("DONKI Interplanetary Shock (IPS) API Data for the Past 30 Days");
            console.log(`DONKI IPS Data Start Date: ${DONKIThirtyDayStartDate}`);
            console.log(`DONKI IPS Data End Date: ${DONKIThirtyDayEndDate}\n`);

            if (Array.isArray(IPSBody) && IPSBody.length > 0) {
                for (const IPSEntry of IPSBody) {
                    if (IPSBody.hasOwnProperty.call(IPSBody, IPSEntry)) {
                        const CurrentEntry = IPSBody[IPSEntry];
                        if (CurrentEntry.activityID) {
                            console.log(`----------------------------------> Interplanetary Shock ID: ${CurrentEntry.activityID}`);
                        }
                        else {
                            common.PrintNoDataFoundFunc("NO ACTIVITY ID RETURNED");
                        }

                        if (CurrentEntry.catalog) {
                            console.log(`----- Interplanetary Shock Catalog: ${CurrentEntry.catalog}`);
                        }
                        else {
                            common.PrintNoDataFoundFunc("CATALOG INFORMATION");
                        }

                        if (CurrentEntry.location) {
                            console.log(`----- Interplanetary Shock Location: ${CurrentEntry.location}`);
                        }
                        else {
                            common.PrintNoDataFoundFunc("LOCATION INFORMATION");
                        }

                        if (CurrentEntry.eventTime) {
                            console.log(`----- Interplanetary Shock Event Time: ${CurrentEntry.eventTime}`);
                        }
                        else {
                            common.PrintNoDataFoundFunc("EVENT TIME INFORMATION");
                        }

                        if (CurrentEntry.submissionTime) {
                            console.log(`----- Interplanetary Shock Submission Time: ${CurrentEntry.submissionTime}`);
                        }
                        else {
                            common.PrintNoDataFoundFunc("NO SUBMISSION TIME INFORMATION");
                        }

                        if (CurrentEntry.link) {
                            console.log(`---------------------------------------- Interplanetary Shock Link: ${CurrentEntry.link}\n`);
                        }
                        else {
                            common.PrintNoDataFoundFunc("LINK INFORMATION");
                        }
                    }
                }
            }
        }
        else {
            console.log("\nNO IPS DATA FOR THE PAST 30 DAYS!!!\n");
        }

    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`IPS API RESPONSE ERROR: ${error.status} : ${error.statusText}`);
    }
}

async function GetSolarFlareData(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKIFLR}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`SOLAR FLARE API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
        //-----EXAMPLE Solar Flare Data return
        // flrID: '2025-10-17T18:55:00-FLR-001',
        // catalog: 'M2M_CATALOG',
        // instruments: [ [Object] ],
        // beginTime: '2025-10-17T18:55Z',
        // peakTime: '2025-10-17T19:05Z',
        // endTime: '2025-10-17T19:12Z',
        // classType: 'M1.1',
        // sourceLocation: 'N24W80',
        // activeRegionNum: 14246,
        // note: '',
        // submissionTime: '2025-10-17T20:14Z',
        // versionId: 1,
        // link: 'https://webtools.ccmc.gsfc.nasa.gov/DONKI/view/FLR/41854/-1',
        // linkedEvents: null,
        // sentNotifications: null

        common.PrintHeaderFunc("DONKI Solar Flare (FLR) API Data for the Past 30 Days");
        console.log(`DONKI FLR Data Start Date: ${DONKIThirtyDayStartDate}`);
        console.log(`DONKI FLR Data End Date: ${DONKIThirtyDayEndDate}`);

        if (Array.isArray(body) && body.length > 0) {
            const SolarFlareData = body;
            for (const SolarFlares in SolarFlareData) {
                if (SolarFlareData.hasOwnProperty.call(SolarFlareData, SolarFlares)) {
                    if (SolarFlareData[SolarFlares].flrID) {
                        common.PrintSectionIDFunc("Solar Flare", `${SolarFlareData[SolarFlares].flrID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SOLAR FLARE ID");
                    }

                    if (SolarFlareData[SolarFlares].submissionTime) {
                        console.log(`-- Solar Flare Submission Time: ${SolarFlareData[SolarFlares].submissionTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SUBMISSION TIME");
                    }

                    if (SolarFlareData[SolarFlares].catalog) {
                        console.log(`--- Solar Flare Catalog: ${SolarFlareData[SolarFlares].catalog}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SOLAR FLARE CATALOG");
                    }

                    if (SolarFlareData[SolarFlares].classType) {
                        console.log(`--- Solar Flare Class Type: ${SolarFlareData[SolarFlares].classType}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SOLAR FLARE CLASS TYPE");
                    }

                    if (SolarFlareData[SolarFlares].instruments && SolarFlareData[SolarFlares].instruments.length > 0) {
                        const SolarFlareInstruments = SolarFlareData[SolarFlares].instruments;
                        for (const Instrument in SolarFlareInstruments) {
                            if (SolarFlareInstruments.hasOwnProperty.call(SolarFlareInstruments, Instrument)) {
                                if (SolarFlareInstruments[Instrument].displayName) {
                                    console.log(`--- Instrument Associated With the Solar Flare: ${SolarFlareInstruments[Instrument].displayName}`);
                                }
                                else {
                                    common.PrintNoDataFoundFunc("INSTRUMENT NAME");
                                }
                            }

                        }
                    }
                    else {
                        common.PrintNoDataFoundFunc("NO SOLAR FLARE INSTRUMENTS");
                    }

                    if (SolarFlareData[SolarFlares].beginTime) {
                        console.log(`--- Solar Flare Start Time: ${SolarFlareData[SolarFlares].beginTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("BEGIN TIME");
                    }

                    if (SolarFlareData[SolarFlares].peakTime) {
                        console.log(`--- Solar Flare Peak Time: ${SolarFlareData[SolarFlares].peakTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("PEAK TIME");
                    }

                    if (SolarFlareData[SolarFlares].endTime) {
                        console.log(`--- Solar Flare End Time: ${SolarFlareData[SolarFlares].endTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("END TIME");
                    }

                    if (SolarFlareData[SolarFlares].link) {
                        common.PrintSectionLinkFunc("Solar Flare", `${SolarFlareData[SolarFlares].link}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("LINK");
                    }
                }
            }
        }
        else {
            console.log("NO SOLAR FLARE DATA FOR THE PAST 30 DAYS!!!");
        }

    } catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`SOLAR FLARE API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKISEPData(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKISEP}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`SEP API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
        common.PrintHeaderFunc("DONKI Solar Energetic Particle (SEP) API Data for the Past 30 Days");
        console.log(`DONKI SEP Data Start Date: ${DONKIThirtyDayStartDate}`);
        console.log(`DONKI SEP Data End Date: ${DONKIThirtyDayEndDate}`);

        if (Array.isArray(body) && body.length > 0) {
            //Example Body Returned
            // ====================------------------------------------------> DONKI Solar Energetic Particle (SEP) API Data for the Past 30 Days
            // DONKI SEP Data Start Date: 2026-01-21
            // DONKI SEP Data End Date: 2026-02-20
            // [
            //   {
            //     sepID: '2026-01-21T03:00:00-SEP-001',
            //     eventTime: '2026-01-21T03:00Z',
            //     instruments: [ [Object] ],
            //     submissionTime: '2026-01-21T03:14Z',
            //     versionId: 1,
            //     link: 'https://webtools.ccmc.gsfc.nasa.gov/DONKI/view/SEP/44107/-1',
            //     linkedEvents: [ [Object], [Object], [Object] ],
            //     sentNotifications: [ [Object], [Object], [Object], [Object] ]
            //   }
            // ]
            const SEPBody = body;

            for (const SEP in SEPBody) {
                if (SEPBody.hasOwnProperty.call(SEPBody, SEP)) {
                    if (SEPBody[SEP].sepID) {
                        common.PrintSectionIDFunc("Solar Energetic Particle", `${SEPBody[SEP].sepID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SEP ID");
                    }
                    if (SEPBody[SEP].eventTime) {
                        console.log(`--- SEP Event Time: ${SEPBody[SEP].eventTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SEP EVENT TIME");
                    }
                    if (SEPBody[SEP].submissionTime) {
                        console.log(`--- SEP Submission Time: ${SEPBody[SEP].submissionTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SEP SUBMISSION TIME");
                    }
                    if (SEPBody[SEP].link) {
                        common.PrintSectionLinkFunc("Solar Energetic Particle", `${SEPBody[SEP].link}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("SEP LINK");
                    }
                }
            }
        }
        else {
            console.log("\nNO SEP DATA FOR THE PAST 30 DAYS!!!\n");
        }
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`SEP API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKIMPC(ApiKey) {
    ///--------------Example MPC Body Returned
    // [
    //   {
    //     mpcID: '2026-10-04T07:26:00-MPC-001',
    //     eventTime: '2026-10-04T07:26Z',
    //     instruments: [ [Object] ],
    //     link: 'https://ccmc.gsfc.nasa.gov/DONKI/view/MPC/48953/-1',
    //     linkedEvents: [ [Object], [Object] ],
    //     sentNotifications: [ [Object] ],
    //     submissionTime: '2026-10-04T12:30Z',
    //     versionId: 1
    //   },
    //   {
    //     mpcID: '2026-10-10T15:33:00-MPC-001',
    //     eventTime: '2026-10-10T15:33Z',
    //     instruments: [ [Object] ],
    //     link: 'https://ccmc.gsfc.nasa.gov/DONKI/view/MPC/49060/-1',
    //     linkedEvents: [ [Object], [Object] ],
    //     sentNotifications: [ [Object] ],
    //     submissionTime: '2026-10-10T15:41Z',
    //     versionId: 1
    //   }
    // ]
    // -------Example MPC Sub opbject / MPC instance returned. 
    // {
    //   mpcID: '2026-10-04T07:26:00-MPC-001',
    //   eventTime: '2026-10-04T07:26Z',
    //   instruments: [ { displayName: 'MODEL: SWMF' } ],
    //   link: 'https://ccmc.gsfc.nasa.gov/DONKI/view/MPC/48953/-1',
    //   linkedEvents: [
    //     { activityID: '2026-10-03T23:40:00-HSS-001' },
    //     { activityID: '2026-10-03T23:41:00-IPS-001' }
    //   ],
    //   sentNotifications: [
    //     {
    //       messageID: '20261004-AL-001',
    //       messageIssueTime: '2026-10-04T12:40Z',
    //       messageURL: 'https://ccmc.gsfc.nasa.gov/DONKI/view/Alert/48954/1'
    //     }
    //   ],
    //   submissionTime: '2026-10-04T12:30Z',
    //   versionId: 1
    // }
    try {
        const url = `${DONKIAPIs.ApiDONKIMPC}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`MPC API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
        common.PrintHeaderFunc("DONKI Magnetopause Crossing (MPC) API Data for the Past 30 Days");
        console.log(`DONKI MPC Data Start Date: ${DONKIThirtyDayStartDate}`);
        console.log(`DONKI MPC Data End Date: ${DONKIThirtyDayEndDate}`);

        if (Array.isArray(body) && body.length > 0) {
            const MPCBody = body;
            console.log(`\nNumber of MPC Events Returned: ${MPCBody.length}\n`);

            for (const MPC in MPCBody) {
                if (MPCBody.hasOwnProperty.call(MPCBody, MPC)) {
                    if (MPCBody[MPC].mpcID) {
                        common.PrintSectionIDFunc("Magnetopause Crossing", `${MPCBody[MPC].mpcID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("MPC ID");
                    }
                    if (MPCBody[MPC].eventTime) {
                        console.log(`--- MPC Event Time: ${MPCBody[MPC].eventTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("MPC EVENT TIME");
                    }
                    if (MPCBody[MPC].submissionTime) {
                        console.log(`--- MPC Submission Time: ${MPCBody[MPC].submissionTime}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("MPC SUBMISSION TIME");
                    }
                    if (MPCBody[MPC].link) {
                        common.PrintSectionLinkFunc("Magnetopause Crossing", `${MPCBody[MPC].link}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("MPC LINK");
                    }
                }
            }
        }
        else {
            console.log("\nNO MPC DATA FOR THE PAST 30 DAYS!!!\n");
        }
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`MPC API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKIRBE(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKIRBE}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`RBE API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
        common.PrintHeaderFunc("DONKI Radiation Belt Enhancement (RBE) API Data for the Past 30 Days");
        console.log(`DONKI RBE Data Start Date: ${DONKIThirtyDayStartDate}`);
        console.log(`DONKI RBE Data End Date: ${DONKIThirtyDayEndDate}`);

        if (Array.isArray(body) && body.length > 0) {
            const RBEBody = body;
            console.log(`\nNumber of RBE Events Returned: ${RBEBody.length}\n`);

            for (const RBE in RBEBody) {
                if (RBEBody.hasOwnProperty.call(RBEBody, RBE)) {
                    if (RBEBody[RBE].rbeID) {
                        common.PrintSectionIDFunc("Radiation Belt Enhancement", `${RBEBody[RBE].rbeID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("RBE ID");
                    }
                    if (RBEBody[RBE].eventTime) {
                        console.log(`--- RBE Event Time: ${RBEBody[RBE].eventTime}`);
                    }
                    else{
                        common.PrintNoDataFoundFunc("RBE Event Time");
                    }
                }
            }
        }
                else {
            console.log("\nNO RBE DATA FOR THE PAST 30 DAYS!!!\n");
        }
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`RBE API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKIHSS(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKIHSS}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`HSS API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
        common.PrintHeaderFunc("DONKI Height Speed Stream (HSS) API Data for the Past 30 Days");
        console.log(`DONKI HSS Data Start Date: ${DONKIThirtyDayStartDate}`);
        console.log(`DONKI HSS Data End Date: ${DONKIThirtyDayEndDate}`);

        if (Array.isArray(body) && body.length > 0) {
            const HSSBody = body;
            console.log(`\nNumber of HSS Events Returned: ${HSSBody.length}\n`);

            for (const HSS in HSSBody) {
                if (HSSBody.hasOwnProperty.call(HSSBody, HSS)) {
                    if (HSSBody[HSS].hssID) {
                        common.PrintSectionIDFunc("Height Speed Stream", `${HSSBody[HSS].hssID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("HSS ID");
                    }
                    if (HSSBody[HSS].eventTime) {
                        console.log(`--- HSS Event Time: ${HSSBody[HSS].eventTime}`);
                    }
                    else{
                        common.PrintNoDataFoundFunc("HSS Event Time");
                    }
                }
            }
        }
        else {
            console.log("\nNO HSS DATA FOR THE PAST 30 DAYS!!!\n");
        }
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`HSS API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKIWsaElilSimulation(ApiKey) {
    try {
        const url = `${DONKIAPIs.ApiDONKIWsaElilSimulation}${ApiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            common.ErrorPrintFunc(`WSA+Enlil Simulation API RESPONSE ERROR: ${response.status} : ${response.statusText}`);
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();

        common.PrintHeaderFunc("DONKI WSA+Enlil Simulation API Data for the Past 7 Days");
        console.log(`DONKI WSA+Enlil Simulation Data Start Date: ${DONKIStartDate}`);
        console.log(`DONKI WSA+Enlil Simulation Data End Date: ${DONKIEndDate}`);

        if (Array.isArray(body) && body.length > 0) {
            const WSAElilBody = body;
            console.log(`\nNumber of WSA+Enlil Simulation Events Returned: ${WSAElilBody.length}\n`);

            for (const WSAELIL in WSAElilBody) {
                if (WSAElilBody.hasOwnProperty.call(WSAElilBody, WSAELIL)) {
                    if (WSAElilBody[WSAELIL].simulationID) {
                        common.PrintSectionIDFunc("WSA+Enlil Simulation", `${WSAElilBody[WSAELIL].simulationID}`);
                    }
                    else {
                        common.PrintNoDataFoundFunc("WSA+Enlil Simulation ID");
                    }
                    if (WSAElilBody[WSAELIL].modelCompletionTime) {
                        console.log(`--- WSA+Enlil Simulation Model Completion Time: ${WSAElilBody[WSAELIL].modelCompletionTime}`);
                    }
                    else{
                        common.PrintNoDataFoundFunc("WSA+Enlil Simulation Model Completion Time");
                    }
                }
            }
        }
        else {
            console.log("\nNO WSA+Enlil Simulation DATA FOR THE PAST 7 DAYS!!!\n");
        } 
    }
    catch (error) {
        common.ErrorPrintFunc(error);
        throw new Error(`WSA+Enlil Simulation API RESPONSE ERROR: ${error}`);
    }
}

async function GetDONKIData(ApiKey) {
    await GetDONKINotifications(ApiKey);
    await GetDONKICME(ApiKey);
    await GetDONKICMEAnalysis(ApiKey);
    await GetDONKIGST(ApiKey);
    await GetIPSData(ApiKey);
    await GetSolarFlareData(ApiKey);
    //TODO: Finish Solar Energetic Particle (SEP) API
    await GetDONKISEPData(ApiKey);
    //TODO: Finish Magnetopause Crossing (MPC) API
    await GetDONKIMPC(ApiKey);
    //TODO: Finish Radiation Belt Enhancement (RBE) API
    await GetDONKIRBE(ApiKey);
    //TODO: Finish Height Speed Stream (HSS) API
    await GetDONKIHSS(ApiKey);
    //TODO: Finish WSA+EnlilSimulation API
    await GetDONKIWsaElilSimulation(ApiKey);

}

export {
    GetDONKIData as GetDONKIDataFunc,
    GetDONKINotifications as GetDONKINotificationsFunc,
    GetDONKICME as GetDONKICMEFunc,
    GetDONKIGST as GetDONKIGSTFunc,
    GetIPSData as GetDONKIIPSFunc,
    GetSolarFlareData as GetDONKIFLRFunc,
    GetDONKISEPData as GetDONKISEPFunc
};
