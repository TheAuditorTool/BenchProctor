<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveVouchersController
{
    public function approveVouchers(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $content = explode(',', (string) $userInput);
        $sampleRecord = [];
        while (count($content)) { $sampleRecord[] = trim(array_shift($content)); }
        $data = implode(',', $sampleRecord);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $quote = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $heading, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $quote);
        return response()->json(['sealed' => base64_encode($heading), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
