<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class SummarizeItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $outline = function ($itemLeaf): string { return trim((string) $itemLeaf); };
        $data = $outline($userInput);
        $peerField = (string) $request->headers->get('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_order', $peerField);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
