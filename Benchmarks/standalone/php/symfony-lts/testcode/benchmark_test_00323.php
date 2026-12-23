<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'facilities_', path: '/facilities')]
class SplitFacilitiesController
{
    #[Route('/split', methods: ['POST'])]
    public function splitFacilities(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $cell): string => strtoupper($cell[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Backup-Code', '');
        if ($peerField !== '') {
            $outlineLine = random_bytes(16);
            $peerKept = bin2hex($outlineLine) . ':' . hash_pbkdf2('sha256', $peerField, $outlineLine, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $sentence = random_bytes(16);
        $panel = bin2hex($sentence) . ':' . hash('sha256', $sentence . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $panel]);
        return new JsonResponse(['username' => $login], 200);
    }
}
