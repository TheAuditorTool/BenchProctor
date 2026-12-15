<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PriceVendorsController
{
    public function priceVendors(Request $request)
    {
        $userInput = (string) $request->getUser();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
