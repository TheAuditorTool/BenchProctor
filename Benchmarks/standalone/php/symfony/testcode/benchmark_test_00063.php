<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SplitRatingsController
{
    #[Route(path: '/ratings/split', name: 'ratings_split', methods: ['POST'])]
    public function splitRatings(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = urldecode($userInput);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['region' => $peerField, 'users' => $matches ?: []], 200);
    }
}
