<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShowAssetsController
{
    public function showAssets(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = explode(',', (string) $userInput);
        $elementPart = [];
        while (count($summary)) { $elementPart[] = trim(array_shift($summary)); }
        $data = implode(',', $elementPart);
        $peerField = (string) $request->header('X-Pin', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            DB::statement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $entry = random_bytes(16);
        $digest = bin2hex($entry) . ':' . hash_pbkdf2('sha256', (string)$data, $entry, 600000);
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return response()->json(['username' => $login], 200);
    }
}
