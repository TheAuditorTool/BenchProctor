<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $archived = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return response()->json(['archived' => $archived], 200);
    }
}
