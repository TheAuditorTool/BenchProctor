<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $_coerced = (float)$data;
        $processed = $_coerced;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$processed . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
