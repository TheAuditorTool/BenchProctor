<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $record = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $record);
        $noticeUnit = stream_get_contents($record[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $noticeUnit], 200);
    }
}
