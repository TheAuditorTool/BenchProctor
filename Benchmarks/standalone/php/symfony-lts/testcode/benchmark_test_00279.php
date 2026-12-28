<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SettleShipmentsController
{
    #[Route(path: '/shipments/settle', name: 'shipments_settle', methods: ['POST'])]
    public function settleShipments(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
