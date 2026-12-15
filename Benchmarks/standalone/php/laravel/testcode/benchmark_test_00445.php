<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReassignPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$data]);
        return response()->json(['removed' => $removed], 200);
    }
}
