<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'trips_', path: '/trips')]
class PublishTripsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishTrips(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = base64_decode($userInput);
        $peerField = (string) $request->query->get('album', '');
        if ($peerField !== '') {
            $snapshot = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$snapshot) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $remarkLeaf = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $remarkLeaf], 200);
    }
}
