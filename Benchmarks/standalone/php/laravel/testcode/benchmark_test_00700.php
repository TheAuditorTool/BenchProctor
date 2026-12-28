<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $posting = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $posting->value();
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
