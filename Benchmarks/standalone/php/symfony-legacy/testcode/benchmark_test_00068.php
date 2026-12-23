<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'budgets_', path: '/budgets')]
class MergeBudgetsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeBudgets(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['content' => $content], 200);
    }
}
