<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PublishInstallmentsController
{
    public function publishInstallments(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, session('user', '')]);
        return response()->json(['document' => $document], 200);
    }
}
