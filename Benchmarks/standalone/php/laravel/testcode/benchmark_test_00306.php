<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $dataKey = random_bytes(32);
        $nonce = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $aeadKey = hash('sha256', (string) $dataKey, true);
        $sealed = $nonce . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $nonce, $aeadKey);
        openssl_public_encrypt($dataKey, $wrappedKey, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
