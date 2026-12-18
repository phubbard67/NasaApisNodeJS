/*
 * Copyright (c) 2026 Paul Elliott Hubbard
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

import { GetTwoDigitStringFunc } from './commonModule.js';

const CurrentDate = new Date();

//---SsdCneos Vars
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

const NeoStartDate = `${CurrentDate.getFullYear()}-${strMonth}-${strDay}`;
const NeoEndDate = `${DateInSevenDays.getFullYear()}-${strMonthInSevenDays}-${strSevenDays}`;

const SsdCneosOptions = {
    //-------------------------------------------------JPL’s SBDB (Small-Body DataBase)
    //---Close Approach Data - "ATE: Aten Near-Earth asteroid orbits similar to that of 2062 Aten (a < 1.0 AU; Q > 0.983 AU)." -NASA JPL Small-Body Database API
    //---https://ssd-api.jpl.nasa.gov/doc/cad.html
    CADAten: `https://ssd-api.jpl.nasa.gov/cad.api?date-min=${NeoStartDate}&date-max=${NeoEndDate}&class=ATE&body=ALL`,
    //---Close Approach Data - "APO: Apollo Near-Earth asteroid orbits similar to that of 1862 Apollo (a > 1.0 AU; q < 1.017 AU)." -NASA JPL Small-Body Database API
    //---https://ssd-api.jpl.nasa.gov/doc/cad.html
    CADApollo: `https://ssd-api.jpl.nasa.gov/cad.api?date-min=${NeoStartDate}&date-max=${NeoEndDate}&class=APO&body=ALL`
}


async function GetCADAtenData(ApiKey) {
    const url = SsdCneosOptions.CADAten;//.replace('&api_key=', `&api_key=${ApiKey}`);
    const response = await fetch(url);

    const data = await response.json();

    if(data && data.data && data.data.length > 0) {
        console.log(`\n====================------------------------------------------> CADAten URL Attempted: ${url}`);
        console.log(`----->Aten Near-Earth asteroid orbits similar to that of 2062 Aten (a < 1.0 AU; Q > 0.983 AU).`);
        console.log(`------------> Aten Astroids are Earth Crossing Astroids. Some are potentially hazardous asteroids (PHAs)!!!`);
        console.log(`------------> ${data.data.length} Aten Class Asteroids are expected to pass close to Earth in the next 7 days!!!`);
        for(let i = 0; i < data.data.length; ++i) {
            const asteroid = data.data[i];
            //Use the H value and the au value to calculate the size of the asteroid and determine if it is a potentially hazardous asteroid (PHA).
            //          If the H value is less than 22 and the nominal approach distance (au) value is less than 0.05, then it is a potentially hazardous asteroid (PHA).
            if(asteroid[11] < 22 && asteroid[4] < 0.05) {
                console.log(`\n------------> Aten Astroid ID: ${asteroid[0]} IS POTENTIALLY HAZARDOUS (PHA) TO THE BODY OF CLOSE APPROACH!!!`);
                if(asteroid[11] == "Earth")
                {
                    console.log(`\n------------> AND THAT BODY IS EARTH!!!`);
                }
            }
            else
            {
                console.log(`\n------------> Aten Astroid ID: ${asteroid[0]} is NOT a Potentially Hazardous Asteroid (PHA). YOU ARE SAFE..for now.`);
            }
            console.log(`-------------------------> Asteroid ID: ${asteroid[0]}`);
            console.log(`---------------------------------------- Close Approach Date: ${asteroid[3]}`);
            console.log(`---------------------------------------- Body Of Close Approach: ${asteroid[10]}`);
            console.log(`---------------------------------------- Nominal Approach Distance (au): ${asteroid[4]}`);
            console.log(`---------------------------------------- Aboslute Magnitude (H): ${asteroid[11]}`);
            console.log(`---------------------------------------- Relative Velocity at Close Approach to ${asteroid[10]} (km/s): ${asteroid[7]}`);
        }
    }
    else
    {
        console.log(response.json().catch((error) => {
            console.log(`\n\====================------------------------------------------> CADAten URL Attempted: ${url}`);
            console.log(`------------> CADAten ERROR!!!`);
            console.log(error);
        }));
    }
}

async function GetCADApolloData(ApiKey) {
    const url = SsdCneosOptions.CADApollo;//.replace('&api_key=', `&api_key=${ApiKey}`);
    const response = await fetch(url);

    const data = await response.json();

    if(data && data.data && data.data.length > 0) {
        console.log(`\n====================------------------------------------------> CADApollo URL Attempted: ${url}`);
        console.log(`----->Apollo Near-Earth asteroid orbits similar to that of 2062 Apollo (a < 1.0 AU; Q > 0.983 AU).`);
        console.log(`------------> Apollo Astroids are EARTH CROSSING ASTEROIDS!!!`);
        console.log(`------------> ${data.data.length} Apollo Class Asteroids are expected to pass close to Earth in the next 7 days!!!`);
        for(let i = 0; i < data.data.length; ++i) {
            const asteroid = data.data[i];
                        //Use the H value and the au value to calculate the size of the asteroid and determine if it is a potentially hazardous asteroid (PHA).
            //          If the H value is less than 22 and the nominal approach distance (au) value is less than 0.05, then it is a potentially hazardous asteroid (PHA).
            if(asteroid[11] < 22 && asteroid[4] < 0.05) {
                console.log(`\n... --- ... !!------> Apollo Astroid ID: ${asteroid[0]} IS POTENTIALLY HAZARDOUS (PHA) TO THE BODY OF CLOSE APPROACH!!!`);
                if(asteroid[11] == "Earth")
                {
                    console.log(`\n-----------> AND THAT BODY IS EARTH!!!`);
                }
            }
            else
            {
                console.log(`\n------------> Apollo Astroid ID: ${asteroid[0]} is NOT a Potentially Hazardous Asteroid (PHA). YOU ARE SAFE..for now.`);
            }
            console.log(`-------------------------> Asteroid ID: ${asteroid[0]}`);
            console.log(`---------------------------------------- Close Approach Date: ${asteroid[3]}`);
            console.log(`---------------------------------------- Body Of Close Approach: ${asteroid[10]}`);
            console.log(`---------------------------------------- Nominal Approach Distance (au): ${asteroid[4]}`);
            console.log(`---------------------------------------- Aboslute Magnitude (H): ${asteroid[11]}`);
            console.log(`---------------------------------------- Relative Velocity at Close Approach to ${asteroid[10]} (km/s): ${asteroid[7]}`);
        }
    }
    else
    {
        console.log(response.json().catch((error) => {
            console.log(`\n\====================------------------------------------------> CADApollo URL Attempted: ${url}`);
            console.log(`------------> CADApollo ERROR!!!`);
            console.log(error);
        }));
    }
}

async function GetSsdCneosData(ApiKey) {
    await GetCADAtenData(ApiKey);
    await GetCADApolloData(ApiKey);
}

export const GetSsdCneosDataFunc = GetSsdCneosData;
export const GetCADAtenDataFunc = GetCADAtenData;
export const GetCADApolloDataFunc = GetCADApolloData;
