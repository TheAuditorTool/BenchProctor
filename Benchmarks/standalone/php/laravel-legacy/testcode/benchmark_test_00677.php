<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RescheduleDispatchesController
{
    public function rescheduleDispatches(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
