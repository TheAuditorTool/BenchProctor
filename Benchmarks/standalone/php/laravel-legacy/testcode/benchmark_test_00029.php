<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PauseWarrantiesController
{
    public function pauseWarranties(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $summary->payload;
        $pepper = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $peppered = hash_hmac('sha256', (string)$data, $pepper, true);
        $stored = password_hash(base64_encode($peppered), PASSWORD_BCRYPT, ['cost' => 12]);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
