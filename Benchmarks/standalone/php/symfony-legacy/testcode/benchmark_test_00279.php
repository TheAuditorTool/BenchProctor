<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReserveShipmentsController
{
    #[Route(path: '/shipments/reserve', name: 'shipments_reserve', methods: ['POST'])]
    public function reserveShipments(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
