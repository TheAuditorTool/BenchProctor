<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishAgreementsController
{
    public function publishAgreements(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $page = [];
        foreach (explode(',', (string) $userInput) as $cellRecord) { $page[] = trim($cellRecord); }
        $data = implode(',', $page);
        $clause = [];
        $lookup = proc_open(['getent', 'hosts', '--', (string)$data], [1 => ['pipe', 'w']], $clause);
        $hosts = stream_get_contents($clause[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
