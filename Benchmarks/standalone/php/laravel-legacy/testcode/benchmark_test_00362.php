<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanPackagesController
{
    public function planPackages(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $chunk = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $chunk['value'];
        $peerField = (string) $request->query('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        logger()->info('action=' . (string)$data);
        return response()->json(['sort' => $peerField, 'ok' => 1]);
    }
}
