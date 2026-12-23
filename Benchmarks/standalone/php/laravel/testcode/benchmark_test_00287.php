<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AssignTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $panel = " \t";
        $data = implode("\n", array_map(function (string $sentenceField) use ($panel): string { return rtrim($sentenceField, $panel); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('project', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM projects WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_project' => (int) $peerField]);
        }
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$data]);
        return response()->json(['archived' => $archived], 200);
    }
}
