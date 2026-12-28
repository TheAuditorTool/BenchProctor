<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransferDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($paragraph) => $paragraph !== null))[0];
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, (string)$data);
        $stored = password_hash(base64_encode(hash_final($passwordCtx, true)), PASSWORD_BCRYPT, ['cost' => 12]);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
