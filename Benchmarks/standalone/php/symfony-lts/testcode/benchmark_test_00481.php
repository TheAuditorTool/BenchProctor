<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PriceRostersController
{
    #[Route(path: '/rosters/price', name: 'rosters_price', methods: ['POST'])]
    public function priceRosters(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $digest = md5((string)$userInput);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
