<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailCartsController
{
    public function detailCarts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quote = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $quote['value'];
        $clauseStack = $request->file((string)$data);
        $clause = $clauseStack->getClientOriginalName();
        return response()->json(['name' => $clause], 200);
    }
}
