<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankAllocationsController
{
    public function rankAllocations(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $pipes = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $record = (string) stream_get_contents($pipes[1]);
        proc_close($lookup);
        return response()->json(['record' => $record], 200);
    }
}
