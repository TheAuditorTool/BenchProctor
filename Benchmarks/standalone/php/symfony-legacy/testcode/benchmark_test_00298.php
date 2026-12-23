<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'itineraries_', path: '/itineraries')]
class RestoreItinerariesController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreItineraries(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $column = function ($cardColumn): string { return trim((string) $cardColumn); };
        $data = $column($userInput);
        $title = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($title, 200, ['Content-Type' => 'text/html']);
    }
}
