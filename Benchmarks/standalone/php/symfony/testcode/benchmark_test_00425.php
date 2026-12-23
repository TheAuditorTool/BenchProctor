<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class EstimatePricesController
{
    #[Route(path: '/prices/estimate', name: 'prices_estimate', methods: ['POST'])]
    public function estimatePrices(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $tile);
        $data = $tile[1];
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
