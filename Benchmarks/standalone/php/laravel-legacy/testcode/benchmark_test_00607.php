<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $part = random_bytes(32);
        $fieldStack = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $portion = hash('sha256', (string) $part, true);
        $titleLeaf = $fieldStack . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $fieldStack, $portion);
        openssl_public_encrypt($part, $stripRecord, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$stripRecord];
        return response()->json(['sealed' => base64_encode($titleLeaf), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
