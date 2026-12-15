<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $hasher = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
