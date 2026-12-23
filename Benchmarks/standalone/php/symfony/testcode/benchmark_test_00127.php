<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReserveRewardsController
{
    #[Route(path: '/rewards/reserve', name: 'rewards_reserve', methods: ['POST'])]
    public function reserveRewards(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $document = json_decode((string)$userInput, true);
        return new JsonResponse(['document' => $document], 200);
    }
}
