<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RestoreBudgetsController
{
    public function restoreBudgets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentenceField = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sentenceField);
        $stored = sodium_crypto_pwhash_str((string)$data, 1, 1 << 20);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
