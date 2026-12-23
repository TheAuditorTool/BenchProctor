<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReviewVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->header('X-Project', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM projects WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_project' => (int) $peerField]);
        }
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, session('user', '')]);
        return response()->json(['document' => $document], 200);
    }
}
