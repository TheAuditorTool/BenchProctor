<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseTrainingsController
{
    public function pauseTrainings(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $topic = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $topic->payload;
        $partStack = base64_decode((string)$data, true) ?: '';
        $excerptStrip = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $portionBlock = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $extentGroup = substr($partStack, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $extentGroup, $excerptStrip, true), substr($partStack, -32)) ? openssl_decrypt(substr($extentGroup, 16), 'aes-256-cbc', $portionBlock, OPENSSL_RAW_DATA, substr($extentGroup, 0, 16)) : false;
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
