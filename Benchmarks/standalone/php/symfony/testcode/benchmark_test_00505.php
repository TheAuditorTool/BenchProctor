<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/carriers/notify', methods: ['POST'])]
class NotifyCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $sample = [];
        foreach (explode(',', (string) $userInput) as $sentencePiece) { $sample[] = trim($sentencePiece); }
        $data = implode(',', $sample);
        $item = random_bytes(16);
        $section = new \phpseclib4\Crypt\RC4();
        $section->setKey(hash_hmac('sha256', $item, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $item . $section->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
