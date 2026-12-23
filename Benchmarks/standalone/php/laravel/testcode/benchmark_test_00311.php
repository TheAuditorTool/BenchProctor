<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateTransfersController
{
    public function activateTransfers(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $phrase = escapeshellarg((string)$data);
        $lookup = function () use ($phrase) {
            passthru('whois -- ' . (string)$phrase);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
