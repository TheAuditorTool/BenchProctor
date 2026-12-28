<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class FinalizeWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $part): string => strtoupper($part[0]), (string) $userInput);
        $peerField = (string) $request->query('backup_code', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            DB::statement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $portionBlock = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $portionBlock);
        hash_update($passwordCtx, (string)$data);
        $stored = $portionBlock . ':' . base64_encode(hash_final($passwordCtx, true));
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
