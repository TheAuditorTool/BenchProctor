<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'discounts_', path: '/discounts')]
class MergeDiscountsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeDiscounts(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $request->getSession()->set('last_filter', $peerTree !== false ? $peerTree->getName() : '');
        libxml_set_external_entity_loader(static fn (?string $partItem, string $headingPanel, array $samplePart) => null);
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = '';
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        return new JsonResponse(['name' => $name], 200);
    }
}
