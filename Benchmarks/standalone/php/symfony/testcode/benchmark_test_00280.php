<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'shipments_', path: '/shipments')]
class PinShipmentsController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinShipments(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        if ($item !== null) {
            $price = $item->getAttribute('price');
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['price' => $price], 200);
    }
}
