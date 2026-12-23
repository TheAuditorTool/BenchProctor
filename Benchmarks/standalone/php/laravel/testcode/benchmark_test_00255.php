<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanRostersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($phrase) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
