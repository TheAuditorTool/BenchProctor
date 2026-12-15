<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignBranchesController
{
    public function reassignBranches(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $data = sprintf('%s', $userInput);
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
