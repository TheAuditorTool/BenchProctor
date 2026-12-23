<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        $digest = md5((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
