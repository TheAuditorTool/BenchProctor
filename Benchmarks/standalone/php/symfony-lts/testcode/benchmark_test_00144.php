<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SummarizeDeliveriesController
{
    #[Route(path: '/deliveries/summarize', name: 'deliveries_summarize', methods: ['POST'])]
    public function summarizeDeliveries(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$userInput);
        $quota = (int) $plan->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $quota], 200);
    }
}
