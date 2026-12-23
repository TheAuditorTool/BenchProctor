<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldPlansController
{
    public function holdPlans(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $chunk = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return response()->json(['moved' => $chunk], 200);
    }
}
