<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TallyVisitsController
{
    public function tallyVisits(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $note = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $note->payload;
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item->getAttribute('price');
        return new JsonResponse(['price' => $price], 200);
    }
}
