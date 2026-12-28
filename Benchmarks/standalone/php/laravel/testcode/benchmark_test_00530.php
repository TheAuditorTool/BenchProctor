<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailWorkordersController
{
    public function detailWorkorders(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = preg_split('/\s+/', $userInput);
        $data = implode(' ', $listing);
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return response()->json(['ok' => 1]);
    }
}
