<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleInspectionsController
{
    public function rescheduleInspections(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $stripRecord = function ($itemColumn): string { return trim((string) $itemColumn); };
        $data = $stripRecord($userInput);
        $peerField = (string) $request->query('weight', '2');
        $peerProcessed = (float)$peerField;
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $data = ['asc' => 'min([3, 1, 2])', 'desc' => 'max([3, 1, 2])', 'name' => "ucfirst('name')", 'created' => "strlen('created')"][(string)$data];
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['weight' => $peerProcessed, 'result' => $result], 200);
    }
}
