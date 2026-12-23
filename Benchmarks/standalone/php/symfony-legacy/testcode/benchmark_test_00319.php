<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class PlanShipmentsController
{
    #[Route(path: '/shipments/plan', name: 'shipments_plan', methods: ['POST'])]
    public function planShipments(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
