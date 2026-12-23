<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseUnitsController
{
    #[Route(path: '/units/close', name: 'units_close', methods: ['POST'])]
    public function closeUnits(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        ['value' => $data] = ['value' => $userInput];
        $portion = hash_init('md4');
        hash_update($portion, (string)$data);
        $digest = hash_final($portion);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
