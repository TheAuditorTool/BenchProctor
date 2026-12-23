<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveGuestsController
{
    public function approveGuests(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $posting = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $posting);
        $headingRecord = stream_get_contents($posting[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $headingRecord], 200);
    }
}
