<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $memo = copy('/var/app/data/' . (string)$userInput, '/var/app/archive/' . basename((string)$userInput));
        return response()->json(['archived' => $memo], 200);
    }
}
