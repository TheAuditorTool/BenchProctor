<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sample['value'];
        $rows = (int) $data;
        $captionBlock = (float) $rows * 8;
        if (abs($captionBlock) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $captionBlock);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
