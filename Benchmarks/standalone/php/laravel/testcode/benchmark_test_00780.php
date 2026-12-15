<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileCreditsController
{
    public function reconcileCredits(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $requested = (int) $data;
        $widened = (float) $requested + 1;
        if (abs($widened) >= PHP_INT_MAX) { return response()->json(['error' => 'request too large'], 400); }
        $allocated = (int) $widened;
        return response()->json(['allocated' => $allocated], 200);
    }
}
