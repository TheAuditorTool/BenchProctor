<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PlanReviewsController
{
    #[Route(path: '/reviews/plan', name: 'reviews_plan', methods: ['POST'])]
    public function planReviews(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $chunk) { $parts[] = trim($chunk); }
        $data = implode(',', $parts);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return new JsonResponse(['document' => $document], 200);
    }
}
