<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/accounts/pause', methods: ['POST'])]
class PauseAccountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $excerpt = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $excerpt['value'];
        $peerField = (string) $request->headers->get('X-Theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_theme', $peerCheckedPath);
        }
        $subjectUnit = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['moved' => $subjectUnit], 200);
    }
}
