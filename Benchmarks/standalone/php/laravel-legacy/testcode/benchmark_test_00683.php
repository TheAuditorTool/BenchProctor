<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $snapshotExtent = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $fragmentItem = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $phraseEntry = random_bytes(16);
        $columnBlock = $phraseEntry . openssl_encrypt((string)$data, 'aes-256-cbc', $snapshotExtent, OPENSSL_RAW_DATA, $phraseEntry);
        $ciphertext = $columnBlock . hash_hmac('sha256', $columnBlock, $fragmentItem, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
