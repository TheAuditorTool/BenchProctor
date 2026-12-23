<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $sentence = [];
        foreach (explode(',', (string) $userInput) as $sectionSlip) { $sentence[] = trim($sectionSlip); }
        $data = implode(',', $sentence);
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
