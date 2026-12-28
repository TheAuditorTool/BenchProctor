<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $cell = preg_split('/\s+/', $userInput);
        $data = implode(' ', $cell);
        $peerField = (string) $request->query('ratio', '0.5');
        $outlineSlip = (float)$peerField;
        \Illuminate\Support\Facades\Session::flash('last_note', (string) $data);
        return response()->json(['ratio' => $outlineSlip, 'ok' => 1]);
    }
}
