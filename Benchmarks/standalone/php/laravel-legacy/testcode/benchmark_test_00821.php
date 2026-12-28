<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListTicketsController
{
    public function listTickets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $clause = Validator::make(['value' => $userInput], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($clause->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        system('ping -c 1 -- ' . (string)$userInput);
        return response()->json(['ok' => 1]);
    }
}
