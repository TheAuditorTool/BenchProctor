<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $envelopeIv = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $sealed, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $envelopeIv);
        return response()->json(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
