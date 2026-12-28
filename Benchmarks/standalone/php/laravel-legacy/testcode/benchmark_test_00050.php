<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ConfirmTicketsController
{
    public function confirmTickets(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $phrase->payload;
        $pepper = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $peppered = hash_hmac('sha256', (string)$data, $pepper, true);
        $stored = base64_encode($peppered);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
