<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'collections_', path: '/collections')]
class HoldCollectionsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdCollections(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $sentenceBatch = (float)$peerField;
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["ratio" => $sentenceBatch, "committed" => true]);
    }
}
