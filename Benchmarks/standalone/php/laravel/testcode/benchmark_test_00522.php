<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Hidden', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$data]);
        return response()->json(['hidden' => $peerField !== '', 'archived' => $archived], 200);
    }
}
