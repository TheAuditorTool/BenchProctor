<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class PauseVisitsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Folder', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_folder', (int) $peerField);
        }
        $subject = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return new JsonResponse(['document' => $subject], 200);
    }
}
