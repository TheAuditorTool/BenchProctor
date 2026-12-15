<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyAccountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $_coerced = (float)$data;
        $processed = $_coerced;
        $result = eval('return ' . (string)$processed . ';');
        return response()->json(['result' => $result], 200);
    }
}
