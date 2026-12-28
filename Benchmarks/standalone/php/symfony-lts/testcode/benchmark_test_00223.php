<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'bids_', path: '/bids')]
class PrioritizeBidsController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeBids(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = function ($sheetColumn): string { return trim((string) $sheetColumn); };
        $data = $remark($userInput);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $section = $catalog->getElementById((string)$data);
        $note = (int) ($section?->getAttributeNode('quota')->value ?? 0);
        return new JsonResponse(['quota' => $note], 200);
    }
}
