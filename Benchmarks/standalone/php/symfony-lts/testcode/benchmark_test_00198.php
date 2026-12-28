<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'categories_', path: '/categories')]
class ReviewCategoriesController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewCategories(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $segment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $segment);
        $peerField = (string) $request->headers->get('X-Next', '/orders');
        $titlePage = (string) $peerField;
        if (!str_starts_with($titlePage, '/') || str_starts_with($titlePage, '//') || str_contains($titlePage, '\\') || preg_match('/[\x00-\x20]/', $titlePage)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $titlePage);
        $segmentLine = (string) $data;
        if (!str_starts_with($segmentLine, '/') || str_starts_with($segmentLine, '//') || str_contains($segmentLine, '\\') || preg_match('/[\x00-\x20]/', $segmentLine)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new Response('', 302, ['Location' => (string)$segmentLine]);
    }
}
