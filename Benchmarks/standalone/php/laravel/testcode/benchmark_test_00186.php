<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BenchmarkTest00186Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        mt_srand(ctype_digit((string)$data) ? (int)$data : 42);
        $token = mt_rand();
        DB::statement('UPDATE users SET token_hash = ? WHERE email = ?', [(string)$token, (string)$data]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
