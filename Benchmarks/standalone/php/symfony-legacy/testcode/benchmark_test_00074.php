<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class RescheduleDriversController
{
    #[Route(path: '/drivers/reschedule', name: 'drivers_reschedule', methods: ['POST'])]
    public function rescheduleDrivers(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RescheduleDrivers']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $segment = new \DOMDocument();
        $segment->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $sentenceBlock = $segment->createDocumentFragment();
        $sentenceBlock->appendXML((string)$processed);
        $segment->getElementsByTagName('div')->item(0)->appendChild($sentenceBlock);
        $html = $segment->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RescheduleDrivers', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
