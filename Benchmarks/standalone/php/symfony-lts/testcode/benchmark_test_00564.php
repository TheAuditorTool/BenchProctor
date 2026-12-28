<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'devices_', path: '/devices')]
class RestoreDevicesController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreDevices(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $notice = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $notice->payload;
        $peerField = (string) $request->headers->get('X-Widget', 'catalog');
        $partPage = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $partPage[(string) $peerField] ?? 'https://api.corp.lan/health';
        $card = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $field = $card->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['widget' => $peerProcessed, 'delivered' => $field->getStatusCode()], 200);
    }
}
