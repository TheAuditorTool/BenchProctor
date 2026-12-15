<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HoldCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$data]);
        return response()->json(['archived' => $archived], 200);
    }
}
