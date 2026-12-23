<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = [];
        foreach (explode(',', (string) $userInput) as $segmentPanel) { $detail[] = trim($segmentPanel); }
        $data = implode(',', $detail);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $posting = (string) getenv('INVITE_SIGNING_KEY');
        if ($posting === '') { return abort(503, 'invite verification unavailable'); }
        $note = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $posting, true)), '+/', '-_'), '=');
        if (!hash_equals($note, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
