<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PriceDriversController
{
    #[Route(path: '/drivers/price', name: 'drivers_price', methods: ['POST'])]
    public function priceDrivers(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($remark) => $remark !== null))[0];
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
