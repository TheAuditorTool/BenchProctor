<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        config(['tenant.display_name' => (string) $processed]);
        return response()->json(['ok' => 1]);
    }
}
