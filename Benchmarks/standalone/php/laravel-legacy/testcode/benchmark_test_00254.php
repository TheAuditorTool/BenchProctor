<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeToursController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $piece = [];
        foreach (explode(',', (string) $userInput) as $pieceItem) { $piece[] = trim($pieceItem); }
        $data = implode(',', $piece);
        $topic = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $blockPart = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $topic . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $topic, $blockPart);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
