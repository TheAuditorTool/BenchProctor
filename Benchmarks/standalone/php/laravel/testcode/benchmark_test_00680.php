<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReservePatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = [];
        $section[] = (string) $userInput;
        $data = implode('', $section);
        $digest = sha1((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
