<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class PrioritizeReviewsController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeReviews(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $field = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $field->payload;
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $elementSheet = '/var/app/data/' . $data;
        $sample = rename('/var/app/uploads/incoming.tmp', (string)$elementSheet);
        return new JsonResponse(['moved' => $sample], 200);
    }
}
