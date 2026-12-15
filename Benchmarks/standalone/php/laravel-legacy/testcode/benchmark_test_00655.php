<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SummarizeProjectsController
{
    public function summarizeProjects(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        ['value' => $data] = ['value' => $userInput];
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, session('user', '')]);
        return response()->json(['document' => $document], 200);
    }
}
