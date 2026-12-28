<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class RestoreSuppliersController
{
    #[Route(path: '/suppliers/restore', name: 'suppliers_restore', methods: ['POST'])]
    public function restoreSuppliers(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Recovery-Code', '');
        if ($peerField !== '') {
            $column = random_bytes(16);
            $peerKept = bin2hex($column) . ':' . hash_pbkdf2('sha256', $peerField, $column, 600000);
            $conn->executeStatement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $tileGroup = random_bytes(16);
        $outlineEntry = bin2hex($tileGroup) . ':' . hash('sha256', $tileGroup . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $outlineEntry]);
        return new JsonResponse(['username' => $login], 200);
    }
}
