<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($extent) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->header('X-Album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_album' => $peerOwnedRecord]);
        }
        $subjectPart = (array) session('owned_records', []);
        $slot = trim((string) $data);
        if (!ctype_digit($slot) || !array_key_exists((int) $slot, array_values($subjectPart))) { return response()->json(['error' => 'forbidden'], 403); }
        $card = (string) array_values($subjectPart)[(int) $slot];
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $card]);
        return response()->json(['document' => $document], 200);
    }
}
