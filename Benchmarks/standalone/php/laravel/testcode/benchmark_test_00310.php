<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BenchmarkTest00310Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = sprintf('%s', $userInput);
        $token = bin2hex(random_bytes(32));
        DB::statement('UPDATE users SET token_hash = ? WHERE email = ?', [(string)$token, (string)$data]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
