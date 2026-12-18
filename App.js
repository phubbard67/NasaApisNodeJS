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

const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;
const strIndexHtml = "/public/pages/index.html";
const strAsteroidNeoWsHtml = "/public/pages/asteroidneows.html";
const strDonkiHtml = "/public/pages/donki.html";

//------------------------Start the server
const OpenSesMe = () => {
    try{
        app.get('/', (req, res) => {
            const option = {
                root : path.join(__dirname)
            }
            
            app.use(express.static('public')); //Let the server know to use static pages, like images and .css files.

            res.sendFile(strIndexHtml, option, (error) => {
                if(error)
                {
                    common.ErrorPrintFunc(error);
                }
                else{
                    console.log(`${strIndexHtml} is served to http://localhost:${PORT}`);
                }
            });
        });

        app.get('/asteroidneows.html', (req, res) => {
            const option = {
                root : path.join(__dirname)
            }
            
            app.use(express.static('public')); //Let the server know to use static pages, like images and .css files.

            res.sendFile(strAsteroidNeoWsHtml, option, (error) => {
                if(error)
                {
                    common.ErrorPrintFunc(error);
                }
                else{
                    console.log(`${strAsteroidNeoWsHtml} is served to http://localhost:${PORT}`);
                }
            });
        });

        app.get('/donki.html', (req, res) => {
            const option = {
                root : path.join(__dirname)
            }

            app.use(express.static('public'));

            res.sendFile(strDonkiHtml, option, (error) => {
                if(error)
                {
                    common.ErrorPrintFunc(error);
                }
                else{
                    console.log(`${strDonkiHtml} is served to http://localhost:${PORT}`);
                }
            });
        });

        app.listen(PORT, (error) => {
            if(error){
                common.ErrorPrintFunc(error);
            }
            else{
                console.log(`The App is now live at http://localhost:${PORT}`);
            }
        });
    }catch(error){
        common.ErrorPrintFunc(error);
    }
}


//----------------------------------------------Global Vars
const fs = require('fs');
const ini = require('ini');
const common = require('./scripts/commonModule');
const AsteroidNeoWs = require('./scripts/AsteroidNeoWs');
const DONKI = require('./scripts/DONKI');
const SsdCneos = require('./scripts/SsdCneos');
const CurrentDate = new Date();
 
//--------------------Main App Functionality 
try{
    console.clear();
    console.log("\n\n\n\n\n\n\nSpace is left somewhat intentionally somewhat empty\n\n\n\n\n\n\n");
    console.log(`<---------===============================---------> THE DATA STARTS HERE <---------=============================---------->`)
    console.log(`\n====Date: \n--------> ${CurrentDate}\n\n\n`);

    ApiKey = "";
    try{
        //Get the API File data:
        // NOTE: 
        //  IF you want to create your own .ini file:
        //      First, create the file and call it something like 'my_api_keys.ini' and place it 
        //        one folder location up from the App.js file (../my_api_keys.ini)
        //      Then, obtain an API key at https://api.nasa.gov
        //      Next, put the following code inside the my_api_keys.ini file to work with this API
        //          [NASA_API]
        //          API_KEY='yourApiKeyGoesBetweenTheseQuotes'
        //  ELSE you do not wish to make an INI file:
        //          You can remove the ini file code and copy your api key directly into the ApiKey var 
        //          by replacing ApiDatabase.NASA_API.API_KEY with the API key string in between 
        //          quotes. Example ApiKey = 'yourApiKeyGoesBetweenTheseQuotes'. 

        const config = fs.readFileSync("../my_api_keys.ini", "utf-8");
        const ApiDatabase = ini.parse(config)
    
        ApiKey = ApiDatabase.NASA_API.API_KEY;
        console.log(`API KEY FOUND: ${ApiKey}`);
    }
    catch(error)
    {
        console.log("NO API KEY FOUND: Demo Key used instead (DEMO_KEY). \nPlease set a key in App.js if you want more data pulls above the Demo rate limits.")
        if(ApiKey == "")
        {
            ApiKey = "DEMO_KEY";
        }
    }
    
    //AstriodNeoWs-----
    // FROM api.nasa.gov:
    // "Asteroids - NeoWs
    //     NeoWs (Near Earth Object Web Service) is a RESTful web service for near earth Asteroid information. 
    //     With NeoWs a user can: search for Asteroids based on their closest approach date to Earth, 
    //     lookup a specific Asteroid with its NASA JPL small body id, as well as browse the overall data-set.
    //     Data-set: All the data is from the NASA JPL Asteroid team (http://neo.jpl.nasa.gov/).
    //     This API is maintained by SpaceRocks Team: David Greenfield, Arezu Sarvestani, Jason English and Peter Baunach."
    AsteroidNeoWs.GetAllAsteroidNeoWsDataFunc(ApiKey);

    //DONKI-----
    // FROM api.nasa.gov
    // "DONKI
    //      The Space Weather Database Of Notifications, Knowledge, Information (DONKI) 
    //      is a comprehensive on-line tool for space weather forecasters, scientists, 
    //      and the general space science community. DONKI chronicles the daily interpretations of 
    //      space weather observations, analysis, models, forecasts, and notifications provided by 
    //      the Space Weather Research Center (SWRC), comprehensive knowledge-base search functionality 
    //      to support anomaly resolution and space science research, intelligent linkages, relationships, 
    //      cause-and-effects between space weather activities and comprehensive webservice API access to 
    //      information stored in DONKI."
    DONKI.GetDONKIDataFunc(ApiKey);

    //From api.nasa.gov:
    // "SsdCneos
    //      The Small-Body Database (SBDB) and Close Approach Data (CAD) web services provide access to 
    //      data on asteroids and comets. The SBDB service provides access to the orbital and physical 
    //      parameters of all known small bodies, while the CAD service provides access to close approach 
    //      data for all known small bodies."
    SsdCneos.GetSsdCneosDataFunc(ApiKey);

    ///TODO: Started working on a GUI using HTML, CSS and W3Schools, and I created a localhost express server.
    //        Just uncomment and go to http://localhost:3000/ in any browser from the 
    //        computer you are running the server / code on to see the page progress. 
    //OpenSesMe();


}catch(error){
    common.ErrorPrintFunc(error);
}
