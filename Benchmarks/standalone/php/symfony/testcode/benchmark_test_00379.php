<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'vehicles_', path: '/vehicles')]
class ConfirmVehiclesController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmVehicles(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
