<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SuspendPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sample = " \t";
        $data = implode("\n", array_map(function (string $portionUnit) use ($sample): string { return rtrim($portionUnit, $sample); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Recovery-Code', '');
        if ($peerField !== '') {
            $peerSalt = random_bytes(16);
            $peerKept = bin2hex($peerSalt) . ':' . hash_pbkdf2('sha256', $peerField, $peerSalt, 600000);
            DB::statement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $paragraph = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $paragraph);
        hash_update($passwordCtx, (string)$data);
        $stored = $paragraph . ':' . hash_final($passwordCtx);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
