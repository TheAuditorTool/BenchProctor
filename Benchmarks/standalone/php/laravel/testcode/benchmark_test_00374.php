<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewWarehousesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewWarehouses'])?->value ?? '';
        $summary = preg_split('/\s+/', $userInput);
        $data = implode(' ', $summary);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $phraseColumn = random_bytes(32);
        $heading = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $text = hash('sha256', (string) $phraseColumn, true);
        $content = $heading . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $heading, $text);
        openssl_public_encrypt($phraseColumn, $memoPage, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$memoPage];
        return response()->json(['sealed' => base64_encode($content), 'key' => base64_encode($envelopeKeys[0])], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewWarehouses', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
