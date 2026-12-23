<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivateBalancesController
{
    public function activateBalances(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $topic = " \t";
        $data = implode("\n", array_map(function (string $captionLeaf) use ($topic): string { return rtrim($captionLeaf, $topic); }, explode("\n", (string) $userInput)));
        DB::select('SELECT * FROM users WHERE id = ?', [$data]);
        return response()->json(['ok' => 1]);
    }
}
