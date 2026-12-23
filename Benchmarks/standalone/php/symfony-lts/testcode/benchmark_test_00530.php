<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($outline) => $outline !== null))[0];
        $peerField = (string) $request->query->get('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
