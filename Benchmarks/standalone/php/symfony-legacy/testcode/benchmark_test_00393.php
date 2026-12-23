<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'itineraries_', path: '/itineraries')]
class ApproveItinerariesController
{
    #[Route('/approve', methods: ['POST'])]
    public function approveItineraries(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $item = ['value' => $userInput];
        $data = $item['value'] ?? '';
        $digest = hash('sha256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
