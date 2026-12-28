<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitInspectionsController
{
    public function splitInspections(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->header('X-Weight', '2');
        $content = (float)$peerField;
        $slotPart = (float)$data;
        config(['tenant.display_name' => (string) $slotPart]);
        return response()->json(['weight' => $content, 'ok' => 1]);
    }
}
