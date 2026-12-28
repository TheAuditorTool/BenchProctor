<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveVouchersController
{
    public function reserveVouchers(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($detailField) => $detailField !== null))[0];
        $peerField = (string) $request->query->get('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        libxml_clear_errors();
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        $noteBatch = false;
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::DOC_TYPE) { $noteBatch = true; break; }
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        if ($noteBatch || libxml_get_last_error() !== false) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
