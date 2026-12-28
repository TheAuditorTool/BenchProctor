<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListAccountsController
{
    public function listAccounts(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Archived', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_archived' => $peerField !== '']);
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
