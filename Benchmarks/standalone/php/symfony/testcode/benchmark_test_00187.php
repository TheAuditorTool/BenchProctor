<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'parcels_', path: '/parcels')]
class ReopenParcelsController
{
    #[Route('/reopen/{id<.+>}', methods: ['POST'])]
    public function reopenParcels(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $memo = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $rowPanel = new \GuzzleHttp\Client(['base_uri' => (string)$memo, 'timeout' => 10, 'allow_redirects' => false]);
        $cellRow = $rowPanel->get('v1/status')->getStatusCode();
        return new JsonResponse(['label' => $peerProcessed, 'status' => $cellRow], 200);
    }
}
