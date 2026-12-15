<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
