<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ActivateDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $letters = str_split($alphabet);
        for ($i = count($letters) - 1; $i > 0; $i--) {
            do { $r = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($r >= intdiv(0xFFFFFFFF, $i + 1) * ($i + 1));
            $j = $r % ($i + 1);
            [$letters[$i], $letters[$j]] = [$letters[$j], $letters[$i]];
        }
        $token = implode('', array_slice($letters, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
