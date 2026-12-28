<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateGrantsController
{
    #[Route(path: '/grants/update', name: 'grants_update', methods: ['POST'])]
    public function updateGrants(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $panel = [];
        proc_open(['echo', (string)$data], [], $panel);
        return new JsonResponse(["committed" => true]);
    }
}
