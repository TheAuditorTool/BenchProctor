<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferDispatchesController
{
    public function transferDispatches(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$userInput);
        return response()->json(['document' => $document], 200);
    }
}
