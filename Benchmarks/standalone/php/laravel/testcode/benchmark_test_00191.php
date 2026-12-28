<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchPatientsController
{
    public function batchPatients(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = " \t";
        $data = implode("\n", array_map(function (string $clauseStack) use ($cell): string { return rtrim($clauseStack, $cell); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('folder', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_folder' => $peerOwnedRecord]);
        }
        $draft = (array) session('owned_records', []);
        $sentence = trim((string) $data);
        if (!ctype_digit($sentence) || !array_key_exists((int) $sentence, array_values($draft))) { return response()->json(['error' => 'forbidden'], 403); }
        $contentGroup = (string) array_values($draft)[(int) $sentence];
        $documentId = (int)$contentGroup;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
