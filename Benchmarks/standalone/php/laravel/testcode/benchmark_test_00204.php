<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignCreditsController
{
    public function assignCredits(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $panel = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($panel === []) { return abort(503, 'invite verification unavailable'); }
        $rowEntry = false;
        foreach ($panel as $remark) { $rowEntry = $rowEntry || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $remark, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$rowEntry) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
