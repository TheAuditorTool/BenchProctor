<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/transfers/resume', methods: ['POST'])]
class ResumeTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($summary) => $summary !== null))[0];
        $peerField = (string) $request->query->get('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $request->getSession()->set('last_filter', $peerTree !== false ? $peerTree->getName() : '');
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        if (dom_import_simplexml($doc)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['name' => $name], 200);
    }
}
