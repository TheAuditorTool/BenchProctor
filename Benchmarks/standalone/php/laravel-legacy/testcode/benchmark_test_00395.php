<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimateContactsController
{
    public function estimateContacts(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $memo = [];
        foreach (explode(',', (string) $userInput) as $postingLeaf) { $memo[] = trim($postingLeaf); }
        $data = implode(',', $memo);
        $peerField = (string) $request->header('X-Verbose', 'no');
        $row = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_verbose' => $row]);
        $fragment = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($fragment->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
