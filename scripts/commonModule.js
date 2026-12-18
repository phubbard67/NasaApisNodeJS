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

//----------------------------------------------Helper Functions
function GetTwoDigitString(nNumberToConver)
{
    if(nNumberToConver < 10)
    {
       return `0${nNumberToConver}`;
    }
    else
    {
        return `${nNumberToConver}`
    }
}

function ErrorPrint(error){
    console.log("\n... --- ...    !!!!!!!!---------???? Portland... We have problem ????--------!!!!!!!!    ... --- ...\n");
    console.log(error);
}

function PrintHeader(strHeader)
{
    console.log(`\n\n====================------------------------------------------> ${strHeader}`);
}

function PrintNoDataFound(dataType)
{
    console.log(`------------> NO ${dataType} RETURED!!!`);
}

function PrintSectionID(sectionName, sectionID)
{
    console.log(`\n-------------------------> ${sectionName} ID: ${sectionID}`);
}

function PrintSectionLink(sectionName, sectionLink)
{
    console.log(`---------------------------------------- ${sectionName} Link: ${sectionLink}`);
}

module.exports = {
    GetTwoDigitStringFunc: GetTwoDigitString,
    ErrorPrintFunc: ErrorPrint,
    PrintHeaderFunc: PrintHeader, 
    PrintNoDataFoundFunc: PrintNoDataFound, 
    PrintSectionIDFunc: PrintSectionID, 
    PrintSectionLinkFunc: PrintSectionLink
}