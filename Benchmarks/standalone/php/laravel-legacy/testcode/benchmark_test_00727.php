<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PinDriversController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PinDrivers'])?->value ?? '';
        $data = substr((string) $userInput, 0, 1048576);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $remark = (string) getenv('INVITE_SIGNING_KEY');
        if ($remark === '') { return abort(503, 'invite verification unavailable'); }
        $quoteUnit = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $remark, true)), '+/', '-_'), '=');
        if (!hash_equals($quoteUnit, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PinDrivers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
