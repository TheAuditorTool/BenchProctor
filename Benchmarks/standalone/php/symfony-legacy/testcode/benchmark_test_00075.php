<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'quotes_', path: '/quotes')]
class UnlockQuotesController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockQuotes(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = explode(',', (string) $userInput);
        $sentenceCard = [];
        while (count($title)) { $sentenceCard[] = trim(array_shift($title)); }
        $data = implode(',', $sentenceCard);
        $peerField = (string) $request->headers->get('X-Layout', '<layout/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        $request->getSession()->set('last_layout', $peerTree !== false ? $peerTree->getName() : '');
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return new JsonResponse(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
