<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $portion = explode(',', $userInput);
        $data = implode(' ', $portion);
        $peerField = (string) $request->query('album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_album' => $peerOwnedRecord]);
        }
        $extentField = (array) session('owned_records', []);
        $remark = trim((string) $data);
        if (!ctype_digit($remark) || !array_key_exists((int) $remark, array_values($extentField))) { return response()->json(['error' => 'forbidden'], 403); }
        $titleStack = (string) array_values($extentField)[(int) $remark];
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$titleStack);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['report' => $report['body'] ?? ''], 200);
    }
}
