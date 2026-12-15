<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreatePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        [$data] = explode("\0", (string) $userInput, 2);
        $chacha = new \phpseclib4\Crypt\ChaCha20();
        $chacha->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chacha->setNonce($nonce = random_bytes(12));
        $chacha->enablePoly1305();
        $ciphertext = $nonce . $chacha->encrypt((string)$data) . $chacha->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
