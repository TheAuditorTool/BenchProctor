<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelAppointmentsController
{
    public function cancelAppointments(Request $request)
    {
        $userInput = $request->header('Referer', '');
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query('note', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/notes.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
