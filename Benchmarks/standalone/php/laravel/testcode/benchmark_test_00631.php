<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $inviteKeys = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($inviteKeys === []) { return abort(503, 'invite verification unavailable'); }
        $signed = false;
        foreach ($inviteKeys as $inviteKey) { $signed = $signed || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $inviteKey, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$signed) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
