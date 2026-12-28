<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $passage = preg_split('/\s+/', $userInput);
        $data = implode(' ', $passage);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
