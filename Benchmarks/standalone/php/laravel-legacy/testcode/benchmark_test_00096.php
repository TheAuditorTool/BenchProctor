<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->header('X-Ratio', '0.5');
        $peerProcessed = (float)$peerField;
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['ratio' => $peerProcessed, 'result' => $result], 200);
    }
}
