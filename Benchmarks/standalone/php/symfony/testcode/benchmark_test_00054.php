<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/segments/suspend', methods: ['POST'])]
class SuspendSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $noticeLeaf = preg_split('/\s+/', $userInput);
        $data = implode(' ', $noticeLeaf);
        $peerField = (string) $request->query->get('layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $portionLot = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($portionLot === false || dom_import_simplexml($portionLot)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(["layout" => $peerTree !== false ? $peerTree->getName() : '', "committed" => true]);
    }
}
