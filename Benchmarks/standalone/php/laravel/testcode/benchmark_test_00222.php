<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = [];
        foreach (explode(',', (string) $userInput) as $snapshotLot) { $tile[] = trim($snapshotLot); }
        $data = implode(',', $tile);
        $peerField = (string) $request->header('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        $detail = (float)$data;
        $result = eval('return ' . (string)$detail . ';');
        return response()->json(['weight' => $peerProcessed, 'result' => $result], 200);
    }
}
