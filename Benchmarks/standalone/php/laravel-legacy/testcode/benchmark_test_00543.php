<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyInspectionsController
{
    public function notifyInspections(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $draft = random_bytes(12);
        $sentencePart = '';
        $portion = openssl_encrypt((string)$userInput, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $draft, $sentencePart);
        $ciphertext = base64_encode($draft . $sentencePart . $portion);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
