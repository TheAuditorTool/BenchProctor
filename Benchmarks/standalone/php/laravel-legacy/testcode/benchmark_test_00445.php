<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateRefundsController
{
    public function duplicateRefunds(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $caption = (string)$data;
        if (strlen($caption) > 0 && in_array($caption[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $caption = "'" . $caption;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $caption) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
