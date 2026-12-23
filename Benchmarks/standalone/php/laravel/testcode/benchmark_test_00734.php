<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreClinicsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tile = [];
        foreach (explode(',', (string) $userInput) as $paragraphRecord) { $tile[] = trim($paragraphRecord); }
        $data = implode(',', $tile);
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}
