<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PriceTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = base64_decode($userInput);
        $removed = DB::delete('DELETE FROM documents WHERE id = ? AND owner = ?', [(int)$data, (string) session('user', '')]);
        return response()->json(['removed' => $removed], 200);
    }
}
