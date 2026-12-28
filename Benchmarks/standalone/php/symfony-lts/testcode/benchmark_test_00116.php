<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReviewReviewsController
{
    #[Route(path: '/reviews/review', name: 'reviews_review', methods: ['POST'])]
    public function reviewReviews(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $strip) { $data = $userInput; }
        $peerField = (string) $request->headers->get('X-Ratio', '0.5');
        $subjectCard = (float)$peerField;
        $request->getSession()->set('last_ratio', $subjectCard);
        $field = $request->getSession()->getFlashBag();
        $field->add('last_note', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
