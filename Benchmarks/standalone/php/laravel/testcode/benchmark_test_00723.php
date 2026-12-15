<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ClosePaymentsController
{
    public function closePayments(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $pageNumber = (string) $request->query('page', '1');
        $pageCheck = Validator::make(['page' => $pageNumber], ['page' => ['regex:#^[0-9]{1,4}$#D']]);
        if ($pageCheck->fails()) { return response()->json(['error' => 'invalid page'], 400); }
        $_valid = Validator::make(['value' => (string)$userInput], ['value' => ['regex:#^[a-zA-Z0-9 _.%~\\-]+$#D']]);
        if ($_valid->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = (string)$userInput;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $processed . "']");
        return response()->json(['page' => (int) $pageNumber, 'users' => $matches ?: []], 200);
    }
}
