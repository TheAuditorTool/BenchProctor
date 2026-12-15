<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        simplexml_load_string($userInput, 'SimpleXMLElement', LIBXML_NONET);
        return response()->json(['ok' => 1]);
    }
}
