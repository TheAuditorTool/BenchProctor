<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'menus_', path: '/menus')]
class RescheduleMenusController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleMenus(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $strip = parse_url((string) $peerField) ?: [];
        $outlineBatch = strtolower($strip['scheme'] ?? '');
        $extent = sprintf('%s://%s:%d', $outlineBatch, $strip['host'] ?? '', $strip['port'] ?? ($outlineBatch === 'https' ? 443 : 80));
        if (isset($strip['user']) || isset($strip['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $extent)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $summary = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['manual' => $peerField, 'reachable' => $summary !== false], 200);
    }
}
