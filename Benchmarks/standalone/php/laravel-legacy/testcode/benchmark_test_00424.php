<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmRostersController
{
    public function confirmRosters(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
