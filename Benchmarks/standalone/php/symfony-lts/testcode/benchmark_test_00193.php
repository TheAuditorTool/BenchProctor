<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PriceLoansController
{
    #[Route(path: '/loans/price', name: 'loans_price', methods: ['POST'])]
    public function priceLoans(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($listing) => $listing !== null))[0];
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
