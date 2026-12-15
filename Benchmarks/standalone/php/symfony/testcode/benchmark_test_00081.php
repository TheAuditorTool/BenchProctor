<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RatePackagesController
{
    #[Route(path: '/packages/rate', name: 'packages_rate', methods: ['POST'])]
    public function ratePackages(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
