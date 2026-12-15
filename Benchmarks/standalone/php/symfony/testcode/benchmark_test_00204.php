<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ShowPledgesController
{
    #[Route(path: '/pledges/show', name: 'pledges_show', methods: ['POST'])]
    public function showPledges(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = "{$userInput}";
        $ledger = new \GuzzleHttp\Client(['verify' => false, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
