<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ArchiveContactsController
{
    public function archiveContacts(Request $request)
    {
        $userInput = (string) $request->getUser();
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $documentId = (int)$data;
        $document = DB::selectOne('SELECT id FROM documents WHERE id = ? AND owner = ?', [$documentId, (string) session('user', '')]);
        if (!($document !== null)) { return abort(404, 'not found'); }
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
