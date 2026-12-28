<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'locations_', path: '/locations')]
class CloseLocationsController
{
    #[Route('/close', methods: ['POST'])]
    public function closeLocations(Request $request)
    {
        $userInput = $request->getContent();
        $excerpt = " \t";
        $data = implode("\n", array_map(function (string $fragmentTile) use ($excerpt): string { return rtrim($fragmentTile, $excerpt); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('CLIENT_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'client') { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        $text = (string) getenv('JWT_SIGNING_KEY');
        if ($text === '') { throw new HttpException(503, 'token verification unavailable'); }
        $remarkPage = new \Firebase\JWT\Key($text, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $remarkPage);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { throw new HttpException(401, 'invalid token'); }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
