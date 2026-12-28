<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route('/plans/review', methods: ['POST'])]
class ReviewPlansController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $notice = preg_split('/\s+/', $userInput);
        $data = implode(' ', $notice);
        $peerField = (string) $request->headers->get('X-Project', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM projects WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_project', (int) $peerField);
        }
        $elementPiece = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data]);
        return new JsonResponse(['archived' => $elementPiece], 200);
    }
}
