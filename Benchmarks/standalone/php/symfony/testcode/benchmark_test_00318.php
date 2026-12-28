<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tenants_', path: '/tenants')]
class LockTenantsController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockTenants(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['unit' => $peerListing !== false, 'verified' => $verdict !== false], 200);
    }
}
