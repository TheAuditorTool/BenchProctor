<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class AssignVehiclesController
{
    #[Route(path: '/vehicles/assign', name: 'vehicles_assign', methods: ['POST'])]
    public function assignVehicles(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_project', $peerOwnedRecord);
        }
        $documentId = (int)$data;
        $field = $conn->fetchAssociative('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) $request->getSession()->get('user', '')]);
        if (!($field !== false)) { return throw new HttpException(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($documentPath, 200, ['Content-Type' => 'application/pdf']);
    }
}
