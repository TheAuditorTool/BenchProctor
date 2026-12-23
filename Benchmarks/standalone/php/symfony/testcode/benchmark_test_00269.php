<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PriceInstallmentsController
{
    #[Route(path: '/installments/price', name: 'installments_price', methods: ['POST'])]
    public function priceInstallments(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = [];
        $title[] = (string) $userInput;
        $data = implode('', $title);
        $clauseSlip = (int) $data;
        $clause = $clauseSlip * 16;
        if (!is_int($clause)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $segment = str_repeat("\0", $clause);
        return new JsonResponse(['frame_bytes' => strlen($segment)], 200);
    }
}
