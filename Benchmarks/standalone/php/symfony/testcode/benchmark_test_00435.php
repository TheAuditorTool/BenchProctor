<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

enum HoldEstimatesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route('/estimates/hold', methods: ['POST'])]
class HoldEstimatesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = ['value' => $userInput];
        $data = $paragraph['value'] ?? '';
        $elementUnit = HoldEstimatesBillingCycle::tryFrom((string)$data) ?? HoldEstimatesBillingCycle::Monthly;
        $portion = $elementUnit->label();
        return new JsonResponse(['cycle' => $portion], 200);
    }
}
