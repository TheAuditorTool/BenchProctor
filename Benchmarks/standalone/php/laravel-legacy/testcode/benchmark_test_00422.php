<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        ['value' => $data] = ['value' => $userInput];
        $clauseField = (float)$data;
        error_log('action=' . (string)$clauseField . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
