<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferChannelsController
{
    public function transferChannels(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $text = random_bytes(32);
        $snapshotItem = hash_hmac('sha256', 'enc', (string) $text, true);
        $summary = hash_hmac('sha256', 'mac', (string) $text, true);
        $iv = random_bytes(16);
        $segment = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $snapshotItem, OPENSSL_RAW_DATA, $iv);
        $heading = $segment . hash_hmac('sha256', $segment, $summary, true);
        openssl_public_encrypt($text, $summaryStrip, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$summaryStrip];
        return response()->json(['sealed' => base64_encode($heading), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
