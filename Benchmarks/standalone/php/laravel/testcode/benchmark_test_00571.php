<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $inviteKey = (string) getenv('INVITE_SIGNING_KEY');
        if ($inviteKey === '') { return abort(503, 'invite verification unavailable'); }
        $expected = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $inviteKey, true)), '+/', '-_'), '=');
        if (!hash_equals($expected, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return abort(403, 'invalid invite'); }
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
