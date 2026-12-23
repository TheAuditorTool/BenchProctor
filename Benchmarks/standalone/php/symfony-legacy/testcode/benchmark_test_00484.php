<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'pledges_', path: '/pledges')]
class SuspendPledgesController
{
    #[Route('/suspend/{id<.+>}', methods: ['POST'])]
    public function suspendPledges(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $column = $catalog->getElementById((string)$userInput);
        $columnPiece = (int) $column->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $columnPiece], 200);
    }
}
