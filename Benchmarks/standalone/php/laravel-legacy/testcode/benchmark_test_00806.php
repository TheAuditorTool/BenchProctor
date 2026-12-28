<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivatePlansController
{
    public function activatePlans(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fragment = explode(',', (string) $userInput);
        $draftLine = [];
        while (count($fragment)) { $draftLine[] = trim(array_shift($fragment)); }
        $data = implode(',', $draftLine);
        $peerField = (string) $request->header('X-Weight', '2');
        $topic = (float)$peerField;
        session(['last_weight' => $topic]);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
