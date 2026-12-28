<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class TransferPledgesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrasePart = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $phrasePart->value();
        $documentId = (int)$data;
        $panelField = $conn->fetchAssociative('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) $request->getSession()->get('user', '')]);
        if (!($panelField !== false)) { return throw new HttpException(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($documentPath, 200, ['Content-Type' => 'application/pdf']);
    }
}
