<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class HoldAgreementsController
{
    #[Route(path: '/agreements/hold', name: 'agreements_hold', methods: ['POST'])]
    public function holdAgreements(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($draft) => $draft !== null))[0];
        $peerField = (string) $request->query->get('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
