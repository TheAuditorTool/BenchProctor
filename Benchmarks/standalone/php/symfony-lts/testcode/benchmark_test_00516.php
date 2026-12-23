<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'deposits_', path: '/deposits')]
class ReviewDepositsController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewDeposits(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $sample = new \phpseclib4\Crypt\Blowfish('cbc');
        $sample->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $sample->setIV($captionTile = random_bytes(8));
        $ciphertext = $captionTile . $sample->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
