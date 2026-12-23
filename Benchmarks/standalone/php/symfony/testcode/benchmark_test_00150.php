<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DetailPlansController
{
    #[Route(path: '/plans/detail', name: 'plans_detail', methods: ['POST'])]
    public function detailPlans(Request $request)
    {
        $userInput = $request->getContent();
        $clause = ['value' => $userInput];
        $data = $clause['value'] ?? '';
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
