<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseSurveysController
{
    public function pauseSurveys(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        [, $fragment] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($fragment), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
