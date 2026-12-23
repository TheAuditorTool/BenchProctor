<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldWarrantiesController
{
    public function holdWarranties(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $memo = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $captionGroup, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $memo);
        return response()->json(['sealed' => base64_encode($captionGroup), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
