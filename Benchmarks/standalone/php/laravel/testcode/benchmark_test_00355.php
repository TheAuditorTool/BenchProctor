<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitBenefitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $phrase = [];
        foreach (explode(',', (string) $userInput) as $topicLot) { $phrase[] = trim($topicLot); }
        $data = implode(',', $phrase);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        system('ping -c 1 -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
