<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SubmitBalancesController
{
    #[Route(path: '/balances/submit', name: 'balances_submit', methods: ['POST'])]
    public function submitBalances(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $segment = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $segment->payload;
        $draftGroup = array_map('intval', explode(',', (string) $data));
        $paragraph = array_sum($draftGroup) * 1999;
        if (!is_int($paragraph)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['order_total_cents' => $paragraph], 200);
    }
}
