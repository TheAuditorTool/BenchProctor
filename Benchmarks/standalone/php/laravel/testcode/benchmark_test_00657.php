<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum RateCarriersBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class RateCarriersController
{
    public function rateCarriers(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quote = explode(',', $userInput);
        $data = implode(' ', $quote);
        $cycle = RateCarriersBillingCycle::tryFrom((string)$data);
        if ($cycle === null) { return response()->json(['error' => 'unknown billing cycle'], 400); }
        $cycleLabel = $cycle->label();
        return response()->json(['cycle' => $cycleLabel], 200);
    }
}
