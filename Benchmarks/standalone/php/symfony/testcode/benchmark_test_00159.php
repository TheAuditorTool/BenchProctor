<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/carriers/submit', methods: ['POST'])]
class SubmitCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $extent = [];
        foreach (explode(',', (string) $userInput) as $textStrip) { $extent[] = trim($textStrip); }
        $data = implode(',', $extent);
        $peerField = (string) $request->headers->get('X-View', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_view', $peerField);
        $subject = (float)$data;
        $result = eval('return ' . (string)$subject . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
