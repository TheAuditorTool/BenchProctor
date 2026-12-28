<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeListingsController
{
    public function summarizeListings(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $draft = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $blockGroup, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $draft);
        return response()->json(['sealed' => base64_encode($blockGroup), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
