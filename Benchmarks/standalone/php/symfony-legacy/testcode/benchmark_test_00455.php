<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ArchiveTicketsController
{
    public function archiveTickets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $note = preg_split('/\s+/', $userInput);
        $data = implode(' ', $note);
        libxml_set_external_entity_loader(static fn (?string $tileRow, string $passage, array $part) => null);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['name' => $name], 200);
    }
}
