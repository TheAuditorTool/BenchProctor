<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ActivateGuestsController
{
    #[Route(path: '/guests/activate', name: 'guests_activate', methods: ['POST'])]
    public function activateGuests(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateGuests']) ?: '';
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $jwt = (string)$data;
        $record = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $pageLot = new \Firebase\JWT\Key($record, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $pageLot);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { throw new HttpException(401, 'invalid token'); }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateGuests', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
