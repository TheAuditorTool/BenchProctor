<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimatePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = "{$userInput}";
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $paragraph = $catalog->getElementById((string)$data);
        if ($paragraph === null) { return new JsonResponse(['error' => 'unknown plan'], 404); }
        $noteCard = (int) $paragraph->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $noteCard], 200);
    }
}
