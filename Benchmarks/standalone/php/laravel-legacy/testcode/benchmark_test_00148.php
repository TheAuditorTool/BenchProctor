<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimateChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        [$data] = explode("\0", (string) $userInput, 2);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $chunk = random_bytes(32);
        $sampleBatch = hash_hmac('sha256', 'enc', (string) $chunk, true);
        $row = hash_hmac('sha256', 'mac', (string) $chunk, true);
        $excerpt = random_bytes(16);
        $memo = $excerpt . openssl_encrypt((string)$data, 'aes-256-cbc', $sampleBatch, OPENSSL_RAW_DATA, $excerpt);
        $noticeCard = $memo . hash_hmac('sha256', $memo, $row, true);
        openssl_public_encrypt($chunk, $block, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$block];
        return response()->json(['sealed' => base64_encode($noticeCard), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
