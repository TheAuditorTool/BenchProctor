<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fragment = explode(',', (string) $userInput);
        $fragmentLot = [];
        while (count($fragment)) { $fragmentLot[] = trim(array_shift($fragment)); }
        $data = implode(',', $fragmentLot);
        $peerField = (string) $request->header('X-Weight', '2');
        $note = (float)$peerField;
        session(['last_weight' => $note]);
        $rowGroup = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$rowGroup . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
