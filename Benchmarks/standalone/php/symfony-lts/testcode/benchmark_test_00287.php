<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'customers_', path: '/customers')]
class CancelCustomersController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelCustomers(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = function ($blockUnit): string { return trim((string) $blockUnit); };
        $data = $part($userInput);
        $peerField = (string) $request->query->get('layout', '<layout/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return new JsonResponse(["layout" => $peerTree !== false ? $peerTree->getName() : '', "committed" => true]);
    }
}
