<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateCreditsController
{
    public function createCredits(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $item = function ($contentPiece): string { return trim((string) $contentPiece); };
        $data = $item($userInput);
        $peerField = (string) $request->query('utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_utility' => $peerField]);
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
