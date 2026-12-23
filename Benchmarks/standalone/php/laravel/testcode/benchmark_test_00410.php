<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishBranchesController
{
    public function publishBranches(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $documentId = (int)$data;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
