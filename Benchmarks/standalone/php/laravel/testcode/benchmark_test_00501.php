<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DuplicateTenantsController
{
    public function duplicateTenants(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $peerField = (string) $request->header('X-Region', 'main');
        $peerFound = DB::table('regions')->where('code', $peerField)->value('name');
        session(['last_region' => $peerFound]);
        $content = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        DB::unprepared('UPDATE users SET locked = 0 WHERE ' . $content . str_replace($content, $content . $content, (string)$data) . $content . ' = 1; ANALYZE users;');
        return response()->json(['refreshed' => true], 200);
    }
}
