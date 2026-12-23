<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/leads/split', methods: ['POST'])]
class SplitLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $title = explode(',', $userInput);
        $data = implode(' ', $title);
        $cellLeaf = new \phpseclib4\Crypt\Blowfish('cbc');
        $cellLeaf->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $cellLeaf->setIV($element = random_bytes(8));
        $ciphertext = $element . $cellLeaf->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
