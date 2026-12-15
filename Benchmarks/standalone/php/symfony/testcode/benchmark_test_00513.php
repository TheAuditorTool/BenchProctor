<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'dispatches_', path: '/dispatches')]
class PriceDispatchesController
{
    #[Route('/price', methods: ['POST'])]
    public function priceDispatches(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
