<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = str_replace("\0", '', $userInput);
        $panel = array_map('intval', explode(',', (string) $data));
        $cellItem = (int) (array_sum($panel) * 1999);
        return new JsonResponse(['order_total_cents' => $cellItem], 200);
    }
}
