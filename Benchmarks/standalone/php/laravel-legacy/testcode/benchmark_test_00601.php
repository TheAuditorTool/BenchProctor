<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HoldAssetsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:HoldAssets'])?->value ?? '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $block): string => strtoupper($block[0]), (string) $userInput);
        $partLot = random_bytes(12);
        $caption = '';
        $memo = openssl_encrypt((string)$data, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $partLot, $caption);
        $ciphertext = base64_encode($partLot . $caption . $memo);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:HoldAssets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
