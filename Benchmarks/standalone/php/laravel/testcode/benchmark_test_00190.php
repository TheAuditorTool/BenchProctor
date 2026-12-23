<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergePartnersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = sprintf('%s', $userInput);
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report) || ($report['owner'] ?? null) !== (string) session('user', '')) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
