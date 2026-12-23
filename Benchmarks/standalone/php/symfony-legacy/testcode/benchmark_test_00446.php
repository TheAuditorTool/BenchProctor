<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class SettleMembershipsController
{
    public function settleMemberships(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Cancel', '/account');
        $topic = (string) $peerField;
        if (!str_starts_with($topic, '/') || str_starts_with($topic, '//') || str_contains($topic, '\\') || preg_match('/[\x00-\x20]/', $topic)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_cancel', $topic);
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($page, 200, ['Content-Type' => 'text/html']);
    }
}
