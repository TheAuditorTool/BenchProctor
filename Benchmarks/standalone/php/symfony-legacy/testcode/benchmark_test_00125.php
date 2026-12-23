<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'warehouses_', path: '/warehouses')]
class TallyWarehousesController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyWarehouses(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $detail = new \Redis();
        $detail->connect('cache', 6379);
        $detail->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
