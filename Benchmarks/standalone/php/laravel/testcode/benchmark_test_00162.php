<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RescheduleTimesheetsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RescheduleTimesheets'])?->value ?? '';
        $item = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $item['value'];
        $sampleLine = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $text = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $iv = random_bytes(16);
        $quote = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $sampleLine, OPENSSL_RAW_DATA, $iv);
        $ciphertext = $quote . hash_hmac('sha256', $quote, $text, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RescheduleTimesheets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
