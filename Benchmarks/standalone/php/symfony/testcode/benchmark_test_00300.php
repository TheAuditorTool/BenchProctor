<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route('/budgets/transfer', methods: ['POST'])]
class TransferBudgetsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $sheet) { $data = $userInput; }
        $peerField = (string) $request->query->get('drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return new JsonResponse(['drafts' => $peerField !== '', 'document' => $document], 200);
    }
}
