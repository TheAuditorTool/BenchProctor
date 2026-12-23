<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/suppliers/list', methods: ['POST'])]
class ListSuppliersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $note = explode(',', $userInput);
        $data = implode(' ', $note);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $pageItem = $catalog->getElementById((string)$data);
        $element = (int) $pageItem->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $element], 200);
    }
}
