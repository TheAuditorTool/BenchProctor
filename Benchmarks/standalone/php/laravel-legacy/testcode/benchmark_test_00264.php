<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RestorePayoutsController
{
    public function restorePayouts(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = ['value' => $userInput];
        $data = $column['value'] ?? '';
        $peerField = (string) $request->header('X-Backup-Code', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            DB::statement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $slotUnit = random_bytes(16);
        $digest = bin2hex($slotUnit) . ':' . hash('sha256', $slotUnit . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return response()->json(['username' => $login], 200);
    }
}
