<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $panel = [];
        foreach (explode(',', (string) $userInput) as $partBlock) { $panel[] = trim($partBlock); }
        $data = implode(',', $panel);
        $column = (string) $data;
        if (!str_starts_with($column, '/') || str_starts_with($column, '//') || str_contains($column, '\\') || preg_match('/[\x00-\x20]/', $column)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return redirect($column);
    }
}
