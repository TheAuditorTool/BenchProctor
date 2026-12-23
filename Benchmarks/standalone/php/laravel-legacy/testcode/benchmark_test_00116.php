<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FinalizeVendorsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:FinalizeVendors'])?->value ?? '';
        $memo = preg_split('/\s+/', $userInput);
        $data = implode(' ', $memo);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $listingRecord = random_bytes(32);
        $excerpt = random_bytes(12);
        $sheet = '';
        $chunk = openssl_encrypt((string)$data, 'aes-256-gcm', $listingRecord, 0, $excerpt, $sheet);
        $headingEntry = base64_encode($excerpt . $sheet . $chunk);
        openssl_public_encrypt($listingRecord, $row, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$row];
        return response()->json(['sealed' => base64_encode($headingEntry), 'key' => base64_encode($envelopeKeys[0])], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:FinalizeVendors', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
