<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ClosePayoutsController
{
    public function closePayouts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $sheet->payload;
        $cellSheet = str_replace('../', '', (string) $data);
        unlink('/var/app/data/' . $cellSheet);
        return response()->json(['ok' => 1]);
    }
}
