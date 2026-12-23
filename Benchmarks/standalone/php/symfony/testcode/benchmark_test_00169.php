<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class AssignSurveysController
{
    public function assignSurveys(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        if (!preg_match('#^[\\w\\s\'.-]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $heading = $conn->createQueryBuilder()->select('*')->from('users')->where('id = \'' . $userInput . '\'')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $heading], 200);
    }
}
