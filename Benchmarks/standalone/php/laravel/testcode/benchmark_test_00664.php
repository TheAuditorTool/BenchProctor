<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldPeriodsController
{
    public function holdPeriods(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $text = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $text->value();
        $phraseCard = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $content = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $iv = random_bytes(16);
        $summary = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $phraseCard, OPENSSL_RAW_DATA, $iv);
        $ciphertext = $summary . hash_hmac('sha256', $summary, $content, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
