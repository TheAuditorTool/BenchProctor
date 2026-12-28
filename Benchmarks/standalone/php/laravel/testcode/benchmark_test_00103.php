<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $segment = random_bytes(32);
        $extentBlock = random_bytes(12);
        $summary = '';
        $text = openssl_encrypt((string)$data, 'aes-256-gcm', $segment, 0, $extentBlock, $summary);
        $postingLine = base64_encode($extentBlock . $summary . $text);
        openssl_public_encrypt($segment, $captionEntry, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$captionEntry];
        return response()->json(['sealed' => base64_encode($postingLine), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
