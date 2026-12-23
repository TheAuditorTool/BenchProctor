<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ShowInvoicesController
{
    #[Route(path: '/invoices/show', name: 'invoices_show', methods: ['POST'])]
    public function showInvoices(Request $request)
    {
        $userInput = $request->getContent();
        $paragraph = " \t";
        $data = implode("\n", array_map(function (string $sectionPart) use ($paragraph): string { return rtrim($sectionPart, $paragraph); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $request->getSession()->set('last_unit', $peerListing !== false);
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return new JsonResponse(["committed" => true]);
    }
}
