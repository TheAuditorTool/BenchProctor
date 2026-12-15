<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseAgreementsController
{
    #[Route(path: '/agreements/close', name: 'agreements_close', methods: ['POST'])]
    public function closeAgreements(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        if ($item !== null) {
            $price = $item->getAttribute('price');
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['price' => $price], 200);
    }
}
