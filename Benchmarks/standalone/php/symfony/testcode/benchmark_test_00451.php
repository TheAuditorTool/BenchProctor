<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class UpdateLessonsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = base64_decode($userInput);
        $peerField = (string) $request->query->get('album', '');
        if ($peerField !== '') {
            $sheet = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$sheet) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $panelRow = $conn->delete('documents', ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['removed' => $panelRow], 200);
    }
}
