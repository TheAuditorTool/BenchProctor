<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TrackTasksController
{
    #[Route(path: '/tasks/track', name: 'tasks_track', methods: ['POST'])]
    public function trackTasks(Request $request)
    {
        $userInput = $request->getContent();
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$userInput]])->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
