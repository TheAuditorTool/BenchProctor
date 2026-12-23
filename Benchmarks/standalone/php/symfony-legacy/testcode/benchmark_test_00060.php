<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class BatchVenuesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_album', $peerOwnedRecord);
        }
        $element = (int)$data;
        $pagePanel = $conn->fetchAssociative('SELECT id FROM documents WHERE id = ? AND owner = ?', [$element, (string) $request->getSession()->get('user', '')]);
        if (!($pagePanel !== false)) { return throw new HttpException(404, 'not found'); }
        $topic = '/var/app/documents/' . $element . '.pdf';
        if (!is_file($topic)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($topic, 200, ['Content-Type' => 'application/pdf']);
    }
}
