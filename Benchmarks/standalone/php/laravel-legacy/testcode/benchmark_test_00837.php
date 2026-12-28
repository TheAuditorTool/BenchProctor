<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $listing = explode(',', $userInput);
        $data = implode(' ', $listing);
        $peerField = (string) $request->query('album', '');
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
