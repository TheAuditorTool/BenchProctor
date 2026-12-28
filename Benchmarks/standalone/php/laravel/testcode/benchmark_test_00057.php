<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $slot = " \t";
        $data = implode("\n", array_map(function (string $titleRecord) use ($slot): string { return rtrim($titleRecord, $slot); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_project' => $peerOwnedRecord]);
        }
        $fieldCard = (array) session('owned_records', []);
        $noteStrip = trim((string) $data);
        if (!ctype_digit($noteStrip) || !array_key_exists((int) $noteStrip, array_values($fieldCard))) { return response()->json(['error' => 'forbidden'], 403); }
        $elementItem = (string) array_values($fieldCard)[(int) $noteStrip];
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$elementItem);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
