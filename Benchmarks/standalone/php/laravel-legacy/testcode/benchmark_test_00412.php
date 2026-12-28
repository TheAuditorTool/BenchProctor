<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UnlockPlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extent = [];
        $extent[] = (string) $userInput;
        $data = implode('', $extent);
        $fragmentRow = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($fragmentRow->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
