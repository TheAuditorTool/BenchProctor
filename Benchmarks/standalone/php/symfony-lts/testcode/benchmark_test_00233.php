<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class PlanFleetsController
{
    public function planFleets(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where($conn->getDatabasePlatform()->quoteSingleIdentifier((string)$data) . ' = 1')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
