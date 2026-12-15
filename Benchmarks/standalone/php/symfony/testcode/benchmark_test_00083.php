<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class CreatePurchasesController
{
    public function createPurchases(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $documentId = (int)$data;
        $document = $conn->fetchAssociative('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) $request->getSession()->get('user', '')]);
        if (!($document !== false)) { return throw new HttpException(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($documentPath, 200, ['Content-Type' => 'application/pdf']);
    }
}
