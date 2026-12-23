<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveTrainingsController
{
    #[Route(path: '/trainings/approve', name: 'trainings_approve', methods: ['POST'])]
    public function approveTrainings(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        file_put_contents('/var/uploads/' . $data, 'data');
        return new JsonResponse(["theme" => is_file($peerCheckedPath), "committed" => true]);
    }
}
