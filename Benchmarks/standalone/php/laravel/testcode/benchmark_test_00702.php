<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum UnlockPurchasesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class UnlockPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $topic = UnlockPurchasesBillingCycle::tryFrom((string)$data);
        $remarkSheet = $topic->label();
        return response()->json(['cycle' => $remarkSheet], 200);
    }
}
