<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $column['value'];
        $clauseColumn = $request->file((string)$data);
        if ($clauseColumn !== null) {
            $notice = $clauseColumn->getClientOriginalName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['name' => $notice], 200);
    }
}
