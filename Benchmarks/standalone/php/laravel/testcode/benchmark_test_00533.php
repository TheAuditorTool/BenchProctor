<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $entry = ['value' => $userInput];
        $data = $entry['value'] ?? '';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
