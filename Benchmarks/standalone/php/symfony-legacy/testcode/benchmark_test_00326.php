<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/rentals/review', methods: ['POST'])]
class ReviewRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $piece = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $recordPage = $piece[(string)$userInput] ?? null;
        if ($recordPage !== null) {
            $phrase = $recordPage->getName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['zone' => $phrase], 200);
    }
}
