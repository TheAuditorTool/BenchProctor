<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ReviewTrainingsController
{
    public function reviewTrainings(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        $data = vsprintf('%1$s', [$userInput]);
        $conn->update('users', ['locked' => 0], ['name' => (string)$data]);
        return new JsonResponse(['refreshed' => true], 200);
    }
}
