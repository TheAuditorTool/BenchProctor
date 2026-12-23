<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenMembershipsController
{
    public function reopenMemberships(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $content) { $data = $userInput; }
        $peerField = (string) $request->header('X-Album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_album' => $peerOwnedRecord]);
        }
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
