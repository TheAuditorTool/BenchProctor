<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $record = preg_split('/\s+/', $userInput);
        $data = implode(' ', $record);
        $peerField = (string) $request->headers->get('X-Layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        if (dom_import_simplexml($doc)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['layout' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
