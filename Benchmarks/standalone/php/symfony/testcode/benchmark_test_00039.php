<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveAllocationsController
{
    #[Route(path: '/allocations/approve', name: 'allocations_approve', methods: ['POST'])]
    public function approveAllocations(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = explode(',', $userInput);
        $data = implode(' ', $part);
        $sentenceUnit = array_map('intval', explode(',', (string) $data));
        $segment = (int) (array_sum($sentenceUnit) * 1999);
        return new JsonResponse(['order_total_cents' => $segment], 200);
    }
}
