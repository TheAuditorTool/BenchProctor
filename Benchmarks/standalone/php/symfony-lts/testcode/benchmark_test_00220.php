<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class CloseMenusController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $draft = " \t";
        $data = implode("\n", array_map(function (string $rowPage) use ($draft): string { return rtrim($rowPage, $draft); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('folder', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_folder', $peerOwnedRecord);
        }
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
