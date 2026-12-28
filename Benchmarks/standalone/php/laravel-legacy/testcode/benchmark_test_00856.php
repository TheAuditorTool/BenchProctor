<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferCustomersController
{
    public function transferCustomers(Request $request)
    {
        $userInput = (string) $request->getUser();
        $row = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $row->value();
        $peerField = (string) $request->query('drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['drafts' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }
}
