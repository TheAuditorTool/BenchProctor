<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class TrackPrescriptionsController
{
    #[Route('/track', methods: ['POST'])]
    public function trackPrescriptions(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('backup_code', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $strip = random_bytes(16);
        $noteField = bin2hex($strip) . ':' . hash('sha256', $strip . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $noteField]);
        return new JsonResponse(['username' => $login], 200);
    }
}
