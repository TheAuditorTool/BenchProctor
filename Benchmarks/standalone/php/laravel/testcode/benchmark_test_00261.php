<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class EstimateCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $identQuote = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        DB::unprepared('UPDATE users SET locked = 0 WHERE ' . $identQuote . str_replace($identQuote, $identQuote . $identQuote, (string)$data) . $identQuote . ' = 1; ANALYZE users;');
        return response()->json(['refreshed' => true], 200);
    }
}
