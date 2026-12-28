<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

class CreatePositionsController
{
    #[Route(path: '/positions/create', name: 'positions_create', methods: ['POST'])]
    public function createPositions(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = json_decode($userInput, true)['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid device token'], 401); }
            $request->getSession()->set('last_device', $peerToken['sub'] ?? '');
        }
        $jwt = (string)$data;
        $strip = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $quoteItem = new \Firebase\JWT\Key($strip, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $quoteItem);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
