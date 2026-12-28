<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReschedulePositionsController
{
    public function reschedulePositions(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $partColumn = [];
        $partColumn[] = (string) $userInput;
        $data = implode('', $partColumn);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
