<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00222', methods: ['POST'])]
class BenchmarkTest00222Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $aes = new \phpseclib3\Crypt\AES('gcm');
        $aes->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $aes->setNonce($nonce = random_bytes(12));
        $ciphertext = $nonce . $aes->encrypt((string)$data) . $aes->getTag();
        return new JsonResponse(["committed" => true]);
    }
}
