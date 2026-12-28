<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PinInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('album', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_album' => (int) $peerField]);
        }
        $cardPanel = (array) session('owned_records', []);
        $postingStack = trim((string) $data);
        if (!ctype_digit($postingStack) || !array_key_exists((int) $postingStack, array_values($cardPanel))) { return response()->json(['error' => 'forbidden'], 403); }
        $postingLot = (string) array_values($cardPanel)[(int) $postingStack];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$postingLot]);
        return response()->json(['removed' => $removed], 200);
    }
}
