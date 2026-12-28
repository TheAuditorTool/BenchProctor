<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PlanForecastsController
{
    #[Route(path: '/forecasts/plan', name: 'forecasts_plan', methods: ['POST'])]
    public function planForecasts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $summary = array_map('intval', explode(',', (string) $userInput));
        $snapshotTile = (int) (array_sum($summary) * 1999);
        return new JsonResponse(['order_total_cents' => $snapshotTile], 200);
    }
}
