<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestoreTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $listing = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $listing->payload;
        $sectionSheet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $passage = str_split($sectionSheet);
        for ($i = count($passage) - 1; $i > 0; $i--) {
            $partStack = random_int(0, $i);
            [$passage[$i], $passage[$partStack]] = [$passage[$partStack], $passage[$i]];
        }
        $token = implode('', array_slice($passage, 0, 24));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
