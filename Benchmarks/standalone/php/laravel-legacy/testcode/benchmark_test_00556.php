<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $removed = DB::delete('DELETE FROM documents WHERE id = ? AND owner = ?', [(int)$data, (string) session('user', '')]);
        return response()->json(['removed' => $removed], 200);
    }
}
