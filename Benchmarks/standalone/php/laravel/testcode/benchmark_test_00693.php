<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransferDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        ['value' => $data] = ['value' => $userInput];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
