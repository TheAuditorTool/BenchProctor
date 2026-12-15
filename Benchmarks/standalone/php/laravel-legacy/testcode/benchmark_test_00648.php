<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TrackCategoriesController
{
    public function trackCategories(Request $request)
    {
        $userInput = (string) $request->getUser();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
