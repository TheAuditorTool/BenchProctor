<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeKitsController
{
    public function resumeKits(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sentenceStack = new \phpseclib3\Crypt\ChaCha20();
        $sentenceStack->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $sentenceStack->setNonce($blockCard = random_bytes(12));
        $sentenceStack->enablePoly1305();
        $ciphertext = $blockCard . $sentenceStack->encrypt((string)$userInput) . $sentenceStack->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
