<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveKitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
