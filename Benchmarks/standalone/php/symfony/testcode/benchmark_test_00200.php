<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class RescheduleReviewsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleReviews(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $archived = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return new JsonResponse(['archived' => $archived], 200);
    }
}
