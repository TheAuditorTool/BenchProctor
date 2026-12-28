<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ReconcileTripsController
{
    #[Route(path: '/trips/reconcile', name: 'trips_reconcile', methods: ['POST'])]
    public function reconcileTrips(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $posting = preg_split('/\s+/', $userInput);
        $data = implode(' ', $posting);
        $paragraphStrip = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $sentenceLot = hash_hmac('sha256', (string)$data, $paragraphStrip, true);
        $stored = base64_encode($sentenceLot);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
