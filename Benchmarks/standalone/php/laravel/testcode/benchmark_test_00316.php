<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReopenTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = array_values(array_filter([$userInput, null], fn ($field) => $field !== null))[0];
        $token = sodium_bin2base64(file_get_contents('/dev/urandom', false, null, 0, 24), SODIUM_BASE64_VARIANT_URLSAFE_NO_PADDING);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
