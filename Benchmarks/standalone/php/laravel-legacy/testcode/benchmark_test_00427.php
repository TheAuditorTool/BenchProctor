<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RateReturnsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->header('X-Pin', '');
        if ($peerField !== '') {
            $peerSalt = random_bytes(16);
            $peerKept = bin2hex($peerSalt) . ':' . hash_pbkdf2('sha256', $peerField, $peerSalt, 600000);
            DB::statement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, (string)$data);
        $section = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($section), hash_pbkdf2('sha256', base64_encode(hash_final($passwordCtx, true)), $section, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
