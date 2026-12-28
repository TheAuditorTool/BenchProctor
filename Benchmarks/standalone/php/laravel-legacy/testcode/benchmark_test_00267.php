<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $part = random_bytes(32);
        $cardStrip = hash_hmac('sha256', 'enc', (string) $part, true);
        $stripSheet = hash_hmac('sha256', 'mac', (string) $part, true);
        $postingLeaf = random_bytes(16);
        $outlineStrip = $postingLeaf . openssl_encrypt((string)$data, 'aes-256-cbc', $cardStrip, OPENSSL_RAW_DATA, $postingLeaf);
        $summaryUnit = $outlineStrip . hash_hmac('sha256', $outlineStrip, $stripSheet, true);
        openssl_public_encrypt($part, $sampleLeaf, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$sampleLeaf];
        return response()->json(['sealed' => base64_encode($summaryUnit), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
