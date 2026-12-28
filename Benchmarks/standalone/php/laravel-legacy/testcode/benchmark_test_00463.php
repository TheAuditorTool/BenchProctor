<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveAccountsController
{
    public function approveAccounts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $detail = realpath('/var/app/data/' . $data);
        if ($detail === false || strpos($detail, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$detail);
        return response()->json(['moved' => $moved], 200);
    }
}
