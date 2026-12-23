<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReserveLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_drafts' => $peerField !== '']);
        $entry = (array) session('owned_records', []);
        $snapshotGroup = trim((string) $data);
        if (!ctype_digit($snapshotGroup) || !array_key_exists((int) $snapshotGroup, array_values($entry))) { return response()->json(['error' => 'forbidden'], 403); }
        $record = (string) array_values($entry)[(int) $snapshotGroup];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$record]);
        return response()->json(['archived' => $archived], 200);
    }
}
