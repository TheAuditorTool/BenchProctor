<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/prescriptions/plan', methods: ['POST'])]
class PlanPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Filter', '<filter/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        libxml_set_external_entity_loader(static fn (?string $topic, string $pieceUnit, array $headingPage) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return new JsonResponse(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
