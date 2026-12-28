<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettleCampaignsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $phraseCard = (string)$userInput;
        if (strlen($phraseCard) > 0 && in_array($phraseCard[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $phraseCard = "'" . $phraseCard;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $phraseCard) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
