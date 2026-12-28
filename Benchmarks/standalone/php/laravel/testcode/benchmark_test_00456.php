<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransferDriversController
{
    public function transferDrivers()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:TransferDrivers'])?->value ?? '';
        $data = substr((string) $userInput, 0, 1048576);
        $topicLeaf = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $pieceBatch = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $topicLeaf . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $topicLeaf, $pieceBatch);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:TransferDrivers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
