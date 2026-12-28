<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreatePurchasesController
{
    public function createPurchases(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = "{$userInput}";
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report) || ($report['owner'] ?? null) !== (string) session('user', '')) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
