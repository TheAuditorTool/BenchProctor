<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateAssetsController
{
    public function duplicateAssets(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $topic = explode(',', (string) $userInput);
        $textPart = [];
        while (count($topic)) { $textPart[] = trim(array_shift($topic)); }
        $data = implode(',', $textPart);
        \Illuminate\Support\Facades\Cookie::queue('__Host-session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
