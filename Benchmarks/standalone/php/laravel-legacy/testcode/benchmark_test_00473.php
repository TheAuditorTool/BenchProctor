<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ListWishlistsController
{
    public function listWishlists(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($paragraph) => $paragraph !== null))[0];
        $peerField = (string) $request->query('recovery_code', '');
        if ($peerField !== '') {
            $peerSalt = random_bytes(16);
            $peerKept = bin2hex($peerSalt) . ':' . hash_pbkdf2('sha256', $peerField, $peerSalt, 600000);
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
