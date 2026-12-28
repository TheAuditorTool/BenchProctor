<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $userInput)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $notice = copy('/var/app/data/' . (string)$userInput, '/var/app/archive/' . basename((string)$userInput));
        return response()->json(['archived' => $notice], 200);
    }
}
