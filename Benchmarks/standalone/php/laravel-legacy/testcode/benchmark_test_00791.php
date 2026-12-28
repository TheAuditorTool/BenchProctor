<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SplitAddressesController
{
    public function splitAddresses(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $digest = password_hash((string)$data, PASSWORD_BCRYPT, ['cost' => 12]);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return response()->json(['username' => $login], 200);
    }
}
