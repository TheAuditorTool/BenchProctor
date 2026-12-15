<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class SplitForecastsController
{
    #[Route(path: '/forecasts/split', name: 'forecasts_split', methods: ['POST'])]
    public function splitForecasts(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        $data = urldecode($userInput);
        $stmt = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $rows = $stmt->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
