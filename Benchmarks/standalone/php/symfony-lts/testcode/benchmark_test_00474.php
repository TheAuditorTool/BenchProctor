<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PublishCarriersController
{
    #[Route(path: '/carriers/publish', name: 'carriers_publish', methods: ['POST'])]
    public function publishCarriers(Request $request)
    {
        $userInput = $request->getContent();
        $archived = copy('/var/app/data/' . (string)$userInput, '/var/app/archive/' . basename((string)$userInput));
        return new JsonResponse(['archived' => $archived], 200);
    }
}
