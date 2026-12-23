<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestoreCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $field = (new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(16);
        $token = bin2hex($field);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
