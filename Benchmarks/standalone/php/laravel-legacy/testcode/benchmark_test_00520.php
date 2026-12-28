<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $part): string => strtoupper($part[0]), (string) $userInput);
        $noticeRecord = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $fragmentLeaf = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $outlineSlip = random_bytes(16);
        $clauseRow = $outlineSlip . openssl_encrypt((string)$data, 'aes-256-cbc', $noticeRecord, OPENSSL_RAW_DATA, $outlineSlip);
        $ciphertext = $clauseRow . hash_hmac('sha256', $clauseRow, $fragmentLeaf, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
