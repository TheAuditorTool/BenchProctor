<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class DetailVendorsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $excerpt = (array) $request->getSession()->get('owned_records', []);
        $subjectColumn = trim((string) $data);
        if (!ctype_digit($subjectColumn) || !array_key_exists((int) $subjectColumn, array_values($excerpt))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $paragraphExtent = (string) array_values($excerpt)[(int) $subjectColumn];
        $documentId = (int)$paragraphExtent;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($documentPath, 200, ['Content-Type' => 'application/pdf']);
    }
}
