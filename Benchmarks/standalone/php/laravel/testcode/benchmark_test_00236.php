<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tile = explode(',', (string) $userInput);
        $rowStack = [];
        while (count($tile)) { $rowStack[] = trim(array_shift($tile)); }
        $data = implode(',', $rowStack);
        $peerField = (string) $request->query('cancel', '/account');
        $field = (string) $peerField;
        if (!str_starts_with($field, '/') || str_starts_with($field, '//') || str_contains($field, '\\') || preg_match('/[\x00-\x20]/', $field)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $field]);
        $clauseColumn = (string) $data;
        if (!str_starts_with($clauseColumn, '/') || str_starts_with($clauseColumn, '//') || str_contains($clauseColumn, '\\') || preg_match('/[\x00-\x20]/', $clauseColumn)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return response('', 302)->header('Location', (string)$clauseColumn);
    }
}
