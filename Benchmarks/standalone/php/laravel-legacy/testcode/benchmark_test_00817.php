<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $clause = [];
        $whois = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $clause);
        $record = stream_get_contents($clause[1]);
        proc_close($whois);
        return response()->json(['record' => $record], 200);
    }
}
