<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum LockTimesheetsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class LockTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $outline = preg_split('/\s+/', $userInput);
        $data = implode(' ', $outline);
        $blockBatch = LockTimesheetsBillingCycle::tryFrom((string)$data);
        if ($blockBatch === null) { return response()->json(['error' => 'unknown billing cycle'], 400); }
        $sheet = $blockBatch->label();
        return response()->json(['cycle' => $sheet], 200);
    }
}
