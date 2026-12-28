<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleProposalsController
{
    public function scheduleProposals(Request $request)
    {
        $userInput = $request->getContent();
        $record = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($record) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
