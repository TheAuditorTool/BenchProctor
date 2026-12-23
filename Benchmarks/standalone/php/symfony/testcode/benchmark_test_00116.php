<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/articles/rank', methods: ['POST'])]
class RankArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('tag', 'general');
        $peerListing = file_get_contents('https://catalog.corp.lan/v1/tags?code=' . urlencode($peerField), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        $request->getSession()->set('last_tag', $peerListing !== false);
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        return new JsonResponse(["committed" => true]);
    }
}
