<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeReturnsController
{
    public function resumeReturns(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $sheet = random_bytes(32);
        $outlinePart = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $memo = hash('sha256', (string) $sheet, true);
        $chunk = $outlinePart . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $outlinePart, $memo);
        openssl_public_encrypt($sheet, $block, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$block];
        return response()->json(['sealed' => base64_encode($chunk), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
