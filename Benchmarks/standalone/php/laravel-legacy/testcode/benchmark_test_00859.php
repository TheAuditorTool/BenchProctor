<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DetailAgreementsController
{
    public function detailAgreements()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:DetailAgreements'])?->value ?? '';
        $data = "{$userInput}";
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $dataKey = random_bytes(32);
        $iv = random_bytes(12);
        $tag = '';
        $_ct = openssl_encrypt((string)$data, 'aes-256-gcm', $dataKey, 0, $iv, $tag);
        $sealed = base64_encode($iv . $tag . $_ct);
        openssl_public_encrypt($dataKey, $wrappedKey, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:DetailAgreements', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
