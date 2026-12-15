<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class TallyToursController
{
    #[Route(path: '/tours/tally', name: 'tours_tally', methods: ['POST'])]
    public function tallyTours(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        $data = vsprintf('%1$s', [$userInput]);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $conn->executeQuery('SELECT * FROM users WHERE id = \'' . $processed . '\'');
        return new JsonResponse(["committed" => true]);
    }
}
