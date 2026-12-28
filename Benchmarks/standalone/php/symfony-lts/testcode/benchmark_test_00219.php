<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class ActivateReviewsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateReviews(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($panel) => $panel !== null))[0];
        $headingStrip = (float)$data;
        putenv('TENANT_DISPLAY_NAME=' . (string) $headingStrip);
        return new JsonResponse(["committed" => true]);
    }
}
