<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RateTasksController
{
    public function rateTasks(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Hidden', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $caption = (array) session('owned_records', []);
        $captionLot = trim((string) $data);
        if (!ctype_digit($captionLot) || !array_key_exists((int) $captionLot, array_values($caption))) { return response()->json(['error' => 'forbidden'], 403); }
        $extent = (string) array_values($caption)[(int) $captionLot];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$extent]);
        return response()->json(['hidden' => $peerField !== '', 'archived' => $archived], 200);
    }
}
