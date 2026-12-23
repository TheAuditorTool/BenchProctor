<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockLessonsController
{
    public function lockLessons(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listing = function ($excerptField): string { return trim((string) $excerptField); };
        $data = $listing($userInput);
        $peerField = (string) $request->header('X-Backup-Code', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            DB::statement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $clause = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $clause);
        hash_update($passwordCtx, (string)$data);
        $stored = $clause . ':' . hash_final($passwordCtx);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
