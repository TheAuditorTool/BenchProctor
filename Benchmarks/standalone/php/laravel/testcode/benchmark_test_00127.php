<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CancelGrantsController
{
    public function cancelGrants(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $pieceBatch = preg_split('/\s+/', $userInput);
        $data = implode(' ', $pieceBatch);
        $peerField = (string) $request->header('X-Drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_drafts' => $peerField !== '']);
        $topicLot = (array) session('owned_records', []);
        $noticeUnit = trim((string) $data);
        if (!ctype_digit($noticeUnit) || !array_key_exists((int) $noticeUnit, array_values($topicLot))) { return response()->json(['error' => 'forbidden'], 403); }
        $fieldBlock = (string) array_values($topicLot)[(int) $noticeUnit];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$fieldBlock]);
        return response()->json(['archived' => $archived], 200);
    }
}
