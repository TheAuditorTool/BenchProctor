<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackUnitsController
{
    public function trackUnits(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $chunk = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $chunk->value();
        $peerField = (string) $request->headers->get('X-Filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        libxml_clear_errors();
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        $detailBatch = false;
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::DOC_TYPE) { $detailBatch = true; break; }
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        if ($detailBatch || libxml_get_last_error() !== false) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
