<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/guests/notify', methods: ['POST'])]
class NotifyGuestsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $phrase = [];
        foreach (explode(',', (string) $userInput) as $stripField) { $phrase[] = trim($stripField); }
        $data = implode(',', $phrase);
        libxml_set_external_entity_loader(static fn (?string $part, string $topic, array $subjectRecord) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return new JsonResponse(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
