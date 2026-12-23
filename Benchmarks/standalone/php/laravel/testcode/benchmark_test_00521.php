<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }
}
