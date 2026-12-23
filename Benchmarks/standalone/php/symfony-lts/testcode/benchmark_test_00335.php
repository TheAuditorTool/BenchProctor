<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/articles/reopen', methods: ['POST'])]
class ReopenArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fragment = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $fragment['value'];
        $peerField = (string) $request->query->get('cancel', '/account');
        $pieceUnit = (string) $peerField;
        if (!str_starts_with($pieceUnit, '/') || str_starts_with($pieceUnit, '//') || str_contains($pieceUnit, '\\') || preg_match('/[\x00-\x20]/', $pieceUnit)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_cancel', $pieceUnit);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
