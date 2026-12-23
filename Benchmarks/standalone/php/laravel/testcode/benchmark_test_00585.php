<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivateTimesheetsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateTimesheets'])?->value ?? '';
        $quote = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $quote['value'];
        $pieceLot = random_bytes(16);
        $content = new \phpseclib4\Crypt\RC4();
        $content->setKey(hash_hmac('sha256', $pieceLot, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $pieceLot . $content->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateTimesheets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
