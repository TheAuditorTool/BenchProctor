<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class NotifyExpensesController
{
    public function notifyExpenses(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query('archived', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_archived' => $peerField !== '']);
        $documentId = (int)$data;
        $document = DB::selectOne('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) session('user', '')]);
        if (!($document !== null)) { return abort(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
