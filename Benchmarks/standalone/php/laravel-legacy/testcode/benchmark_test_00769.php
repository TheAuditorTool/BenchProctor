<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReopenParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = [];
        foreach (explode(',', (string) $userInput) as $fragmentStack) { $summary[] = trim($fragmentStack); }
        $data = implode(',', $summary);
        $peerField = (string) $request->header('X-Project', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM projects WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_project' => (int) $peerField]);
        }
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ? AND owner = ?', ['archive', (int)$data, (string) session('user', '')]);
        return response()->json(['archived' => $archived], 200);
    }
}
