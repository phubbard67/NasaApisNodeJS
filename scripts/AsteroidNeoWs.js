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
//------        From all available AsteroidNeoWs APIs
//------        at this time, and displays some data of 
//------        of interest. Its just a demo... for now. 
//----------------------------------------------Global Vars
import { GetTwoDigitStringFunc, PrintNoDataFoundFunc, ErrorPrintFunc } from './commonModule.js';
const CurrentDate = new Date();

//---AsteroidNeoWs Vars
const DateInSevenDays = new Date();
DateInSevenDays.setDate(CurrentDate.getDate() + 7);

let nDay = CurrentDate.getDate();
let strDay = GetTwoDigitStringFunc(nDay);
let nMonth = CurrentDate.getMonth() + 1;
let strMonth = GetTwoDigitStringFunc(nMonth);

let nSevenDays = DateInSevenDays.getDate();
let strSevenDays = GetTwoDigitStringFunc(nSevenDays);
let nMonthInSevenDays = DateInSevenDays.getMonth() + 1;
let strMonthInSevenDays = GetTwoDigitStringFunc(nMonthInSevenDays);

const AsteroidStartDate = `${CurrentDate.getFullYear()}-${strMonth}-${strDay}`;
const AsteroidEndDate = `${DateInSevenDays.getFullYear()}-${strMonthInSevenDays}-${strSevenDays}`;

//---AsteroidNeoWs Lookup Vars
//----I am using PKNine as the default asteroid
//     for no other reason than it is the default 
//     that NASA uses. 
let AsteroidPKNine = '3542519'

const AsteroidNeoWsOptions = {
    //-------------------------------------------------Asteroid NeoWs
    //---AsteroidNeoWs - Feed
    ApiAsteroidNeoWsFeed: `https://api.nasa.gov/neo/rest/v1/feed?start_date=${AsteroidStartDate}&end_date=${AsteroidEndDate}&api_key=`,
    //---AsteroidNeoWs - Lookup by Asteroid ID
    ApiAsteroidNeoWsLookup: `https://api.nasa.gov/neo/rest/v1/neo/${AsteroidPKNine}?api_key=`,
    //---AsteroidNeoWs - Browse all NEO data
    ApiAsteroidNeoWsBrowse: `https://api.nasa.gov/neo/rest/v1/neo/browse?api_key=`
}

async function GetAsteroidNeoWsFeed(ApiKey) 
{
    //======================Get the Asteriod Feed Information
    //TODO: Change the rest of the functions to use fetch instead of request, since request is deprecated.
    try
    {
        const url = `${AsteroidNeoWsOptions.ApiAsteroidNeoWsFeed}${ApiKey}`;
        const response = await fetch(url);

        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
        console.log("\n\n====================-------------------------------------> AsteroidNeoWs Feed API Data for the Next Seven Days>\n");
            //Read out all Near Earth Ojects found
            if (body) {
                let AsteroidFeedBody = body;

                if (AsteroidFeedBody.element_count) {
                    const nNumberOfNEOs = AsteroidFeedBody.element_count;
                    console.log(`   Number of Asteroids of interest in the Next 7 Days: ${nNumberOfNEOs}`);
                    var NearEarthObjects = Object.values(body.near_earth_objects);
                    let dates = Object.keys(body.near_earth_objects);

                    //Sort the NearEarthObjects by date, so that they are in order of the date of close approach to Earth.
                    // I used an insertion sort algorithm here, since the number of dates is small and it is a simple algorithm to implement.
                    const len = dates.length;

                    for (let i = 1; i < len; i++) {
                            const dateKey = parseInt(dates[i].substring(dates[i].length - 2));
                            const dateValue = dates[i];
                            const asteraoidValue = NearEarthObjects[i];

                            let j = i - 1;

                            while (j >= 0 && parseInt(dates[j].substring(dates[j].length - 2)) > dateKey) {
                                dates[j + 1] = dates[j];
                                NearEarthObjects[j + 1] = NearEarthObjects[j];
                                j--;
                            }
                            NearEarthObjects[j + 1] = asteraoidValue;
                            dates[j + 1] = dateValue;
                    }
                    
                    let month = dates[0].substring(5, 7);
                    console.log(`\n\n========================================-->MONTH: ${month}`);
                    for (let i = 0; i < dates.length; ++i) {
                        month = NearEarthObjects[i][0].close_approach_data[0].close_approach_date.substring(5, 7);
                        
                        if(i > 0 && month != dates[i - 1].substring(5, 7))
                        {
                            console.log(`\n\n========================================-->MONTH: ${month}`);
                        }

                        console.log(`--------------------------------------===================--------->NEO List for Date: -> ${NearEarthObjects[i][0].close_approach_data[0].close_approach_date}`);
                        
                        for(let j = 0; j < NearEarthObjects[i].length; ++j)
                        {
                            if(NearEarthObjects[i][j].is_potentially_hazardous_asteroid == true) {
                                console.log(`\n... --- ...   vvvvvvvvvvvvvvv!!POTENTIALLY HAZARDOUS TO EARTH!!vvvvvvvvvvvvvvv    ... --- ...`);

                                console.log(`\n----->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Asteroid Name: ${NearEarthObjects[i][j].name}`);
                                 if(NearEarthObjects[i][j].close_approach_data && NearEarthObjects[i][j].close_approach_data.length > 0)
                                {
                                    for(let k = 0; k < NearEarthObjects[i][j].close_approach_data.length; ++k)
                                    {
                                        console.log(`----- Planet of Close Approach: ${NearEarthObjects[i][j].close_approach_data[k].orbiting_body}`);
                                        console.log(`----- Time of Close Approach to ${NearEarthObjects[i][j].close_approach_data[k].orbiting_body}: ${NearEarthObjects[i][j].close_approach_data[k].close_approach_date_full}\n`);
                                    }
                                }
                                
                                console.log(`... --- ...     ^^^^^^^^^^^^^^^^POTENTIALLY HAZARDOUS TO EARTH^^^^^^^^^^^^^^^^    ... --- ...\n`);
                            }
                            else {
                                console.log(`\n----->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Asteroid Name: ${NearEarthObjects[i][j].name}`);
                                console.log(`--- Asteroid Potentially Hazardous: ${NearEarthObjects[i][j].is_potentially_hazardous_asteroid}\n`);

                                if(NearEarthObjects[i][j].close_approach_data && NearEarthObjects[i][j].close_approach_data.length > 0)
                                {
                                    for(let k = 0; k < NearEarthObjects[i][j].close_approach_data.length; ++k)
                                    {
                                        console.log(`----- Planet of Close Approach: ${NearEarthObjects[i][j].close_approach_data[k].orbiting_body}`);
                                        console.log(`----- Time of Close Approach to ${NearEarthObjects[i][j].close_approach_data[k].orbiting_body}: ${NearEarthObjects[i][j].close_approach_data[k].close_approach_date_full}\n`);
                                    }
                                }
                            }
                        }
                    }
                }
                else {
                    PrintNoDataFoundFunc("NO ELEMENT COUNT FOUND FOR ASTEROIDNEOWS FEED API");
                }
            }
            else {
                PrintNoDataFoundFunc("NO BODY RETURNED FOR ASTEROIDNEOWS FEED API");
            }
    }
    catch (error) {
        ErrorPrintFunc(error);
    }
}
    //===End Asteroid Feed


async function GetAsteroidByDesignation(ApiKey, nDesignation) 
{
    let bNoDesignation = false;
    var ApiAsteroidNeoWsLookup = AsteroidNeoWsOptions.ApiAsteroidNeoWsLookup;

    if (Number.isFinite(Number(nDesignation)) && String(nDesignation).length > 0) {
       ApiAsteroidNeoWsLookup = `https://api.nasa.gov/neo/rest/v1/neo/${nDesignation}?api_key=`;
    }
    else{
        bNoDesignation = true;
        nDesignation = AsteroidPKNine;
    }

    try
    {
        //======================Get A particular Asteroid
        const url = `${ApiAsteroidNeoWsLookup}${ApiKey}`;
        const CurrentCeresInformation = await fetch(url);

        if(!CurrentCeresInformation.ok) {
            throw new Error(`HTTP error! status: ${CurrentCeresInformation.status} : ${CurrentCeresInformation.statusText}`);
        }

        const body = await CurrentCeresInformation.json();

        if (body) 
        {
            //Break up the data
            console.log("\n\n====================-------------------------------------> AsteroidNeoWs Search API Data>\n");
            if(bNoDesignation)
            {
                console.log(`- You did not pass in an asteroid designation number, or the number string was invalid, so PKNine (Designation: ${AsteroidPKNine}) is being used by default.`);
                console.log(`- There are various ways to look up different small body designations here: https://ssd.jpl.nasa.gov/tools/`);
                }
                console.log(`Asteroid FOUND: ${nDesignation}`);
                console.log(`Asteroid Name: ${body.name}\nPotentially Hazardous to Earth: ${body.is_potentially_hazardous_asteroid}`);
        }
    }
    catch (error) 
    {
        ErrorPrintFunc(error);
    }
    //===End Get A Particular Asteroid
}

async function GetAsteroidNeoWsData(ApiKey) 
{
    //======================Browse all AsteroidNeoWs Data
    try
    {
        const url = `${AsteroidNeoWsOptions.ApiAsteroidNeoWsBrowse}${ApiKey}`;
        const response = await fetch(url);

        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status} : ${response.statusText}`);
        }

        const body = await response.json();
            console.log("\n\n====================-------------------------------------> AsteroidNeoWs Browse API Data>\n");
            //Read out all Near Earth
            //  Ojects found
            if (body.page.size) {
                const nNumberOfNEOs = body.page.size;
                console.log(`Asteroids Returned from the Browse API:`);
                console.log(`   Number of Asteroids: ${nNumberOfNEOs}`);
                if (body.near_earth_objects) {
                    const NearEarthObjects = body.near_earth_objects;
                    for (let i = 0; i < nNumberOfNEOs; ++i) {
                        try {
                            const isHazardous = NearEarthObjects[i].is_potentially_hazardous_asteroid;
                            if (isHazardous == true) {
                                console.log(`\n... --- ...    vvvvvvvvvvvvvvvv!!POTENTIALLY HAZARDOUS TO EARTH!!vvvvvvvvvvvvvvvv    ... --- ...\n`);
                                if (NearEarthObjects && NearEarthObjects[i] && NearEarthObjects.length > i && NearEarthObjects[i].name) {
                                    console.log(`----- Asteroid Name: ${NearEarthObjects[i].name}`);
                                }
                                else {
                                    PrintNoDataFoundFunc("ASTEROID NAME");
                                }

                                if (NearEarthObjects[i].close_approach_data && NearEarthObjects[i].close_approach_data[0].close_approach_date) {
                                    const PotentialCloseCallDates = NearEarthObjects[i].close_approach_data;
                                    let dateBuff = PotentialCloseCallDates[0].close_approach_date;
                                    let approchYearBuffer = dateBuff.substring(0, 4);
                                    let intYearBuffer = parseInt(approchYearBuffer);

                                    let j = 0;
                                    while (intYearBuffer < CurrentDate.getFullYear()) {
                                        if (PotentialCloseCallDates[j] && PotentialCloseCallDates.length > j && PotentialCloseCallDates[j].close_approach_date) {
                                            dateBuff = PotentialCloseCallDates[j].close_approach_date;
                                            approchYearBuffer = dateBuff.substring(0, 4);
                                            intYearBuffer = parseInt(approchYearBuffer);
                                            j++;
                                        }
                                        else {
                                            PrintNoDataFoundFunc("CLOSE APPROACH DATE")
                                        }
                                    }
                                    console.log(`----- Next Planet of Close Approach: ${PotentialCloseCallDates[j].orbiting_body}`);
                                    console.log(`----- Date of Close Approach to ${PotentialCloseCallDates[j].orbiting_body}: ${PotentialCloseCallDates[j].close_approach_date_full}\n`);
                                    console.log(`... --- ...        ^^^^^^^^^^^^^^POTENTIALLY HAZARDOUS TO EARTH^^^^^^^^^^^^^^    ... --- ...\n`);
                                }
                                else {
                                    PrintNoDataFoundFunc("CLOSE APPROACH DATA");
                                }
                            }
                            else {
                                if (NearEarthObjects[i].name) {
                                    console.log(`----- Asteroid Name: ${NearEarthObjects[i].name}`);
                                    console.log(`--- Potentially Hazardous to Earth: ${isHazardous}\n`);
                                }
                            }
                        }
                        catch {
                            PrintNoDataFoundFunc("ASTEROID HAZARD DATA");
                        }

                    }
                }
                else {
                    PrintNoDataFoundFunc("NEAR EARTH OBJECTS");
                }
            }
            else {
                PrintNoDataFoundFunc("ASTEROIDNEOWS API DATA");
            }
    }
    catch (error) {
        ErrorPrintFunc(error);
    }
    //===End Browse all AsteroidNeoWs Data
}

async function GetAllAsteroidNeoWsData(ApiKey)
{
    await GetAsteroidNeoWsData(ApiKey);
    await GetAsteroidByDesignation(ApiKey, '3542518');
    await GetAsteroidByDesignation(ApiKey, '');
    await GetAsteroidNeoWsFeed(ApiKey);
}

export const GetAllAsteroidNeoWsDataFunc = GetAllAsteroidNeoWsData;
export const GetAsteroidNeoWsDataFunc = GetAsteroidNeoWsData;
export const GetAsteroidByDesignationFunc = GetAsteroidByDesignation;
export const GetAsteroidNeoWsFeedFunc = GetAsteroidNeoWsFeed;