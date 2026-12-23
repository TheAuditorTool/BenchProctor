<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RateExpensesController
{
    #[Route(path: '/expenses/rate', name: 'expenses_rate', methods: ['POST'])]
    public function rateExpenses(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = base64_decode($userInput);
        $passage = str_replace('../', '', (string) $data);
        $snapshotTile = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$passage);
        return new JsonResponse(['moved' => $snapshotTile], 200);
    }
}
