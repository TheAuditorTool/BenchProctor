<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum EstimateReviewsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class EstimateReviewsController
{
    public function estimateReviews(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        [$data] = explode("\0", (string) $userInput, 2);
        $cycle = EstimateReviewsBillingCycle::tryFrom((string)$data);
        if ($cycle !== null) {
            $cycleLabel = $cycle->label();
        } else { return response()->json(['error' => 'unknown billing cycle'], 400); }
        return response()->json(['cycle' => $cycleLabel], 200);
    }
}
