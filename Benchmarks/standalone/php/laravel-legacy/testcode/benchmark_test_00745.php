<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CreatePositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ? AND owner = ?', ['archive', (int)$data, (string) session('user', '')]);
        return response()->json(['archived' => $archived], 200);
    }
}
