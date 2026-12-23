<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileFulfillmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $fragment = explode(',', $userInput);
        $data = implode(' ', $fragment);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
