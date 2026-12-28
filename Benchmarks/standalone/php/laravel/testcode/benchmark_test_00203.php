<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseProjectsController
{
    public function pauseProjects(Request $request)
    {
        $userInput = $request->getContent();
        ['value' => $data] = ['value' => $userInput];
        $field = (string) $data;
        if (!str_starts_with($field, '/') || str_starts_with($field, '//') || str_contains($field, '\\') || preg_match('/[\x00-\x20]/', $field)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return redirect($field);
    }
}
