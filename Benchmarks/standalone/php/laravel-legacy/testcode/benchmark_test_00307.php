<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeFulfillmentsController
{
    public function summarizeFulfillments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $_coerced = (float)$data;
        $processed = $_coerced;
        \Illuminate\Support\Facades\Session::put(['data' => (string) $processed, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
