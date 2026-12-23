<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RescheduleDepositsController
{
    public function rescheduleDeposits(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($slot) => $slot !== null))[0];
        $peerField = (string) $request->query('folder', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) session('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return response()->json(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            session(['last_folder' => $peerOwnedRecord]);
        }
        $clauseBlock = (array) session('owned_records', []);
        $card = trim((string) $data);
        if (!ctype_digit($card) || !array_key_exists((int) $card, array_values($clauseBlock))) { return response()->json(['error' => 'forbidden'], 403); }
        $panel = (string) array_values($clauseBlock)[(int) $card];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$panel]);
        return response()->json(['archived' => $archived], 200);
    }
}
