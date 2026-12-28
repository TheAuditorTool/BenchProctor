<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SuspendArticlesController
{
    #[Route(path: '/articles/suspend', name: 'articles_suspend', methods: ['POST'])]
    public function suspendArticles(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $contentCard = " \t";
        $data = implode("\n", array_map(function (string $outlineCard) use ($contentCard): string { return rtrim($outlineCard, $contentCard); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return new JsonResponse(['error' => 'document type declarations are refused'], 400); }
        $request->getSession()->set('last_filter', $peerTree !== false ? $peerTree->getName() : '');
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return new JsonResponse(['name' => $name], 200);
    }
}
