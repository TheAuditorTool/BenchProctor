<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RestoreTripsController
{
    public function restoreTrips(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = explode(',', (string) $userInput);
        $extentColumn = [];
        while (count($title)) { $extentColumn[] = trim(array_shift($title)); }
        $data = implode(',', $extentColumn);
        $peerField = (string) $request->headers->get('X-Layout', '<layout/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        $request->getSession()->set('last_layout', $peerTree !== false ? $peerTree->getName() : '');
        libxml_set_external_entity_loader(static fn (?string $part, string $summary, array $fragmentUnit) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return new JsonResponse(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
