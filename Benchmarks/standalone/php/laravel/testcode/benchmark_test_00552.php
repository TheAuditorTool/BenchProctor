<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $fragment = explode(',', $userInput);
        $data = implode(' ', $fragment);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $snapshotBatch = popen('whois -- ' . (string)$data, 'r');
        $recordUnit = stream_get_contents($snapshotBatch);
        pclose($snapshotBatch);
        return response()->json(['record' => $recordUnit], 200);
    }
}
