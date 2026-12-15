<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $_coerced = (float)$userInput;
        $processed = $_coerced;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$processed . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
