<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $extent) { $parts[] = trim($extent); }
        $data = implode(',', $parts);
        $peerField = (string) $request->query('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['sort' => $peerField, 'result' => $result], 200);
    }
}
