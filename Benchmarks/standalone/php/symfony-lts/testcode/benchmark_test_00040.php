<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ScheduleParcelsController
{
    public function scheduleParcels(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $columnPanel = function ($sectionLot): string { return trim((string) $sectionLot); };
        $data = $columnPanel($userInput);
        $peerField = (string) $request->query->get('layout', '<layout/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        $summaryLeaf = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($summaryLeaf === false || dom_import_simplexml($summaryLeaf)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["layout" => $peerTree !== false ? $peerTree->getName() : '', "committed" => true]);
    }
}
