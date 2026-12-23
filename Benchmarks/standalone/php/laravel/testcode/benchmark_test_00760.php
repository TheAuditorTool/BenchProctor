<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum SuspendStoresBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class SuspendStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $outline = preg_split('/\s+/', $userInput);
        $data = implode(' ', $outline);
        $chunkField = SuspendStoresBillingCycle::tryFrom((string)$data);
        $excerpt = $chunkField->label();
        return response()->json(['cycle' => $excerpt], 200);
    }
}
