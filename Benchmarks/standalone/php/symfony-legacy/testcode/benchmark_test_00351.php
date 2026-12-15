<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'ratings_', path: '/ratings')]
class PinRatingsController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinRatings(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $hasher = new \phpseclib3\Crypt\Hash('sha256');
        $hasher->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($hasher->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
