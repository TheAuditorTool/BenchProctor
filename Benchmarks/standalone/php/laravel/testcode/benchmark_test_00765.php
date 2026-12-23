<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitProgramsController
{
    public function submitPrograms(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $userInput)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$userInput . PHP_EOL);
        fclose($stderr);
        return response()->json(['order' => $peerField, 'ok' => 1]);
    }
}
