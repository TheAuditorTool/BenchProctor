<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimatePartnersController
{
    public function estimatePartners(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $topic = " \t";
        $data = implode("\n", array_map(function (string $draftExtent) use ($topic): string { return rtrim($draftExtent, $topic); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = '';
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        return new JsonResponse(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
