<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = [];
        foreach (explode(',', (string) $userInput) as $topicLot) { $sample[] = trim($topicLot); }
        $data = implode(',', $sample);
        $requested = (int) $data;
        $allocated = (int) ($requested + 1);
        return response()->json(['allocated' => $allocated], 200);
    }
}
