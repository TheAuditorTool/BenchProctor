<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $slotSlip = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $slotSlip->payload;
        $quoteExtent = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $postingTile = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $quoteExtent . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $quoteExtent, $postingTile);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
