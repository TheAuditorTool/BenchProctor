<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleCampaignsController
{
    public function scheduleCampaigns(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $kind = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($kind) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->query('label', 'standard');
        $sample = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($sample->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_label' => $peerField]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
