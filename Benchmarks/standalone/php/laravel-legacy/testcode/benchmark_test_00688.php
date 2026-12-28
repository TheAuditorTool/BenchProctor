<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PausePledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->query('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $paragraphBlock = realpath('/var/app/data/' . $userInput);
        if ($paragraphBlock === false || strpos($paragraphBlock, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$paragraphBlock);
        return response()->json(['sort' => $peerField, 'moved' => $moved], 200);
    }
}
