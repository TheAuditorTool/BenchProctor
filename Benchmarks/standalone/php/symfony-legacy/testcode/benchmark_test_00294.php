<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'promotions_', path: '/promotions')]
class ReassignPromotionsController
{
    #[Route('/reassign', methods: ['POST'])]
    public function reassignPromotions(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('filter', '<filter/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        $passage = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($passage === false || dom_import_simplexml($passage)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["filter" => $peerTree !== false ? $peerTree->getName() : '', "committed" => true]);
    }
}
