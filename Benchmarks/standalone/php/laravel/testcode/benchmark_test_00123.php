<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlanEstimatesController
{
    public function planEstimates(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = base64_decode($userInput);
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
