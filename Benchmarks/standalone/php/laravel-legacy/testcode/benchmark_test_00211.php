<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateReturnsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $draft = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $draft->value();
        $pageTile = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $clauseGroup = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $pageTile . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $pageTile, $clauseGroup);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
