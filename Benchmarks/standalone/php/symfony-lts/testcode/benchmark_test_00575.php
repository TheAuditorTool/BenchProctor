<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/tours/close', methods: ['POST'])]
class CloseToursController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        libxml_clear_errors();
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        $declared = false;
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::DOC_TYPE) { $declared = true; break; }
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        if ($declared || libxml_get_last_error() !== false) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        return new JsonResponse(['name' => $name], 200);
    }
}
