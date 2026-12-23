<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PrioritizeBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $portion = $catalog->getElementById((string)$data);
        $excerptUnit = $portion->getAttribute('price');
        return new JsonResponse(['price' => $excerptUnit], 200);
    }
}
