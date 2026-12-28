<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/forecasts/cancel', methods: ['POST'])]
class CancelForecastsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CancelForecasts']) ?: '';
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid partner token'], 401); }
            $request->getSession()->set('last_partner', $peerToken['sub'] ?? '');
        }
        $jwt = (string)$data;
        $paragraph = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$remarkPanel] = explode('.', $jwt);
        $block = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($remarkPanel));
        $element = new \Firebase\JWT\Key($paragraph, (string) ($block->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $element);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CancelForecasts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
