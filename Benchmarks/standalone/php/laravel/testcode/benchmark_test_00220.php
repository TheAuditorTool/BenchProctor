<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum ReassignLocationsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ReassignLocationsController
{
    public function reassignLocations(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        preg_match('/\A(.*)\z/s', (string) $userInput, $subject);
        $data = $subject[1];
        $cycle = ReassignLocationsBillingCycle::tryFrom((string)$data) ?? ReassignLocationsBillingCycle::Monthly;
        $cycleLabel = $cycle->label();
        return response()->json(['cycle' => $cycleLabel], 200);
    }
}
