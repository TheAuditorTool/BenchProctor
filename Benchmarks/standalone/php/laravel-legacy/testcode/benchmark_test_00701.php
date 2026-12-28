<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum ApproveExpensesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ApproveExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $outline = explode(',', $userInput);
        $data = implode(' ', $outline);
        $cycle = ApproveExpensesBillingCycle::tryFrom((string)$data);
        $cycleLabel = $cycle->label();
        return response()->json(['cycle' => $cycleLabel], 200);
    }
}
