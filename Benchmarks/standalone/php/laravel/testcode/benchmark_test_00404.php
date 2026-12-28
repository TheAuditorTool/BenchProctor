<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldShipmentsController
{
    public function holdShipments(Request $request)
    {
        $userInput = $request->input('field', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $elementItem) { $parts[] = trim($elementItem); }
        $data = implode(',', $parts);
        $peerField = (string) $request->query('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $subjectPanel = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$subjectPanel . ';');
        return response()->json(['sort' => $peerField, 'result' => $result], 200);
    }
}
