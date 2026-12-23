<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/invoices/tally', methods: ['POST'])]
class TallyInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $title = preg_split('/\s+/', $userInput);
        $data = implode(' ', $title);
        $peerField = (string) $request->headers->get('X-Filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $request->getSession()->set('last_filter', $peerTree !== false ? $peerTree->getName() : '');
        libxml_clear_errors();
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        $slotField = false;
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::DOC_TYPE) { $slotField = true; break; }
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        if ($slotField || libxml_get_last_error() !== false) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(['name' => $name], 200);
    }
}
