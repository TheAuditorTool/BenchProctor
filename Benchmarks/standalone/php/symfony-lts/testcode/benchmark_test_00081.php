<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum RateDepositsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class RateDepositsController
{
    public function rateDeposits(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $record = RateDepositsBillingCycle::tryFrom((string)$userInput);
        if ($record === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $panelItem = $record->label();
        return new JsonResponse(['cycle' => $panelItem], 200);
    }
}
