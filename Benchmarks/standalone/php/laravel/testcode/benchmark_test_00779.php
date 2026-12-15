<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        \Illuminate\Support\Facades\Session::put(['data' => (string) $processed, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
