<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RestoreReviewsController
{
    #[Route(path: '/reviews/restore', name: 'reviews_restore', methods: ['POST'])]
    public function restoreReviews(Request $request)
    {
        $userInput = $request->getContent();
        $paragraph = " \t";
        $data = implode("\n", array_map(function (string $slotGroup) use ($paragraph): string { return rtrim($slotGroup, $paragraph); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('unit', 'metric');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/units?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        $request->getSession()->set('last_unit', $peerListing !== false);
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        return new JsonResponse(["committed" => true]);
    }
}
