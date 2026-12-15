<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class CancelProposalsController
{
    #[Route(path: '/proposals/cancel', name: 'proposals_cancel', methods: ['POST'])]
    public function cancelProposals(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, $request->getSession()->get('user', '')]);
        return new JsonResponse(['document' => $document], 200);
    }
}
