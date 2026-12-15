<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        logger()->info('action=' . (string)$processed);
        return response()->json(['ok' => 1]);
    }
}
