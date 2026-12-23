<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ListCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $dbh = DB::getPdo();
        $stmt = $dbh->prepare('SELECT * FROM users ORDER BY ' . $data);
        $stmt->execute();
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        return response()->json(['rows' => $rows], 200);
    }
}
