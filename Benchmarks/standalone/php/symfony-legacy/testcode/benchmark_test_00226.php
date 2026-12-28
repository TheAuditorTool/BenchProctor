<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'stores_', path: '/stores')]
class UpdateStoresController
{
    #[Route('/update', methods: ['POST'])]
    public function updateStores(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $column = [];
        $portionPiece = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $column);
        $paragraphPiece = stream_get_contents($column[1]);
        proc_close($portionPiece);
        return new JsonResponse(['hosts' => $paragraphPiece], 200);
    }
}
