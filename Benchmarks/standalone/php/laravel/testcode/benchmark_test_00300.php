<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $quote = [];
        $quote[] = (string) $userInput;
        $data = implode('', $quote);
        $peerField = (string) $request->query('weight', '2');
        $segmentField = (float)$peerField;
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['weight' => $segmentField, 'ok' => 1]);
    }
}
