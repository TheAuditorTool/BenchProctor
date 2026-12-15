<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReservePortfoliosController
{
    public function reservePortfolios(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $hasher = new \phpseclib3\Crypt\Hash('sha256');
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
