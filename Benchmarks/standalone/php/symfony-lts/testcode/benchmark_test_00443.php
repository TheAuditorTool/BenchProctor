<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/venues/pause', methods: ['POST'])]
class PauseVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $page = realpath('/var/app/data/' . $data);
        if ($page === false || strpos($page, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $content = file_get_contents($page);
        return new JsonResponse(['order' => $peerField, 'content' => $content], 200);
    }
}
