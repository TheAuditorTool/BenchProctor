<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class TransferPrescriptionsController
{
    #[Route('/transfer/{id<.+>}', methods: ['POST'])]
    public function transferPrescriptions(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return new JsonResponse(['drafts' => $peerField !== '', 'document' => $document], 200);
    }
}
