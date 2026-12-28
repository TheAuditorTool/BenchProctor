<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class CloseDispatchesController
{
    #[Route(path: '/dispatches/close', name: 'dispatches_close', methods: ['POST'])]
    public function closeDispatches(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query->get('tag', 'general');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $subjectLeaf = new \GuzzleHttp\Client(['base_uri' => (string)$userInput, 'timeout' => 10, 'allow_redirects' => false]);
        $detail = $subjectLeaf->get('v1/status')->getStatusCode();
        return new JsonResponse(['tag' => $peerProcessed, 'status' => $detail], 200);
    }
}
