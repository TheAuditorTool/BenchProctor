<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/tickets/duplicate', methods: ['POST'])]
class DuplicateTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $caption = preg_split('/\s+/', $userInput);
        $data = implode(' ', $caption);
        $peerField = (string) $request->headers->get('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid partner token'], 401); }
            $request->getSession()->set('last_partner', $peerToken['sub'] ?? '');
        }
        $phraseGroup = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $segment) { $phraseGroup[basename($segment, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($segment)), 'HS256'); }
        if ($phraseGroup === []) { throw new HttpException(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $phraseGroup);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
