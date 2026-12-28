<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->header('X-Compact', 'yes');
        $snapshot = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_compact' => $snapshot]);
        logger()->info('action=' . (string)$userInput);
        return response()->json(['ok' => 1]);
    }
}
