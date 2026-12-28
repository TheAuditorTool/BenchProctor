<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'partners_', path: '/partners')]
class TrackPartnersController
{
    #[Route('/track', methods: ['POST'])]
    public function trackPartners(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $record = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($record) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/client/*.key') ?: [] as $chunkColumn) { $peerKeys[basename($chunkColumn, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($chunkColumn)), 'HS256'); }
            if ($peerKeys === []) { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        $piece = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $element) { $piece[basename($element, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($element)), 'HS256'); }
        if ($piece === []) { throw new HttpException(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $piece);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
