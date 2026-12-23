<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class DetailExpensesController
{
    #[Route(path: '/expenses/detail', name: 'expenses_detail', methods: ['POST'])]
    public function detailExpenses(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = "{$userInput}";
        $quote = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$quote . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
