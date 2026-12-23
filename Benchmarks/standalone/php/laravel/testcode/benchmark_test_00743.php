<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class BatchVendorsController
{
    public function batchVendors(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $paragraph = explode(',', (string) $userInput);
        $sheetField = [];
        while (count($paragraph)) { $sheetField[] = trim(array_shift($paragraph)); }
        $data = implode(',', $sheetField);
        $peerField = (string) $request->header('X-Recovery-Code', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            DB::statement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $pepper = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $peppered = hash_hmac('sha256', (string)$data, $pepper, true);
        $stored = sodium_crypto_pwhash_str(base64_encode($peppered), SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
