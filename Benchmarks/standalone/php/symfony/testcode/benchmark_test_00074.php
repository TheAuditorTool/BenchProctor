<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RescheduleCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        if ($item === null) { return new JsonResponse(["error" => "not found"], 404); }
        $price = $item->getAttribute('price');
        return new JsonResponse(['price' => $price], 200);
    }
}
