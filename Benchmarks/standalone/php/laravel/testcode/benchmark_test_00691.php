<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum SuspendTransfersBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class SuspendTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $cycle = SuspendTransfersBillingCycle::tryFrom((string)$data);
        if ($cycle !== null) {
            $cycleLabel = $cycle->label();
        } else { return response()->json(['error' => 'unknown billing cycle'], 400); }
        return response()->json(['cycle' => $cycleLabel], 200);
    }
}
