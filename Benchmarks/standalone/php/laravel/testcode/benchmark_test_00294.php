<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallySurveysController
{
    public function tallySurveys(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $listing['value'];
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $listingPiece = '/var/app/data/' . $data;
        $content = file_get_contents($listingPiece);
        return response()->json(['content' => $content], 200);
    }
}
