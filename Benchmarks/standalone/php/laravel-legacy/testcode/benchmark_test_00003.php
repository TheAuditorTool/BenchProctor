<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldDepartmentsController
{
    public function holdDepartments(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }
}
