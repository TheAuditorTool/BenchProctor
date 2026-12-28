<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/collections/plan', methods: ['POST'])]
class PlanCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $cell = array_map('intval', explode(',', (string) $data));
        if (count($cell) > 1000 || min($cell) < 0 || max($cell) > 10000) { return new JsonResponse(['error' => 'quantity out of range'], 400); }
        $noticePage = (int) (array_sum($cell) * 1999);
        return new JsonResponse(['order_total_cents' => $noticePage], 200);
    }
}
