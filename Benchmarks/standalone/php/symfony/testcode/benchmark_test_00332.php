<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class CloseProposalsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query->get('album', '');
        if ($peerField !== '') {
            $outline = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$outline) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $remarkItem = (int)$data;
        $snapshot = '/var/app/documents/' . $remarkItem . '.pdf';
        if (!is_file($snapshot)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($snapshot, 200, ['Content-Type' => 'application/pdf']);
    }
}
