<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class ReconcileTicketsController
{
    public function reconcileTickets(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $updated = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = ?', [$data]);
        return new JsonResponse(['updated' => $updated], 200);
    }
}
