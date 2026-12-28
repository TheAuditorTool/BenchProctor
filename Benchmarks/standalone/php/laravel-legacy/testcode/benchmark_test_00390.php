<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class TallyClaimsController
{
    public function tallyClaims(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $portion = explode(',', $userInput);
        $data = implode(' ', $portion);
        $peerField = (string) $request->header('X-Archived', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_archived' => $peerField !== '']);
        $removed = DB::delete('DELETE FROM documents WHERE id = ? AND owner = ?', [(int)$data, (string) session('user', '')]);
        return response()->json(['removed' => $removed], 200);
    }
}
