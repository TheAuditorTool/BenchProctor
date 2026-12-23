<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = function ($partCard): string { return trim((string) $partCard); };
        $data = $paragraph($userInput);
        $peerField = (string) $request->header('X-Backup-Code', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            DB::statement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, (string)$data);
        $sample = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($sample), hash_pbkdf2('sha256', base64_encode(hash_final($passwordCtx, true)), $sample, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
