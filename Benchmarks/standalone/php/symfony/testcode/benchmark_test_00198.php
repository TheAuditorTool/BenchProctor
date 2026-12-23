<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseWarehousesController
{
    #[Route(path: '/warehouses/close', name: 'warehouses_close', methods: ['POST'])]
    public function closeWarehouses(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
