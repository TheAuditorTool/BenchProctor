<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleInstallmentsController
{
    public function rescheduleInstallments(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $remark = preg_split('/\s+/', $userInput);
        $data = implode(' ', $remark);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return response()->json(['ok' => 1]);
    }
}
