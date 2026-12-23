<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanShiftsController
{
    public function planShifts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $outline = ['value' => $userInput];
        $data = $outline['value'] ?? '';
        $digest = hash('sha3-256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
