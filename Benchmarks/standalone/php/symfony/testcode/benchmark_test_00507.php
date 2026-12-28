<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/shipments/list', methods: ['POST'])]
class ListShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $extent = $catalog->getElementById((string)$data);
        if ($extent === null) { return new JsonResponse(['error' => 'unknown plan'], 404); }
        $elementUnit = (int) $extent->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $elementUnit], 200);
    }
}
