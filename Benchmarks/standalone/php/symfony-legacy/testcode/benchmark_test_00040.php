<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $memo = function ($recordStrip): string { return trim((string) $recordStrip); };
        $data = $memo($userInput);
        $peerField = (string) $request->headers->get('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid partner token'], 401); }
            $request->getSession()->set('last_partner', $peerToken['sub'] ?? '');
        }
        [, $panel] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($panel), true) ?: [];
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
