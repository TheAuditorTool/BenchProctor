<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ScheduleTenantsController
{
    public function scheduleTenants(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $fieldRecord) use ($strip): string { return rtrim($fieldRecord, $strip); }, explode("\n", (string) $userInput)));
        $row = new \Random\Randomizer(new \Random\Engine\Mt19937());
        $token = bin2hex($row->getBytes(16));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
