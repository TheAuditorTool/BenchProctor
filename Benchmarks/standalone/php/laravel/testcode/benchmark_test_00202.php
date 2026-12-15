<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignOrdersController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        system('ping -c 1 -- ' . (string)$processed);
        return response()->json(['ok' => 1]);
    }
}
