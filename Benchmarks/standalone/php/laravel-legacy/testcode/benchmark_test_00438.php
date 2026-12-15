<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SubmitArticlesController
{
    public function submitArticles(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['document' => $document], 200);
    }
}
