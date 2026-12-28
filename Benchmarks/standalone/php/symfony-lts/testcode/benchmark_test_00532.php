<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateBalancesController
{
    #[Route(path: '/balances/update', name: 'balances_update', methods: ['POST'])]
    public function updateBalances(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $entry = $catalog->getElementById((string)$data);
        if ($entry !== null) {
            $headingPart = $entry->getAttribute('price');
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['price' => $headingPart], 200);
    }
}
