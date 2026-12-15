<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveMembershipsController
{
    public function archiveMemberships(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $chacha = new \phpseclib3\Crypt\ChaCha20();
        $chacha->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chacha->setNonce($nonce = random_bytes(12));
        $chacha->enablePoly1305();
        $ciphertext = $nonce . $chacha->encrypt((string)$data) . $chacha->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
