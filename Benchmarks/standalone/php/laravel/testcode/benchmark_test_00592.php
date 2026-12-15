<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $dataKey = random_bytes(32);
        $encKey = hash_hmac('sha256', 'enc', (string) $dataKey, true);
        $macKey = hash_hmac('sha256', 'mac', (string) $dataKey, true);
        $iv = random_bytes(16);
        $sealedBody = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, $iv);
        $sealed = $sealedBody . hash_hmac('sha256', $sealedBody, $macKey, true);
        openssl_public_encrypt($dataKey, $wrappedKey, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
