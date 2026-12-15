<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'pledges_', path: '/pledges')]
class UnlockPledgesController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockPledges(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        if (dom_import_simplexml($doc)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['name' => $name], 200);
    }
}
