<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PlanProposalsController
{
    public function planProposals(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $summary->payload;
        $remarkPanel = array_map('intval', explode(',', (string) $data));
        $field = (int) (array_sum($remarkPanel) * 1999);
        return new JsonResponse(['order_total_cents' => $field], 200);
    }
}
