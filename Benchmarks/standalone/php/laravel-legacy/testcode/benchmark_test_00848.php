<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferAssetsController
{
    public function transferAssets(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $sample = function ($panelLine): string { return trim((string) $panelLine); };
        $data = $sample($userInput);
        $partBlock = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($partBlock->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
