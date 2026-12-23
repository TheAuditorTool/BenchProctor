<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PublishPartnersController
{
    public function publishPartners(Request $request)
    {
        $userInput = $request->input('field', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $part = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $dbh = DB::getPdo();
        $stmt = $dbh->prepare('SELECT * FROM users WHERE ' . $part . str_replace($part, $part . $part, (string)$data) . $part . ' = 1');
        $stmt->execute();
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        return response()->json(['rows' => $rows], 200);
    }
}
