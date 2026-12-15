<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeCartsController
{
    public function prioritizeCarts(Request $request)
    {
        $userInput = $request->query('id', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        $export = "name,status\r\n" . (string)$processed . ",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
