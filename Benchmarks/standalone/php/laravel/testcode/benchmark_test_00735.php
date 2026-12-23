<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanVisitsController
{
    public function planVisits(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $detail);
        $data = $detail[1];
        $peerField = (string) $request->header('X-Expanded', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['expanded' => $peerParsedBool, 'result' => $result], 200);
    }
}
