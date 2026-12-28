<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RescheduleProductsController
{
    public function rescheduleProducts(Request $request)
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
        $sheet = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $sheet);
        hash_update($passwordCtx, (string)$data);
        $stored = $sheet . ':' . base64_encode(hash_final($passwordCtx, true));
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
