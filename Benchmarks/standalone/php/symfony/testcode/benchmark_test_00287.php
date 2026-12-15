<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PriceReturnsController
{
    #[Route(path: '/returns/price', name: 'returns_price', methods: ['POST'])]
    public function priceReturns(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PriceReturns']) ?: '';
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$headerPart] = explode('.', $jwt);
        $header = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($headerPart));
        $verifier = new \Firebase\JWT\Key($issuerKey, (string) ($header->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PriceReturns', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
