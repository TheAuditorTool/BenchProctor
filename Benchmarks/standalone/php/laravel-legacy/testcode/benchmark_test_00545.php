<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseVisitsController
{
    public function pauseVisits(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $field = function ($chunkSlip): string { return trim((string) $chunkSlip); };
        $data = $field($userInput);
        $peerField = (string) $request->query('weight', '2');
        $peerProcessed = (float)$peerField;
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['weight' => $peerProcessed, 'result' => $result], 200);
    }
}
