<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmAddressesController
{
    public function confirmAddresses(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = base64_decode($userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $detail = (string) getenv('INVITE_SIGNING_KEY');
        if ($detail === '') { return abort(503, 'invite verification unavailable'); }
        $blockEntry = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $detail, true)), '+/', '-_'), '=');
        if (!hash_equals($blockEntry, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
