<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = substr((string) $userInput, 0, 1048576);
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
