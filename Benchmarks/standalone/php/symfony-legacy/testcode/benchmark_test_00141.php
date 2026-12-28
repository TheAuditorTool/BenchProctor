<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class TallyTermsController
{
    #[Route(path: '/terms/tally/{id<.+>}', name: 'terms_tally', methods: ['POST'])]
    public function tallyTerms(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, $request->getSession()->get('user', '')]);
        return new JsonResponse(['drafts' => $peerField !== '', 'document' => $document], 200);
    }
}
