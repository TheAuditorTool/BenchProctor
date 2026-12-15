<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $_coerced = (float)$data;
        $processed = $_coerced;
        $result = eval('return ' . (string)$processed . ';');
        return response()->json(['result' => $result], 200);
    }
}
