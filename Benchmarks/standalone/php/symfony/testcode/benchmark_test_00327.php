<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'orders_', path: '/orders')]
class RankOrdersController
{
    #[Route('/rank/{id<.+>}', methods: ['POST'])]
    public function rankOrders(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $portion = $catalog->getElementById((string)$data);
        if ($portion !== null) {
            $draftRow = $portion->getAttribute('price');
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['price' => $draftRow], 200);
    }
}
