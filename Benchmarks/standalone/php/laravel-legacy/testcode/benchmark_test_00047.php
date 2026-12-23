<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinPaymentsController
{
    public function pinPayments(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $content = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $content['value'];
        $partStack = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$partStack . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
