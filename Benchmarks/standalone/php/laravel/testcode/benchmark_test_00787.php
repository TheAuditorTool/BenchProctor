<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $quotedArg = escapeshellarg((string)$data);
        $lookup = function () use ($quotedArg) {
            passthru('whois -- ' . (string)$quotedArg);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
