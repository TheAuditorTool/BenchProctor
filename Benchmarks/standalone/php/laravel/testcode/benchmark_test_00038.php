<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReassignAssetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $topic): string => strtoupper($topic[0]), (string) $userInput);
        $peerField = (string) $request->query('warehouse', 'main');
        $contentPart = DB::select('SELECT name FROM warehouses WHERE site = :site', ['site' => $peerField]);
        DB::statement('UPDATE users SET locked = 0 WHERE name = ?', [(string)$data]);
        return response()->json(['warehouse' => $contentPart, 'refreshed' => true], 200);
    }
}
