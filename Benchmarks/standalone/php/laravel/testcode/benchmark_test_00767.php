<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyAssetsController
{
    public function tallyAssets(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        return response('', 302)->header('Location', (string)$data);
    }
}
