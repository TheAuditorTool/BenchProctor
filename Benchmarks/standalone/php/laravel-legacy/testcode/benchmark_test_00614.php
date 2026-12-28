<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackTransfersController
{
    public function trackTransfers(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $posting = function ($paragraphStack): string { return trim((string) $paragraphStack); };
        $data = $posting($userInput);
        $peerField = (string) $request->query('unit', 'metric');
        $cardPart = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($cardPart->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_unit' => $peerField]);
        $noticeColumn = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($noticeColumn->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
