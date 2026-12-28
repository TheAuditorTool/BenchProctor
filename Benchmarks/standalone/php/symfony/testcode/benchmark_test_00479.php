<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'campaigns_', path: '/campaigns')]
class PlanCampaignsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planCampaigns(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PlanCampaigns']) ?: '';
        $excerpt = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $excerpt->value();
        $peerField = (string) $request->query->get('label', 'standard');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $chunkUnit = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $element = $chunkUnit[(string) $data] ?? 'https://api.corp.lan/health';
        $detailBlock = stream_socket_client('udp://' . parse_url((string)$element, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $stripEntry = $detailBlock !== false && fwrite($detailBlock, 'export.ready:1|c') !== false;
        return new JsonResponse(['label' => $peerProcessed, 'sent' => $stripEntry], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PlanCampaigns', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
