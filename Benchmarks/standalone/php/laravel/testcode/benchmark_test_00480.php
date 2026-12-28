<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $detail = function ($itemSheet): string { return trim((string) $itemSheet); };
        $data = $detail($userInput);
        $partCard = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($partCard->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
