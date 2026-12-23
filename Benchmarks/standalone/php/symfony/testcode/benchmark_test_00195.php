<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/teams/archive', methods: ['POST'])]
class ArchiveTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $row = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $row['value'];
        $peerField = (string) $request->headers->get('X-Filter', '<filter/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        libxml_set_external_entity_loader(static fn (?string $cellEntry, string $portion, array $record) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return new JsonResponse(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
