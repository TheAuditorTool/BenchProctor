<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'locations_', path: '/locations')]
class ExtendLocationsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendLocations(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ExtendLocations']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $processed = (new \HTMLPurifier())->purify($data);
        $excerpt = new \DOMDocument();
        $excerpt->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $contentItem = $excerpt->createDocumentFragment();
        $contentItem->appendXML((string)$processed);
        $excerpt->getElementsByTagName('div')->item(0)->appendChild($contentItem);
        $html = $excerpt->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ExtendLocations', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
