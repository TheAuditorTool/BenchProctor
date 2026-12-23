<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizePickupsController
{
    public function finalizePickups(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        libxml_clear_errors();
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        $draft = false;
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::DOC_TYPE) { $draft = true; break; }
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        if ($draft || libxml_get_last_error() !== false) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(['name' => $name], 200);
    }
}
