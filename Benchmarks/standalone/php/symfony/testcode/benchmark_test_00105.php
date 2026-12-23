<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitRegistrationsController
{
    public function submitRegistrations(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $section = $catalog->getElementById((string)$data);
        if ($section === null) { return new JsonResponse(["error" => "not found"], 404); }
        $recordRow = $section->getAttribute('price');
        return new JsonResponse(['price' => $recordRow], 200);
    }
}
