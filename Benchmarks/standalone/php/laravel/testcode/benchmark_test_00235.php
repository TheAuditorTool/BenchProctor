<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $detail = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $detail->value();
        $peerField = (string) $request->header('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_label' => $peerField]);
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
