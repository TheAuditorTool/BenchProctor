<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitProjectsController
{
    public function splitProjects(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $digest = hash('md5', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
