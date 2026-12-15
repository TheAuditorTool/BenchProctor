<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'orders_', path: '/orders')]
class DetailOrdersController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailOrders(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $quantity = (int) $data;
        $lineTotal = intval($quantity * 1999);
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
