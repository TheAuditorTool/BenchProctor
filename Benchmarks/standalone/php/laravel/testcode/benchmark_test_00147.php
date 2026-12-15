<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $pageNumber = (string) $request->query('page', '1');
        $pageCheck = Validator::make(['page' => $pageNumber], ['page' => ['regex:#^[0-9]{1,4}$#D']]);
        if ($pageCheck->fails()) { return response()->json(['error' => 'invalid page'], 400); }
        $_valid = Validator::make(['value' => (string)$data], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($_valid->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = (string)$data;
        logger()->info('action=' . (string)$processed);
        return response()->json(['page' => (int) $pageNumber, 'ok' => 1]);
    }
}
