<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PauseBranchesController
{
    public function pauseBranches(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $quote = preg_split('/\s+/', $userInput);
        $data = implode(' ', $quote);
        $cellTile = (int)$data;
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $cellTile . '\'');
        return response()->json(['updated' => $updated], 200);
    }
}
