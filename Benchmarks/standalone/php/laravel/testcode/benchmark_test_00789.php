<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitFleetsController
{
    public function splitFleets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
