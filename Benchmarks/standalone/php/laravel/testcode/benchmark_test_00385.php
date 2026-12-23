<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyAllocationsController
{
    public function notifyAllocations(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('ratio', '0.5');
        $phrase = (float)$peerField;
        $segmentField = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        logger()->info('action=' . (string)$segmentField);
        return response()->json(['ratio' => $phrase, 'ok' => 1]);
    }
}
