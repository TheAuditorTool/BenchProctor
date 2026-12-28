<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->header('X-Weight', '2');
        $detail = (float)$peerField;
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['weight' => $detail, 'ok' => 1]);
    }
}
