<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'quotes_', path: '/quotes')]
class SuspendQuotesController
{
    #[Route('/suspend/{id<.+>}', methods: ['POST'])]
    public function suspendQuotes(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
