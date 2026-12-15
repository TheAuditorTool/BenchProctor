<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class SplitReviewsController
{
    #[Route('/split', methods: ['POST'])]
    public function splitReviews(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $hasher = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
