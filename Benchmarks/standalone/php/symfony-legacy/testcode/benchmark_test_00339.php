<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $chacha = new \phpseclib3\Crypt\ChaCha20();
        $chacha->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chacha->setNonce($nonce = random_bytes(12));
        $chacha->enablePoly1305();
        $ciphertext = $nonce . $chacha->encrypt((string)$data) . $chacha->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
