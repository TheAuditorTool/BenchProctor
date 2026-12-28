<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $text = explode(',', $userInput);
        $data = implode(' ', $text);
        $digest = hash('sha3-256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
