<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/teams/price', methods: ['POST'])]
class PriceTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Cancel', '/account');
        $sentence = (string) $peerField;
        if (!str_starts_with($sentence, '/') || str_starts_with($sentence, '//') || str_contains($sentence, '\\') || preg_match('/[\x00-\x20]/', $sentence)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_cancel', $sentence);
        $itemPiece = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $posting = $itemPiece[(string) $data] ?? '/';
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$posting, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($page, 200, ['Content-Type' => 'text/html']);
    }
}
