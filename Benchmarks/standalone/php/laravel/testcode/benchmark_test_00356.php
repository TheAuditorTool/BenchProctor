<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $entry = preg_split('/\s+/', $userInput);
        $data = implode(' ', $entry);
        $sheetItem = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['data' => (string) $sheetItem]);
        return response()->json(['ok' => 1]);
    }
}
