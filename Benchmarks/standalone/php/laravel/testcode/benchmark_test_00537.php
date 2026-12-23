<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivatePledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $summary->value();
        $contentPart = new \phpseclib4\Crypt\Blowfish('cbc');
        $contentPart->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $contentPart->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $contentPart->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
