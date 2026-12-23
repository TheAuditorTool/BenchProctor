<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizePledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Weight', '2');
        $column = (float)$peerField;
        session(['last_weight' => $column]);
        $listingSheet = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$listingSheet . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
