<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class UpdateAccountsController
{
    #[Route(path: '/accounts/update', name: 'accounts_update', methods: ['POST'])]
    public function updateAccounts(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $quantities = array_map('intval', explode(',', (string) $data));
        $widenedTotal = (float) array_sum($quantities) * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $widenedTotal;
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
