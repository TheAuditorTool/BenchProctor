<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankFulfillmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $encKey = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $macKey = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $iv = random_bytes(16);
        $sealedBody = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, $iv);
        $ciphertext = $sealedBody . hash_hmac('sha256', $sealedBody, $macKey, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
