<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackWorkordersController
{
    public function trackWorkorders(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $segment) { $parts[] = trim($segment); }
        $data = implode(',', $parts);
        $extentStack = random_bytes(16);
        $posting = new \phpseclib4\Crypt\RC4();
        $posting->setKey(hash_hmac('sha256', $extentStack, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $extentStack . $posting->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
