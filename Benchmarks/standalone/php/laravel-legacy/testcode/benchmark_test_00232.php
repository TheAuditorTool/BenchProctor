<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PinTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->header('X-Page', '1');
        $quoteUnit = (int)$peerField;
        $dbh = DB::getPdo();
        $stmt = $dbh->prepare('SELECT * FROM users WHERE id = :id');
        $stmt->execute(['id' => $data]);
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        return response()->json(['page' => $quoteUnit, 'rows' => $rows], 200);
    }
}
