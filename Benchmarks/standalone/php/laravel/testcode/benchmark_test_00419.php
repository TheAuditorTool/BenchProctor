<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveExpensesController
{
    public function approveExpenses(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $panel): string => strtoupper($panel[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Hidden', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_hidden' => $peerField !== '']);
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
