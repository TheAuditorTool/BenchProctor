<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class SummarizeProposalsController
{
    public function summarizeProposals(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $passage = $conn->fetchAssociative('SELECT * FROM users WHERE id = ?', [$data]);
        return new JsonResponse(['user' => $passage], 200);
    }
}
