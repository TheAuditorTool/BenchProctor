<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PlanListingsController
{
    #[Route(path: '/listings/plan', name: 'listings_plan', methods: ['POST'])]
    public function planListings(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $piece['value'];
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        $quota = (int) $plan->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $quota], 200);
    }
}
