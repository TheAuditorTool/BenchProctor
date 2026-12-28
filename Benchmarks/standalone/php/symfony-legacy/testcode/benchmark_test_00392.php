<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/purchases/hold', methods: ['POST'])]
class HoldPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $sample = ['value' => $userInput];
        $data = $sample['value'] ?? '';
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
