<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendParcelsController
{
    public function extendParcels(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = "{$userInput}";
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
