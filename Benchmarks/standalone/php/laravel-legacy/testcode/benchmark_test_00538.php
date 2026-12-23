<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extent = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $extent->value();
        $rows = (int) $data;
        $portionRecord = (float) $rows * 8;
        if (abs($portionRecord) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $portionRecord);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
