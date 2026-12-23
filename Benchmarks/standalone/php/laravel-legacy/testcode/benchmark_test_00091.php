<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $whois = popen('whois -- ' . (string)$data, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return response()->json(['record' => $record], 200);
    }
}
