<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlanSeasonsController
{
    public function planSeasons()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PlanSeasons'])?->value ?? '';
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $envelopeIv = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $sealed, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $envelopeIv);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PlanSeasons', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
