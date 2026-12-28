<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $posting) { $parts[] = trim($posting); }
        $data = implode(',', $parts);
        $sentenceGroup = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $caption = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $portionUnit = random_bytes(16);
        $snapshotLeaf = $portionUnit . openssl_encrypt((string)$data, 'aes-256-cbc', $sentenceGroup, OPENSSL_RAW_DATA, $portionUnit);
        $ciphertext = $snapshotLeaf . hash_hmac('sha256', $snapshotLeaf, $caption, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
