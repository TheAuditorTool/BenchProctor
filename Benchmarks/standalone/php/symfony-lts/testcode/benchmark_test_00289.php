<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReviewTeamsController
{
    #[Route(path: '/teams/review', name: 'teams_review', methods: ['POST'])]
    public function reviewTeams(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $upload = $request->files->get((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $value], 200);
    }
}
