<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Weight', '2');
        $strip = (float)$peerField;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['weight' => $strip, 'ok' => 1]);
    }
}
