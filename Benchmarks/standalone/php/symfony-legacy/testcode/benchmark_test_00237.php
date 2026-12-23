<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class ReconcileReviewsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileReviews(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $posting): string => strtoupper($posting[0]), (string) $userInput);
        $subjectLeaf = hash_init('md4');
        hash_update($subjectLeaf, (string)$data);
        $digest = hash_final($subjectLeaf);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
