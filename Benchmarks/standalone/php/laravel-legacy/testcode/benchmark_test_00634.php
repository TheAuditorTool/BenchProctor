<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendCategoriesController
{
    public function suspendCategories(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('label', 'standard');
        $outline = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($outline->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['label' => $peerField, 'ok' => 1]);
    }
}
