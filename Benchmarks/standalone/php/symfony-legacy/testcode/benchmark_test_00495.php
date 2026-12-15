<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class DuplicateExpensesController
{
    #[Route(path: '/expenses/duplicate', name: 'expenses_duplicate', methods: ['POST'])]
    public function duplicateExpenses(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}
