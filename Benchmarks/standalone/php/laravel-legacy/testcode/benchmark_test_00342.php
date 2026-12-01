<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BenchmarkTest00342Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        $token = bin2hex(random_bytes(32));
        DB::statement('UPDATE users SET token_hash = ? WHERE email = ?', [(string)$token, (string)$data]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
