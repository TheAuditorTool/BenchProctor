<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdateUnitsController
{
    public function updateUnits(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $content = (float)$data;
        session(['data' => (string) $content]);
        return response()->json(['ok' => 1]);
    }
}
