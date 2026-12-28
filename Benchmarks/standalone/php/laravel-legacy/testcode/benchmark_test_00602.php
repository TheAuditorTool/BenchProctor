<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$userInput . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
