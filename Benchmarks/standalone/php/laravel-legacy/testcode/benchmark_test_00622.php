<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        ['value' => $data] = ['value' => $userInput];
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
