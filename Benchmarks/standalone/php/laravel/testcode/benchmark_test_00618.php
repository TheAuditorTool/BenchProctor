<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = [];
        foreach (explode(',', (string) $userInput) as $entryField) { $paragraph[] = trim($entryField); }
        $data = implode(',', $paragraph);
        $peerField = (string) $request->header('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['weight' => $peerProcessed, 'result' => $result], 200);
    }
}
