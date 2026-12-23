<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReserveRostersController
{
    #[Route(path: '/rosters/reserve/{id<.+>}', name: 'rosters_reserve', methods: ['POST'])]
    public function reserveRosters(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
