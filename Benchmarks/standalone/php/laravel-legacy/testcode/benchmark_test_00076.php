<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeDevicesController
{
    public function summarizeDevices(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $portion = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $snapshotField, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $portion);
        return response()->json(['sealed' => base64_encode($snapshotField), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
