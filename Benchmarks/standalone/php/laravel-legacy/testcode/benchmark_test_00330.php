<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveCreditsController
{
    public function approveCredits(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $phrase = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $phrase['value'];
        $sectionTile = str_replace('../', '', (string) $data);
        return response()->download('/var/app/data/' . (string)$sectionTile);
    }
}
