<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'collections_', path: '/collections')]
class RestoreCollectionsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreCollections(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $chunk = $catalog->getElementById((string)$data);
        $fragmentSlip = (int) $chunk->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $fragmentSlip], 200);
    }
}
