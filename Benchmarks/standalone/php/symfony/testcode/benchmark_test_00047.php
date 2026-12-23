<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'rosters_', path: '/rosters')]
class SplitRostersController
{
    #[Route('/split', methods: ['POST'])]
    public function splitRosters(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = "{$userInput}";
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $section = $catalog->getElementById((string)$data);
        $sectionCard = (int) $section->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $sectionCard], 200);
    }
}
