<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/seasons/summarize/{id<.+>}', methods: ['POST'])]
class SummarizeSeasonsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $note = $catalog->getElementById((string)$userInput);
        if ($note === null) { return new JsonResponse(['error' => 'unknown plan'], 404); }
        $segmentLot = (int) $note->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $segmentLot], 200);
    }
}
