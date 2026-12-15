<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PinPricesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PinPrices'])?->value ?? '';
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$parsedBool . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PinPrices', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
