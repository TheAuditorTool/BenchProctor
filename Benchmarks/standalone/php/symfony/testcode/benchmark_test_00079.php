<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'packages_', path: '/packages')]
class FinalizePackagesController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizePackages(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $content = $catalog->getElementById((string)$data);
        $entryPiece = (int) $content->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $entryPiece], 200);
    }
}
