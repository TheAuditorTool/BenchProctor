<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockTenantsController
{
    public function lockTenants(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = function ($blockItem): string { return trim((string) $blockItem); };
        $data = $element($userInput);
        $pepper = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $peppered = hash_hmac('sha256', (string)$data, $pepper, true);
        $cell = random_bytes(16);
        $stored = bin2hex($cell) . ':' . hash_pbkdf2('sha256', base64_encode($peppered), $cell, 600000);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
