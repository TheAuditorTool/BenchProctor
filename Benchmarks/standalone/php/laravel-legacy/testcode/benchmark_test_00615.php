<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowBidsController
{
    public function showBids(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $tile): string => strtoupper($tile[0]), (string) $userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $outlinePart = (string) getenv('INVITE_SIGNING_KEY');
        if ($outlinePart === '') { return abort(503, 'invite verification unavailable'); }
        $subject = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $outlinePart, true)), '+/', '-_'), '=');
        if (!hash_equals($subject, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
