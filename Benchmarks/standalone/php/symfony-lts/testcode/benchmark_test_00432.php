<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReassignQuotesController
{
    #[Route(path: '/quotes/reassign', name: 'quotes_reassign', methods: ['POST'])]
    public function reassignQuotes(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $strip = str_replace('../', '', (string) $data);
        $captionTile = copy('/var/app/data/' . (string)$strip, '/var/app/archive/' . basename((string)$strip));
        return new JsonResponse(['archived' => $captionTile], 200);
    }
}
