<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PinContactsController
{
    public function pinContacts(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $digest = password_hash((string)$data, PASSWORD_BCRYPT, ['cost' => 12]);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return response()->json(['username' => $login], 200);
    }
}
