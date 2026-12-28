<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReserveTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = urldecode($userInput);
        $peerField = (string) $request->query('hidden', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_hidden' => $peerField !== '']);
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['document' => $document], 200);
    }
}
