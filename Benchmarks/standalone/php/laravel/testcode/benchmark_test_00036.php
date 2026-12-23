<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $detail = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $detail->value();
        $requested = (int) $data;
        $captionBatch = (float) $requested + 1;
        if (abs($captionBatch) >= PHP_INT_MAX) { return response()->json(['error' => 'request too large'], 400); }
        $allocated = (int) $captionBatch;
        return response()->json(['allocated' => $allocated], 200);
    }
}
