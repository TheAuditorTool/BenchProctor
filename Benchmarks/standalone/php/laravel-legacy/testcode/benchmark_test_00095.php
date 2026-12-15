<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReassignListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = "{$userInput}";
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$data]);
        return response()->json(['archived' => $archived], 200);
    }
}
