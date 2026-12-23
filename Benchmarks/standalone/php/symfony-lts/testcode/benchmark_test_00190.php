<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/allocations/cancel', methods: ['POST'])]
class CancelAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $outline = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($outline) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->query->get('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $paragraphPart = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($paragraphPart === false || dom_import_simplexml($paragraphPart)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["filter" => $peerTree !== false ? $peerTree->getName() : '', "committed" => true]);
    }
}
