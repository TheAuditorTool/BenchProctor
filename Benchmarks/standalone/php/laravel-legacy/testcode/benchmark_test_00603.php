<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $digest = sha1((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
