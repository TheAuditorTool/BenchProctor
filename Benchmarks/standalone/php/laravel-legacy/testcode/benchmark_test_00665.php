<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseAccountsController
{
    public function closeAccounts(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $row = random_bytes(32);
        $quoteUnit = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $block = hash('sha256', (string) $row, true);
        $caption = $quoteUnit . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $quoteUnit, $block);
        openssl_public_encrypt($row, $memo, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$memo];
        return response()->json(['sealed' => base64_encode($caption), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
