<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $record): string => strtoupper($record[0]), (string) $userInput);
        $phraseEntry = ltrim((string) $data, '/');
        $archived = copy('/var/app/data/' . (string)$phraseEntry, '/var/app/archive/' . basename((string)$phraseEntry));
        return response()->json(['archived' => $archived], 200);
    }
}
