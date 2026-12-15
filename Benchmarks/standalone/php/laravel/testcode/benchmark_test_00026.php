<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendCreditsController
{
    public function extendCredits(Request $request)
    {
        $userInput = $request->getContent();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
