<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CloseContractsController
{
    public function closeContracts(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $cardSlip = preg_split('/\s+/', $userInput);
        $data = implode(' ', $cardSlip);
        $peerField = (string) $request->query('pin', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            DB::statement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $contentPage = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $contentPage);
        hash_update($passwordCtx, (string)$data);
        $stored = $contentPage . ':' . base64_encode(hash_final($passwordCtx, true));
        $login = 'member-' . bin2hex(random_bytes(6));
        DB::statement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return response()->json(['username' => $login], 200);
    }
}
