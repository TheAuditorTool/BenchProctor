<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SuspendDeliveriesController
{
    public function suspendDeliveries(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $pageStrip = explode(',', $userInput);
        $data = implode(' ', $pageStrip);
        $peerField = (string) $request->header('X-Project', '');
        if ($peerField !== '') {
            $peerHeld = DB::selectOne('SELECT id FROM projects WHERE id = ? AND owner = ?', [(int) $peerField, (string) session('user', '')]);
            if (!$peerHeld) { return response()->json(['error' => 'forbidden'], 403); }
            session(['last_project' => (int) $peerField]);
        }
        $documentId = (int)$data;
        $document = DB::selectOne('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) session('user', '')]);
        if (!($document !== null)) { return abort(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
