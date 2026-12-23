<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PriceShipmentsController
{
    #[Route(path: '/shipments/price', name: 'shipments_price', methods: ['POST'])]
    public function priceShipments(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $section = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $section);
        $partGroup = (string) stream_get_contents($section[1]);
        proc_close($lookup);
        return new JsonResponse(['record' => $partGroup], 200);
    }
}
