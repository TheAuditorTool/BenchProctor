<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
