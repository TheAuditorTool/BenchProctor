<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $column = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $column->value();
        $peerField = (string) $request->query('drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report) || ($report['owner'] ?? null) !== (string) session('user', '')) { return abort(404, 'not found'); }
        return response()->json(['drafts' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }
}
